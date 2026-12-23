import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { test } from "node:test";

function setup(reducedMotion = true) {
  const listeners = new Map();
  const target = (prefix) => ({
    addEventListener(name, fn) {
      listeners.set(prefix + name, fn);
    },
    removeEventListener(name) {
      listeners.delete(prefix + name);
    },
  });
  class Element {
    constructor(
      interactive = false,
      parentElement = null,
      overflowY = "visible",
    ) {
      Object.assign(this, { interactive, parentElement, overflowY });
    }
    closest() {
      return this.interactive ? this : null;
    }
  }
  const root = Object.assign(new Element(), target("root:"), {
    dataset: {},
    clientWidth: 1200,
    clientHeight: 800,
    scrollHeight: 3000,
  });
  const body = new Element(false, root);
  const content = new Element(false, body);
  const scrolls = [];
  let selectionsCleared = 0;
  let cleanup;
  const frames = new Map();
  let frameId = 0;
  let time = 0;
  const window = {
    ...target("window:"),
    scrollY: 0,
    matchMedia() {
      return { matches: reducedMotion };
    },
    scrollTo(value) {
      this.scrollY = Math.round(value.top);
      scrolls.push(this.scrollY);
    },
  };
  const exports = {};
  const source = ts.transpileModule(
    fs.readFileSync("components/drag-scroll.tsx", "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
  vm.runInNewContext(source, {
    exports,
    Element,
    requestAnimationFrame(fn) {
      frames.set(++frameId, fn);
      return frameId;
    },
    cancelAnimationFrame(id) {
      frames.delete(id);
    },
    require() {
      return {
        useEffect(fn) {
          cleanup = fn();
        },
      };
    },
    document: {
      ...target(""),
      body,
      documentElement: root,
      getSelection() {
        return {
          removeAllRanges() {
            selectionsCleared++;
          },
        };
      },
    },
    window,
    getComputedStyle(node) {
      return {
        overflowY: node.overflowY,
        overflowX: "visible",
        userSelect: node.userSelect ?? "none",
      };
    },
  });
  exports.DragScroll();
  function emit(name, overrides = {}) {
    const event = {
      target: content,
      pointerType: "mouse",
      button: 0,
      buttons: 1,
      pointerId: 1,
      clientX: 100,
      clientY: 400,
      detail: 1,
      prevented: false,
      preventDefault() {
        this.prevented = true;
      },
      stopImmediatePropagation() {},
      ...overrides,
    };
    listeners.get(name)?.(event);
    return event;
  }
  return {
    emit,
    root,
    scrolls,
    cleanup,
    listeners,
    Element,
    body,
    window,
    frames,
    tick() {
      time += 16;
      const pending = [...frames.values()];
      frames.clear();
      for (const fn of pending) fn(time);
    },
    cleared: () => selectionsCleared,
  };
}

test("mouse drags scroll in both directions after a threshold and suppress the release click", () => {
  const s = setup();
  s.emit("pointerdown");
  s.emit("pointermove", { clientY: 397 });
  assert.deepEqual(s.scrolls, []);
  s.emit("pointermove", { clientY: 300 });
  s.emit("pointermove", { clientY: 350 });
  assert.deepEqual(s.scrolls, [100, 50]);
  assert.equal(s.root.dataset.dragScrolling, "true");
  assert.equal(s.cleared(), 2);
  s.emit("pointerup");
  assert.equal(s.root.dataset.dragScrolling, undefined);
  assert.equal(s.emit("click").prevented, true);
  s.emit("pointerdown");
  assert.equal(s.emit("click").prevented, false);
});

test("touch, pen, modifiers, controls, nested scrollers and scrollbars retain native behavior", () => {
  const s = setup();
  for (const overrides of [
    { pointerType: "touch" },
    { pointerType: "pen" },
    { button: 2 },
    { shiftKey: true },
    { ctrlKey: true },
    { altKey: true },
    { metaKey: true },
    { target: new s.Element(true) },
    { target: new s.Element(false, s.body, "auto") },
    { clientX: 1200 },
    { clientY: 800 },
  ]) {
    s.emit("pointerdown", overrides);
    s.emit("pointermove", { clientY: 200 });
  }
  assert.deepEqual(s.scrolls, []);
  assert.equal(s.cleared(), 0);
});

test("cancellation, lost buttons, leaving the page and teardown end a drag", () => {
  for (const end of [
    "pointerup",
    "pointercancel",
    "window:blur",
    "visibilitychange",
    "root:pointerleave",
    "lost-buttons",
    "wheel",
    "keydown",
  ]) {
    const s = setup();
    s.emit("pointerdown");
    s.emit("pointermove", { clientY: 300 });
    if (end === "lost-buttons") s.emit("pointermove", { buttons: 0 });
    else s.emit(end);
    s.emit("pointermove", { clientY: 200 });
    assert.deepEqual(s.scrolls, [100], end);
    assert.equal(s.root.dataset.dragScrolling, undefined, end);
    s.cleanup();
    assert.equal(s.listeners.size, 0);
  }
});

test("easing follows the drag, settles after release, clamps edges and cancels on native input", () => {
  const s = setup(false);
  s.emit("pointerdown");
  s.emit("pointermove", { clientY: 200 });
  assert.equal(s.frames.size, 1);
  assert.equal(s.window.scrollY, 0);
  s.tick();
  assert.ok(s.window.scrollY > 0 && s.window.scrollY < 200);
  s.emit("pointerup");
  for (let i = 0; i < 40; i++) s.tick();
  assert.equal(s.window.scrollY, 200);
  assert.equal(s.frames.size, 0, "rounding cannot leave an endless animation");
  s.emit("pointerdown");
  s.emit("pointermove", { clientY: -5000 });
  for (let i = 0; i < 40; i++) s.tick();
  assert.equal(s.window.scrollY, 2200);
  s.emit("pointermove", { clientY: -4900 });
  s.emit("wheel");
  assert.equal(s.frames.size, 0);
  s.cleanup();
});

test("other pointers and keyboard activation do not interfere with mouse gestures", () => {
  const s = setup();
  s.emit("pointerdown");
  s.emit("pointermove", { pointerId: 2, clientY: 200 });
  assert.deepEqual(s.scrolls, []);
  s.emit("pointermove", { clientY: 300 });
  assert.equal(s.emit("click", { detail: 0 }).prevented, false);
  s.cleanup();
  assert.equal(s.root.dataset.dragScrolling, undefined);
});

test("grabbing a link scrolls the page without following it, and buttons stay native", () => {
  const s = setup();
  const tag = (name) => {
    const element = new s.Element(false, s.body);
    element.closest = (selector) =>
      selector.split(", ").includes(name) ? element : null;
    return element;
  };
  const link = tag("a");
  s.emit("pointerdown", { target: link });
  s.emit("pointermove", { target: link, clientY: 300 });
  assert.deepEqual(s.scrolls, [100]);
  s.emit("pointerup", { target: link });
  assert.equal(s.emit("click", { target: link }).prevented, true);
  s.emit("pointerdown", { target: link });
  assert.equal(s.emit("click", { target: link }).prevented, false);

  s.emit("pointerdown", { target: tag("button") });
  s.emit("pointermove", { clientY: 200 });
  assert.deepEqual(s.scrolls, [100]);
});

test("on copyable text, sideways drags select while vertical drags still scroll", () => {
  const s = setup();
  const text = new s.Element(false, s.body);
  text.userSelect = "text";
  s.emit("pointerdown", { target: text });
  s.emit("pointermove", { target: text, clientX: 120, clientY: 398 });
  s.emit("pointermove", { target: text, clientX: 160, clientY: 300 });
  assert.deepEqual(s.scrolls, []);
  assert.equal(s.cleared(), 0);
  s.emit("pointerup", { target: text });

  s.emit("pointerdown", { target: text });
  s.emit("pointermove", { target: text, clientX: 102, clientY: 300 });
  assert.deepEqual(s.scrolls, [100]);
});

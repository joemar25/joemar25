import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";
import { test } from "node:test";

test("links and content cannot be dragged or copied, while text fields can", () => {
  const listeners = new Map();
  class Node {}
  class Element extends Node {
    constructor(field = false) {
      super();
      this.field = field;
    }
    closest() {
      return this.field ? this : null;
    }
  }
  class HTMLElement extends Element {
    isContentEditable = false;
  }
  let cleanup;
  let copyable = false;
  const exports = {};
  vm.runInNewContext(
    ts.transpileModule(
      fs.readFileSync("components/content-guard.tsx", "utf8"),
      {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2022,
        },
      },
    ).outputText,
    {
      exports,
      Node,
      Element,
      HTMLElement,
      require: () => ({ useEffect: (fn) => (cleanup = fn()) }),
      document: {
        querySelector: () => (copyable ? {} : null),
        addEventListener: (name, fn) => listeners.set(name, fn),
        removeEventListener: (name) => listeners.delete(name),
      },
    },
  );
  exports.ContentGuard();

  const prevented = (name, target) => {
    let result = false;
    listeners.get(name)({
      type: name,
      target,
      preventDefault: () => (result = true),
    });
    return result;
  };
  for (const name of ["dragstart", "selectstart", "copy", "cut"]) {
    assert.equal(prevented(name, new HTMLElement()), true, name);
    assert.equal(prevented(name, new HTMLElement(true)), false, name);
  }
  copyable = true;
  for (const name of ["selectstart", "copy", "cut"])
    assert.equal(prevented(name, new HTMLElement()), false, name);
  assert.equal(prevented("dragstart", new HTMLElement()), true);
  cleanup();
  assert.equal(listeners.size, 0);
});

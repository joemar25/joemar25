// Draws covers for projects without a screen to capture.
// Run after changing lib/algorithm-lab.mjs: node scripts/draw-project-covers.mjs
import fs from "node:fs";
import path from "node:path";
import {
  puzzleGoal,
  puzzleStarts,
  sampleJobs,
  schedule,
  solvePuzzle,
  sortFrames,
} from "../lib/algorithm-lab.mjs";

const ink = "#faf3fa";
const soft = "#c7bbd1";
const line = "#8c668c";
const panel = "#332345";
const mint = "#65e0df";
const jobs = ["", "#3987e5", "#d95926", "#199e70", "#c98500"];

const rect = (x, y, w, h, fill, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const text = (x, y, value, size = 26, fill = ink, extra = "") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${value}</text>`;
const middle = 'text-anchor="middle"';
const bold = 'font-weight="bold"';
const arrow = (x1, y, x2) =>
  `<path d="M${x1} ${y}H${x2}m-16-12 16 12-16 12" fill="none" stroke="${mint}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;

function save(slug, title, body) {
  const file = path.join("public", "projects", slug, "overview.svg");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(
    file,
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 800 500" role="img" aria-labelledby="title">\n<title id="title">${title}</title>\n${rect(0, 0, 800, 500, "#241b35")}\n<g font-family="Arial, sans-serif">\n${body.flat(3).join("\n")}\n</g>\n</svg>\n`,
  );
}

save("cpu-scheduling", "Four CPU schedules for the same four jobs", [
  [
    ["fcfs", "First come"],
    ["sjf", "Shortest first"],
    ["priority", "Priority"],
    ["rr", "Round Robin"],
  ].map(([policy, name], row) => {
    const plan = schedule(policy, sampleJobs);
    const y = 62 + row * 100;
    const scale = 470 / 26;
    return [
      text(48, y + 40, name, 26),
      plan.segments.map(({ id, start, end }) => [
        rect(
          270 + start * scale,
          y,
          (end - start) * scale - 3,
          62,
          jobs[id],
          'rx="6"',
        ),
        text(
          270 + ((start + end) / 2) * scale - 1,
          y + 41,
          id,
          28,
          "#10131a",
          `${middle} ${bold}`,
        ),
      ]),
    ];
  }),
]);

const shuffled = [7, 3, 9, 1, 6, 10, 2, 8, 4, 5];
const frames = sortFrames("merge", shuffled);
const half = frames.findLast(
  ({ values }) =>
    values.slice(0, 5).every((v, i, all) => !i || all[i - 1] < v) &&
    values.slice(5).every((v, i, all) => !i || all[i - 1] < v),
);
save("sorting-algorithms", "Merge sort turning mixed bars into sorted bars", [
  [
    [shuffled, "Mixed"],
    [half.values, "Two sorted halves"],
    [frames.at(-1).values, "Sorted"],
  ].map(([values, name], group) => {
    const x = 48 + group * 252;
    return [
      values.map((value, index) =>
        rect(
          x + index * 20,
          390 - value * 27,
          16,
          value * 27,
          group === 2 ? mint : group === 1 && index > 4 ? line : soft,
          'rx="3"',
        ),
      ),
      text(x + 98, 436, name, 24, ink, middle),
      group < 2 ? arrow(x + 208, 250, x + 240) : [],
    ];
  }),
]);

const board = (tiles, x, y, size, done) => [
  rect(x - 8, y - 8, size * 3 + 16, size * 3 + 16, "#15111f", 'rx="14"'),
  tiles.map((tile, at) => {
    if (!tile) return [];
    const left = x + (at % 3) * size;
    const top = y + Math.floor(at / 3) * size;
    return [
      rect(
        left + 4,
        top + 4,
        size - 8,
        size - 8,
        done ? "#1c444c" : panel,
        `rx="10" stroke="${done ? mint : line}" stroke-width="2"`,
      ),
      text(
        left + size / 2,
        top + size / 2 + 14,
        tile,
        40,
        ink,
        `${middle} ${bold}`,
      ),
    ];
  }),
];
const solved = solvePuzzle("astar", puzzleStarts.hard);
save("eight-puzzle", "An 8-puzzle board solved by A* search", [
  board(puzzleStarts.hard, 52, 122, 86, false),
  board(puzzleGoal, 490, 122, 86, true),
  arrow(342, 250, 456),
  text(399, 218, `${solved.moves.length} moves`, 28, ink, `${middle} ${bold}`),
  text(399, 296, "A* search", 24, soft, middle),
]);

const file = (x, y, name, fill = panel) => [
  rect(x, y, 196, 46, fill, `rx="8" stroke="${line}" stroke-width="2"`),
  text(x + 18, y + 31, name, 22),
];
const folder = (x, y, w, h, name) => [
  `<path d="M${x} ${y + 12}q0-12 12-12h70l16 18h${w - 110}q12 0 12 12v${h - 30}q0 12-12 12h-${w - 24}q-12 0-12-12z" fill="#1c444c" stroke="${mint}" stroke-width="2"/>`,
  text(x + 18, y + 50, name, 24, "#cdf8f5", bold),
];

save("file-organizer", "Mixed files moved into folders named by date", [
  ["photo.jpg", "notes.txt", "report.docx", "song.mp3"].map((name, index) =>
    file(52 + (index % 2) * 30, 84 + index * 94, name),
  ),
  arrow(312, 250, 410),
  text(361, 218, "by date", 24, soft, middle),
  folder(444, 48, 304, 190, "2023-12-13"),
  file(464, 112, "photo.jpg"),
  file(464, 170, "report.docx"),
  folder(444, 262, 304, 190, "2023-12-14"),
  file(464, 326, "notes.txt"),
  file(464, 384, "song.mp3"),
]);

const tree = (x, extension, label, done) => {
  const fill = done ? "#1c444c" : panel;
  return [
    text(x, 92, label, 28, ink, bold),
    `<path d="M${x + 12} 112V390M${x + 12} 160h30M${x + 12} 226h30M${x + 54} 250V390M${x + 54} 322h24M${x + 54} 390h24" fill="none" stroke="${line}" stroke-width="3"/>`,
    file(x + 42, 137, `memo.${extension}`, fill),
    text(x + 50, 236, "reports/", 24, soft),
    file(x + 78, 299, `may.${extension}`, fill),
    file(x + 78, 367, `june.${extension}`, fill),
  ];
};
save("word-to-pdf", "Word files converted to PDF in matching folders", [
  tree(48, "docx", "folder/", false),
  arrow(346, 250, 440),
  text(393, 218, "convert", 24, soft, middle),
  tree(470, "pdf", "output/", true),
]);

const box = (x, y, w, h, title, note, stroke = mint) => [
  rect(x, y, w, h, panel, `rx="12" stroke="${stroke}" stroke-width="3"`),
  text(x + w / 2, y + 50, title, 27, ink, `${middle} ${bold}`),
  text(x + w / 2, y + 86, note, 21, soft, middle),
];
save("microservices", "API gateway and course service, not yet connected", [
  box(48, 76, 280, 118, "API gateway", "runs on its own"),
  box(472, 76, 280, 118, "Course service", "sample replies"),
  `<path d="M340 135h120" stroke="${soft}" stroke-width="5" stroke-dasharray="6 14" stroke-linecap="round"/>`,
  text(400, 236, "not connected yet", 23, soft, middle),
  box(210, 296, 380, 118, "Course contract", "shared message format", line),
  text(400, 456, "create · list · find · update · remove", 23, soft, middle),
]);

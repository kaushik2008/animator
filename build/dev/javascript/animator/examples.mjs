//# sourceMappingURL=examples.mjs.map
import { List$Empty$const as $List$Empty$const, prepend as listPrepend } from "./gleam.mjs";

export const all = /* @__PURE__ */ listPrepend(
  [
    "tutorial",
    "// TUTORIAL: learn to make a drawing by filling in the blanks.\n//\n// A drawing is a function named draw that returns a list of\n// Paths. The picture changes as you type. If you make a\n// mistake, a red box says what is wrong and on which line.\n//\n// This drawing is a house in five steps. Each step has a line\n// marked FILL IN. Change it, and watch the picture.\n\nfn draw(shape_slider: Int) -> List(Path) {\n  // list.flatten joins the lists of paths from all the steps.\n  list.flatten([\n    walls(),\n    roof(),\n    tree(shape_slider),\n    door(),\n    // STEP 5 asks you to change the second number here.\n    fence(0, 0),\n  ])\n}\n\n// STEP 1: Points and Lines\n//\n// Point(x, y) is a place on the canvas. Point(0, 0) is the\n// middle. x goes from -500 on the left to 500 on the right,\n// and y goes from -500 at the top to 500 at the bottom.\n// Line(start, end) is a straight line between two points.\n//\n// The right wall is missing: it ends where it starts.\nfn walls() -> List(Path) {\n  // FILL IN: change this to Point(200, 0), the top of the wall.\n  let wall_top = Point(200, 300)\n  [\n    // The floor, then the left wall, then the right wall.\n    Path(Line(Point(-200, 300), Point(200, 300)), 0, 10, 4),\n    Path(Line(Point(-200, 300), Point(-200, 0)), 10, 20, 4),\n    Path(Line(Point(200, 300), wall_top), 10, 20, 4),\n  ]\n}\n\n// STEP 2: Paths\n//\n// Path(shape, start, end, thickness) says how a shape is drawn.\n// It is drawn from time start to time end, in tenths of a\n// second, so 20 to 30 is one second, two seconds in.\n// If end is not after start, the shape appears all at once.\n//\n// The roof appears at once, before the walls, and it is thin.\nfn roof() -> List(Path) {\n  // FILL IN: change these to 20, 30 and 6. Then press the\n  // reset button under the picture to watch it again.\n  let start = 0\n  let end = 0\n  let thickness = 1\n  [\n    Path(Line(Point(-250, 0), Point(0, -200)), start, end, thickness),\n    Path(Line(Point(0, -200), Point(250, 0)), start, end, thickness),\n  ]\n}\n\n// STEP 3: The shape slider\n//\n// draw is given shape_slider, the number on the shape slider\n// under the picture, from 0 to 100. Use it in your arithmetic\n// and the slider changes the drawing. Numbers are whole\n// numbers, and you can use + - * / on them.\n//\n// The tree has branches but no trunk.\nfn tree(shape_slider: Int) -> List(Path) {\n  // FILL IN: change 0 to 3, then drag the shape slider.\n  let height = shape_slider * 0\n  // top.x and top.y are the two numbers of the point top.\n  let top = Point(-380, 300 - height)\n  [\n    Path(Line(Point(-380, 300), top), 0, 10, 6),\n    Path(Line(top, Point(top.x - 50, top.y - 50)), 10, 15, 4),\n    Path(Line(top, Point(top.x + 50, top.y - 50)), 10, 15, 4),\n  ]\n}\n\n// STEP 4: Colors\n//\n// Lines are drawn in three colors, which take turns: the first\n// line gets color 1, the second color 2, the third color 3, and\n// the fourth color 1 again. The color sliders under the picture\n// choose them. So does the theme box: type a feeling or a theme\n// there, such as Batman or summer vibes, and press Set colors.\n//\n// The door is too small to walk through.\nfn door() -> List(Path) {\n  // FILL IN: change 20 to 150 for a taller door. Then try a\n  // theme in the theme box under the picture.\n  let door_height = 20\n  let top = 300 - door_height\n  [\n    Path(Line(Point(-40, 300), Point(-40, top)), 30, 34, 5),\n    Path(Line(Point(-40, top), Point(40, top)), 34, 37, 5),\n    Path(Line(Point(40, top), Point(40, 300)), 37, 41, 5),\n  ]\n}\n\n// STEP 5: Repeating\n//\n// To draw something many times, write a function that draws it\n// once and then calls itself for the rest. fence(i, n) draws\n// post number i and then calls fence(i + 1, n), until i\n// reaches n. [first, ..rest] is a list that starts with first\n// and carries on with the list rest.\n//\n// FILL IN: in draw, at the top, change fence(0, 0) to\n// fence(0, 8) for a fence of 8 posts.\nfn fence(i: Int, n: Int) -> List(Path) {\n  case i >= n {\n    True -> []\n    False -> {\n      let x = 260 + i * 30\n      [\n        Path(Line(Point(x, 300), Point(x, 240)), 30 + i * 2, 34 + i * 2, 3),\n        ..fence(i + 1, n)\n      ]\n    }\n  }\n}\n\n// That is everything a drawing is made of. To start one of\n// your own, pick + New drawing in the menu above. The\n// Built-ins list under this editor shows what you can use.\n",
  ],
  listPrepend(
    [
      "fan",
      "fn draw(shape_slider: Int) -> List(Path) {\n  fan(30, Point(-200, -200))\n}\n\nfn fan(n: Int, start: Point) -> List(Path) {\n  case n > 0 {\n    True -> [Path(Line(start, Point(n * 10, 200)), 0, 30, 3), ..fan(n - 1, start)]\n    False -> []\n  }\n}\n",
    ],
    listPrepend(
      [
        "square_spiral",
        "fn draw(shape_slider: Int) -> List(Path) {\n  let turns = 20 + shape_slider / 4\n  spiral(Point(0, 0), Point(1, 0), 0, turns)\n}\n\nfn spiral(p: Point, d: Point, i: Int, n: Int) -> List(Path) {\n  case i == n {\n    True -> []\n    False -> {\n      let len = { i / 2 + 1 } * 24\n      let q = Point(p.x + d.x * len, p.y + d.y * len)\n      [\n        Path(Line(p, q), i * 3, i * 3 + 3, 3),\n        ..spiral(q, Point(0 - d.y, d.x), i + 1, n)\n      ]\n    }\n  }\n}\n",
      ],
      listPrepend(
        [
          "string_art",
          "fn draw(shape_slider: Int) -> List(Path) {\n  let n = 8 + shape_slider / 10\n  list.flatten([\n    quadrant(1, 1, n, 0),\n    quadrant(-1, 1, n, n + 1),\n    quadrant(-1, -1, n, { n + 1 } * 2),\n    quadrant(1, -1, n, { n + 1 } * 3),\n  ])\n}\n\nfn quadrant(sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  strings(0, sx, sy, n, base)\n}\n\nfn strings(i: Int, sx: Int, sy: Int, n: Int, base: Int) -> List(Path) {\n  case i > n {\n    True -> []\n    False -> {\n      let a = Point(sx * 420 * i / n, 0)\n      let b = Point(0, sy * 420 * { n - i } / n)\n      let t = { base + i } * 2\n      [Path(Line(a, b), t, t + 8, 2), ..strings(i + 1, sx, sy, n, base)]\n    }\n  }\n}\n",
        ],
        listPrepend(
          [
            "tree",
            "fn draw(shape_slider: Int) -> List(Path) {\n  let depth = 4 + shape_slider / 20\n  branch(Point(0, 420), Point(0, -220), 0, depth)\n}\n\nfn branch(p: Point, d: Point, level: Int, depth: Int) -> List(Path) {\n  case level == depth {\n    True -> []\n    False -> {\n      let q = Point(p.x + d.x, p.y + d.y)\n      let left = Point({ d.x - d.y } / 2, { d.y + d.x } / 2)\n      let right = Point({ d.x + d.y } / 2, { d.y - d.x } / 2)\n      [\n        Path(Line(p, q), level * 4, level * 4 + 4, depth - level),\n        ..list.append(\n          branch(q, left, level + 1, depth),\n          branch(q, right, level + 1, depth),\n        )\n      ]\n    }\n  }\n}\n",
          ],
          $List$Empty$const,
        ),
      ),
    ),
  ),
);

/**
 * The name of the tutorial drawing in `all`.
 */
export const tutorial_name = "tutorial";

/**
 * The tutorial's FILL IN lines as they start out, one for each step. A step is
 * done when its line is no longer in the tutorial's code.
 */
export const tutorial_blanks = /* @__PURE__ */ listPrepend(
  "let wall_top = Point(200, 300)",
  listPrepend(
    "let start = 0\n  let end = 0\n  let thickness = 1",
    listPrepend(
      "let height = shape_slider * 0",
      listPrepend(
        "let door_height = 20",
        listPrepend("fence(0, 0),", $List$Empty$const),
      ),
    ),
  ),
);

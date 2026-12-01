//# sourceMappingURL=app.mjs.map
import * as $bit_array from "../gleam_stdlib/gleam/bit_array.mjs";
import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $option from "../gleam_stdlib/gleam/option.mjs";
import { Some, Option$None$const } from "../gleam_stdlib/gleam/option.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $keyed from "../lustre/lustre/element/keyed.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";
import { ColorLine, Line } from "./shape.mjs";

const FILEPATH = "src\\app.gleam";

export class LineColor extends $CustomType {
  constructor(hue, saved) {
    super();
    this.hue = hue;
    this.saved = saved;
  }
}
export const LineColor$LineColor = (hue, saved) => new LineColor(hue, saved);
export const LineColor$isLineColor = (value) => value instanceof LineColor;
export const LineColor$LineColor$hue = (value) => value.hue;
export const LineColor$LineColor$0 = (value) => value.hue;
export const LineColor$LineColor$saved = (value) => value.saved;
export const LineColor$LineColor$1 = (value) => value.saved;

export class Model extends $CustomType {
  constructor(source, code_open, error, shape_slider, speed, drawings, drawing, new_picks, notice, colors, paths, paused) {
    super();
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape_slider = shape_slider;
    this.speed = speed;
    this.drawings = drawings;
    this.drawing = drawing;
    this.new_picks = new_picks;
    this.notice = notice;
    this.colors = colors;
    this.paths = paths;
    this.paused = paused;
  }
}
export const Model$Model = (source, code_open, error, shape_slider, speed, drawings, drawing, new_picks, notice, colors, paths, paused) =>
  new Model(source,
  code_open,
  error,
  shape_slider,
  speed,
  drawings,
  drawing,
  new_picks,
  notice,
  colors,
  paths,
  paused);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$source = (value) => value.source;
export const Model$Model$0 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$1 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$2 = (value) => value.error;
export const Model$Model$shape_slider = (value) => value.shape_slider;
export const Model$Model$3 = (value) => value.shape_slider;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$4 = (value) => value.speed;
export const Model$Model$drawings = (value) => value.drawings;
export const Model$Model$5 = (value) => value.drawings;
export const Model$Model$drawing = (value) => value.drawing;
export const Model$Model$6 = (value) => value.drawing;
export const Model$Model$new_picks = (value) => value.new_picks;
export const Model$Model$7 = (value) => value.new_picks;
export const Model$Model$notice = (value) => value.notice;
export const Model$Model$8 = (value) => value.notice;
export const Model$Model$colors = (value) => value.colors;
export const Model$Model$9 = (value) => value.colors;
export const Model$Model$paths = (value) => value.paths;
export const Model$Model$10 = (value) => value.paths;
export const Model$Model$paused = (value) => value.paused;
export const Model$Model$11 = (value) => value.paused;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class OpenDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$OpenDrawing = ($0) => new OpenDrawing($0);
export const Msg$isOpenDrawing = (value) => value instanceof OpenDrawing;
export const Msg$OpenDrawing$0 = (value) => value[0];

export class NameDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$NameDrawing = ($0) => new NameDrawing($0);
export const Msg$isNameDrawing = (value) => value instanceof NameDrawing;
export const Msg$NameDrawing$0 = (value) => value[0];

export class DismissNotice extends $CustomType {}
export const Msg$DismissNotice$const = new DismissNotice();
export const Msg$DismissNotice = () => Msg$DismissNotice$const;
export const Msg$isDismissNotice = (value) => value instanceof DismissNotice;

export class SetShapeSlider extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShapeSlider = ($0) => new SetShapeSlider($0);
export const Msg$isSetShapeSlider = (value) => value instanceof SetShapeSlider;
export const Msg$SetShapeSlider$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class SetColor extends $CustomType {
  constructor($0, $1) {
    super();
    this[0] = $0;
    this[1] = $1;
  }
}
export const Msg$SetColor = ($0, $1) => new SetColor($0, $1);
export const Msg$isSetColor = (value) => value instanceof SetColor;
export const Msg$SetColor$0 = (value) => value[0];
export const Msg$SetColor$1 = (value) => value[1];

export class RandomColor extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$RandomColor = ($0) => new RandomColor($0);
export const Msg$isRandomColor = (value) => value instanceof RandomColor;
export const Msg$RandomColor$0 = (value) => value[0];

export class Play extends $CustomType {}
export const Msg$Play$const = new Play();
export const Msg$Play = () => Msg$Play$const;
export const Msg$isPlay = (value) => value instanceof Play;

export class Pause extends $CustomType {}
export const Msg$Pause$const = new Pause();
export const Msg$Pause = () => Msg$Pause$const;
export const Msg$isPause = (value) => value instanceof Pause;

export class Reset extends $CustomType {}
export const Msg$Reset$const = new Reset();
export const Msg$Reset = () => Msg$Reset$const;
export const Msg$isReset = (value) => value instanceof Reset;

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

class Saved extends $CustomType {
  constructor(open, drawings, colors) {
    super();
    this.open = open;
    this.drawings = drawings;
    this.colors = colors;
  }
}

class KeepDrawing extends $CustomType {}
const OnError$KeepDrawing$const = new KeepDrawing();

class ClearCanvas extends $CustomType {}
const OnError$ClearCanvas$const = new ClearCanvas();

const default_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

const tutorial_name = "tutorial";

const default_colors = /* @__PURE__ */ listPrepend(
  /* @__PURE__ */ new LineColor(0, false),
  listPrepend(
    /* @__PURE__ */ new LineColor(120, false),
    listPrepend(/* @__PURE__ */ new LineColor(240, false), $List$Empty$const),
  ),
);

const storage_header = "animator drawings v1";

const storage_key = "animator";

const new_drawing_code = "fn draw(shape_slider: Int) -> List(Path) {\n  []\n}\n";

const new_option = "\n+new";

const controls_css = "\n.hue-slider {\n  -webkit-appearance: none;\n  appearance: none;\n  height: 10px;\n  border-radius: 5px;\n  background: linear-gradient(to right,\n    hsl(0, 85%, 65%), hsl(60, 85%, 65%), hsl(120, 85%, 65%), hsl(180, 85%, 65%),\n    hsl(240, 85%, 65%), hsl(300, 85%, 65%), hsl(360, 85%, 65%));\n}\n.hue-slider::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  background: #ffffff;\n  border: 2px solid #1a1a2e;\n  cursor: pointer;\n}\n.hue-slider::-moz-range-thumb {\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  background: #ffffff;\n  border: 2px solid #1a1a2e;\n  cursor: pointer;\n}\n.controls button:disabled { opacity: 0.4; cursor: default; }\n";

const code_stack_css = "\n.code-stack > .code-panel { display: contents; }\n.code-stack .code-header { order: 1; }\n.code-stack .code-editor-wrap { order: 3; }\n.code-stack .reference { order: 4; }\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://kaushik2008.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function color_at(colors, index) {
  let _pipe = $list.drop(colors, index);
  let _pipe$1 = $list.first(_pipe);
  return $result.unwrap(_pipe$1, new LineColor(0, false));
}

function color_paths(paths, colors) {
  let $ = $list.map_fold(
    paths,
    0,
    (lines, path) => {
      let $1 = path.shape;
      if ($1 instanceof Line) {
        let color = $render.hue_color(color_at(colors, lines % 3).hue);
        return [lines + 1, $render.render_path(path, color)];
      } else {
        return [lines, $render.render_path(path, "")];
      }
    },
  );
  let rendered = $[1];
  return rendered;
}

function random_hue(loop$taken, loop$tries) {
  while (true) {
    let taken = loop$taken;
    let tries = loop$tries;
    let hue = $int.random(360);
    let clear = $list.all(
      taken,
      (other) => {
        let gap = $int.absolute_value(hue - other) % 360;
        return $int.min(gap, 360 - gap) >= 40;
      },
    );
    let $ = clear || (tries <= 1);
    if ($) {
      return hue;
    } else {
      loop$taken = taken;
      loop$tries = tries - 1;
    }
  }
}

function randomize(colors) {
  let _block;
  let _pipe = $list.filter(colors, (color) => { return color.saved; });
  _block = $list.map(_pipe, (color) => { return color.hue; });
  let saved = _block;
  let $ = $list.map_fold(
    colors,
    saved,
    (taken, color) => {
      let $1 = color.saved;
      if ($1) {
        return [taken, color];
      } else {
        let hue = random_hue(taken, 20);
        return [listPrepend(hue, taken), new LineColor(hue, false)];
      }
    },
  );
  let colors$1 = $[1];
  return colors$1;
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function run(model, on_error) {
  let $ = run_source(model.shape_slider, model.source);
  if ($ instanceof Ok) {
    let paths = $[0];
    let colors = randomize(model.colors);
    return [
      new Model(
        model.source,
        model.code_open,
        Option$None$const,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.drawing,
        model.new_picks,
        model.notice,
        colors,
        paths,
        model.paused,
      ),
      $effect.from(
        (_) => {
          $render.set_drawing(color_paths(paths, colors));
          return $render.reset_clock();
        },
      ),
    ];
  } else {
    let message = $[0];
    let _block;
    if (on_error instanceof KeepDrawing) {
      _block = model.paths;
    } else {
      _block = $List$Empty$const;
    }
    let paths = _block;
    return [
      new Model(
        model.source,
        model.code_open,
        new Some(message),
        model.shape_slider,
        model.speed,
        model.drawings,
        model.drawing,
        model.new_picks,
        model.notice,
        model.colors,
        paths,
        model.paused,
      ),
      $effect.from(
        (_) => {
          if (on_error instanceof KeepDrawing) {
            undefined;
          } else {
            $render.set_drawing($List$Empty$const);
          }
          return $render.reset_clock();
        },
      ),
    ];
  }
}

function open(model, name, source) {
  let $ = run(
    new Model(
      source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.drawings,
      name,
      model.new_picks,
      model.notice,
      model.colors,
      model.paths,
      model.paused,
    ),
    OnError$ClearCanvas$const,
  );
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(draw, $List$Empty$const),
      ),
    ),
  ];
}

function decode_drawings(text, read) {
  if (text === "") {
    return new Ok($list.reverse(read));
  } else if (text.startsWith("drawing: ")) {
    let rest = text.slice(9);
    return $result.try$(
      $string.split_once(rest, "\n"),
      (_use0) => {
        let name = _use0[0];
        let rest$1 = _use0[1];
        return $result.try$(
          $string.split_once(rest$1, "\n"),
          (_use0) => {
            let size_line = _use0[0];
            let rest$2 = _use0[1];
            return $result.try$(
              (() => {
                if (size_line.startsWith("bytes: ")) {
                  let size = size_line.slice(7);
                  return $int.parse(size);
                } else {
                  return new Error(undefined);
                }
              })(),
              (size) => {
                let bytes = $bit_array.from_string(rest$2);
                let after = $bit_array.byte_size(bytes) - size;
                return $result.try$(
                  (() => {
                    let _pipe = $bit_array.slice(bytes, 0, size);
                    return $result.try$(_pipe, $bit_array.to_string);
                  })(),
                  (code) => {
                    return $result.try$(
                      (() => {
                        let _pipe = $bit_array.slice(bytes, size, after);
                        return $result.try$(_pipe, $bit_array.to_string);
                      })(),
                      (rest) => {
                        if (rest.charCodeAt(0) === 10) {
                          let rest$3 = rest.slice(1);
                          return decode_drawings(
                            rest$3,
                            listPrepend([name, code], read),
                          );
                        } else {
                          return new Error(undefined);
                        }
                      },
                    );
                  },
                );
              },
            );
          },
        );
      },
    );
  } else {
    return new Error(undefined);
  }
}

function decode_colors(line) {
  let colors = $list.try_map(
    $string.split(line, ", "),
    (part) => {
      return $result.try$(
        $string.split_once(part, " "),
        (_use0) => {
          let hue = _use0[0];
          let mode = _use0[1];
          return $result.try$(
            $int.parse(hue),
            (hue) => {
              let $ = (hue >= 0) && (hue <= 360);
              if ($) {
                if (mode === "saved") {
                  return new Ok(new LineColor(hue, true));
                } else if (mode === "random") {
                  return new Ok(new LineColor(hue, false));
                } else {
                  return new Error(undefined);
                }
              } else {
                return new Error(undefined);
              }
            },
          );
        },
      );
    },
  );
  if (colors instanceof Ok) {
    let $ = colors[0];
    if ($ instanceof $Empty) {
      return default_colors;
    } else {
      let $1 = $.tail;
      if ($1 instanceof $Empty) {
        return default_colors;
      } else {
        let $2 = $1.tail;
        if ($2 instanceof $Empty) {
          return default_colors;
        } else if ($2.tail instanceof $Empty) {
          let colors$1 = $;
          return colors$1;
        } else {
          return default_colors;
        }
      }
    }
  } else {
    return default_colors;
  }
}

function decode_saved(text) {
  return $result.try$(
    $string.split_once(text, "\n"),
    (_use0) => {
      let header = _use0[0];
      let rest = _use0[1];
      return $result.try$(
        $string.split_once(rest, "\n"),
        (_use0) => {
          let open_line = _use0[0];
          let rest$1 = _use0[1];
          let _block;
          if (rest$1.startsWith("colors: ")) {
            let after = rest$1.slice(8);
            let $1 = $string.split_once(after, "\n");
            if ($1 instanceof Ok) {
              let line = $1[0][0];
              let rest$2 = $1[0][1];
              _block = [decode_colors(line), rest$2];
            } else {
              _block = [default_colors, rest$1];
            }
          } else {
            _block = [default_colors, rest$1];
          }
          let $ = _block;
          let colors = $[0];
          let rest$2 = $[1];
          let $1 = header === storage_header;
          if ($1 && open_line.startsWith("open: ")) {
            let open$1 = open_line.slice(6);
            return $result.map(
              decode_drawings(rest$2, $List$Empty$const),
              (drawings) => { return new Saved(open$1, drawings, colors); },
            );
          } else {
            return new Error(undefined);
          }
        },
      );
    },
  );
}

export function init(_) {
  let _block;
  let $1 = $result.try$($data.storage_get(storage_key), decode_saved);
  if ($1 instanceof Ok) {
    let name = $1[0].open;
    let drawings = $1[0].drawings;
    let colors = $1[0].colors;
    _block = [name, drawings, colors];
  } else {
    _block = ["", $List$Empty$const, default_colors];
  }
  let $ = _block;
  let name = $[0];
  let drawings = $[1];
  let colors = $[2];
  let drawings$1 = $list.append(
    drawings,
    $list.filter(
      $examples.all,
      (example) => {
        return $result.is_error($list.key_find(drawings, example[0]));
      },
    ),
  );
  let _block$1;
  let $2 = $list.key_pop(drawings$1, tutorial_name);
  if ($2 instanceof Ok) {
    let source = $2[0][0];
    let rest = $2[0][1];
    _block$1 = listPrepend([tutorial_name, source], rest);
  } else {
    _block$1 = drawings$1;
  }
  let drawings$2 = _block$1;
  let _block$2;
  let $4 = $list.key_find(drawings$2, name);
  if ($4 instanceof Ok) {
    let source = $4[0];
    _block$2 = [name, source];
  } else if (drawings$2 instanceof $Empty) {
    _block$2 = ["untitled", default_code];
  } else {
    let first = drawings$2.head;
    _block$2 = first;
  }
  let $3 = _block$2;
  let name$1 = $3[0];
  let source = $3[1];
  return open(
    new Model(
      "",
      true,
      Option$None$const,
      50,
      1.0,
      $list.key_set(drawings$2, name$1, source),
      "",
      0,
      Option$None$const,
      colors,
      $List$Empty$const,
      false,
    ),
    name$1,
    source,
  );
}

function encode_saved(saved) {
  let colors = $list.map(
    saved.colors,
    (color) => {
      return $int.to_string(color.hue) + (() => {
        let $ = color.saved;
        if ($) {
          return " saved";
        } else {
          return " random";
        }
      })();
    },
  );
  let entries = $list.map(
    saved.drawings,
    (entry) => {
      let name = entry[0];
      let code = entry[1];
      let size = $int.to_string($string.byte_size(code));
      return ((((("drawing: " + name) + "\nbytes: ") + size) + "\n") + code) + "\n";
    },
  );
  return (((((storage_header + "\nopen: ") + saved.open) + "\ncolors: ") + $string.join(
    colors,
    ", ",
  )) + "\n") + $string.concat(entries);
}

function save(model) {
  let text = encode_saved(
    new Saved(model.drawing, model.drawings, model.colors),
  );
  return $effect.from((_) => { return $data.storage_set(storage_key, text); });
}

function open_and_save(model, name, source) {
  let $ = open(model, name, source);
  let model$1 = $[0];
  let effects = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(effects, listPrepend(save(model$1), $List$Empty$const)),
    ),
  ];
}

function with_speed(model) {
  let _block;
  let $ = model.paused;
  if ($) {
    _block = 0.0;
  } else {
    _block = model.speed;
  }
  let rate = _block;
  return [model, $effect.from((_) => { return $render.set_speed(rate); })];
}

function set_color(colors, index, color) {
  return $list.index_map(
    colors,
    (old, i) => {
      let $ = i === index;
      if ($) {
        return color;
      } else {
        return old;
      }
    },
  );
}

function recolor(model) {
  let paths = color_paths(model.paths, model.colors);
  return $effect.from((_) => { return $render.set_drawing(paths); });
}

function parse_speed(text) {
  let $ = $float.parse(text);
  if ($ instanceof Ok) {
    return $;
  } else {
    return $result.map($int.parse(text), $int.to_float);
  }
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let drawings = $list.key_set(model.drawings, model.drawing, text);
    let $ = run(
      new Model(
        text,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        drawings,
        model.drawing,
        model.new_picks,
        model.notice,
        model.colors,
        model.paths,
        model.paused,
      ),
      OnError$KeepDrawing$const,
    );
    let model$1 = $[0];
    let draw = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(draw, listPrepend(save(model$1), $List$Empty$const)),
      ),
    ];
  } else if (msg instanceof OpenDrawing) {
    let value = msg[0];
    if (value === "\n+new") {
      return [
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.drawing,
          model.new_picks + 1,
          model.notice,
          model.colors,
          model.paths,
          model.paused,
        ),
        $effect.from(
          (dispatch) => {
            return dispatch(new NameDrawing($data.prompt_drawing_name()));
          },
        ),
      ];
    } else {
      let name = msg[0];
      let $ = $list.key_find(model.drawings, name);
      if ($ instanceof Ok) {
        let source = $[0];
        return open_and_save(model, name, source);
      } else {
        return [model, $effect.none()];
      }
    }
  } else if (msg instanceof NameDrawing) {
    let name = msg[0];
    let name$1 = $string.trim(name);
    let $ = $list.key_find(model.drawings, name$1);
    if (name$1 === "") {
      return [model, $effect.none()];
    } else if ($ instanceof Ok) {
      let source = $[0];
      return open_and_save(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.drawing,
          model.new_picks,
          new Some(
            ("A drawing named \"" + name$1) + "\" already exists, so it has been opened instead.",
          ),
          model.colors,
          model.paths,
          model.paused,
        ),
        name$1,
        source,
      );
    } else {
      return open_and_save(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          $list.append(
            model.drawings,
            listPrepend([name$1, new_drawing_code], $List$Empty$const),
          ),
          model.drawing,
          model.new_picks,
          model.notice,
          model.colors,
          model.paths,
          model.paused,
        ),
        name$1,
        new_drawing_code,
      );
    }
  } else if (msg instanceof DismissNotice) {
    return [
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.drawing,
        model.new_picks,
        Option$None$const,
        model.colors,
        model.paths,
        model.paused,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShapeSlider) {
    let text = msg[0];
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let value = $[0];
      if (value === model.shape_slider) {
        return [model, $effect.none()];
      } else {
        let value$1 = $[0];
        return run(
          new Model(
            model.source,
            model.code_open,
            model.error,
            value$1,
            model.speed,
            model.drawings,
            model.drawing,
            model.new_picks,
            model.notice,
            model.colors,
            model.paths,
            model.paused,
          ),
          OnError$KeepDrawing$const,
        );
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let text = msg[0];
    let $ = parse_speed(text);
    if ($ instanceof Ok) {
      let speed = $[0];
      return with_speed(
        new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          speed,
          model.drawings,
          model.drawing,
          model.new_picks,
          model.notice,
          model.colors,
          model.paths,
          model.paused,
        ),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetColor) {
    let index = msg[0];
    let text = msg[1];
    let current = color_at(model.colors, index);
    let $ = $int.parse(text);
    if ($ instanceof Ok) {
      let hue = $[0];
      if (((hue !== current.hue) || !current.saved)) {
        let colors = set_color(model.colors, index, new LineColor(hue, true));
        let model$1 = new Model(
          model.source,
          model.code_open,
          model.error,
          model.shape_slider,
          model.speed,
          model.drawings,
          model.drawing,
          model.new_picks,
          model.notice,
          colors,
          model.paths,
          model.paused,
        );
        return [
          model$1,
          $effect.batch(
            listPrepend(
              recolor(model$1),
              listPrepend(save(model$1), $List$Empty$const),
            ),
          ),
        ];
      } else {
        return [model, $effect.none()];
      }
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof RandomColor) {
    let index = msg[0];
    let current = color_at(model.colors, index);
    let colors = set_color(
      model.colors,
      index,
      new LineColor(current.hue, false),
    );
    let model$1 = new Model(
      model.source,
      model.code_open,
      model.error,
      model.shape_slider,
      model.speed,
      model.drawings,
      model.drawing,
      model.new_picks,
      model.notice,
      colors,
      model.paths,
      model.paused,
    );
    return [model$1, save(model$1)];
  } else if (msg instanceof Play) {
    return with_speed(
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.drawing,
        model.new_picks,
        model.notice,
        model.colors,
        model.paths,
        false,
      ),
    );
  } else if (msg instanceof Pause) {
    return with_speed(
      new Model(
        model.source,
        model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.drawing,
        model.new_picks,
        model.notice,
        model.colors,
        model.paths,
        true,
      ),
    );
  } else if (msg instanceof Reset) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else {
    return [
      new Model(
        model.source,
        !model.code_open,
        model.error,
        model.shape_slider,
        model.speed,
        model.drawings,
        model.drawing,
        model.new_picks,
        model.notice,
        model.colors,
        model.paths,
        model.paused,
      ),
      $effect.none(),
    ];
  }
}

function view_notice(model) {
  let $ = model.notice;
  if ($ instanceof Some) {
    let message = $[0];
    return $html.div(
      listPrepend(
        $attr.class$("notice"),
        listPrepend(
          $attr.styles(
            listPrepend(
              ["position", "fixed"],
              listPrepend(
                ["inset", "0"],
                listPrepend(
                  ["z-index", "100"],
                  listPrepend(
                    ["display", "flex"],
                    listPrepend(
                      ["align-items", "center"],
                      listPrepend(
                        ["justify-content", "center"],
                        listPrepend(
                          ["background", "rgba(0, 0, 0, 0.5)"],
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        $html.div(
          listPrepend(
            $attr.role("alertdialog"),
            listPrepend(
              $attr.styles(
                listPrepend(
                  ["display", "flex"],
                  listPrepend(
                    ["flex-direction", "column"],
                    listPrepend(
                      ["align-items", "flex-end"],
                      listPrepend(
                        ["gap", "14px"],
                        listPrepend(
                          ["max-width", "360px"],
                          listPrepend(
                            ["padding", "18px 20px"],
                            listPrepend(
                              ["background", "#1a1a3e"],
                              listPrepend(
                                ["border", "1px solid #4a4a8a"],
                                listPrepend(
                                  ["border-radius", "8px"],
                                  listPrepend(
                                    ["line-height", "1.4"],
                                    $List$Empty$const,
                                  ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
          ),
          listPrepend(
            $html.span(
              listPrepend(
                $attr.style("align-self", "stretch"),
                $List$Empty$const,
              ),
              listPrepend($html.text(message), $List$Empty$const),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.autofocus(true),
                    listPrepend(
                      $event.on_click(Msg$DismissNotice$const),
                      $List$Empty$const,
                    ),
                  ),
                ),
                listPrepend($html.text("OK"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else {
    return $element.none();
  }
}

function view_color(color, index) {
  let number = $int.to_string(index + 1);
  return $html.div(
    listPrepend(
      $attr.styles(
        listPrepend(
          ["display", "flex"],
          listPrepend(
            ["align-items", "center"],
            listPrepend(
              ["gap", "8px"],
              listPrepend(
                ["flex", "1"],
                listPrepend(["white-space", "nowrap"], $List$Empty$const),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      $html.span(
        listPrepend(
          $attr.attribute("data-test-id", "color-swatch-" + number),
          listPrepend(
            $attr.styles(
              listPrepend(
                ["flex-shrink", "0"],
                listPrepend(
                  ["width", "16px"],
                  listPrepend(
                    ["height", "16px"],
                    listPrepend(
                      ["border", "1px solid #4a4a8a"],
                      listPrepend(
                        ["border-radius", "4px"],
                        listPrepend(
                          ["background", $render.hue_color(color.hue)],
                          $List$Empty$const,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            $List$Empty$const,
          ),
        ),
        $List$Empty$const,
      ),
      listPrepend(
        $html.span(
          $List$Empty$const,
          listPrepend($html.text("color " + number), $List$Empty$const),
        ),
        listPrepend(
          $html.input(
            toList([
              $attr.type_("range"),
              $attr.class$("hue-slider"),
              $attr.attribute("data-test-id", "color-slider-" + number),
              $attr.attribute("aria-label", "Hue of line color " + number),
              $attr.min("0"),
              $attr.max("360"),
              $attr.step("1"),
              $attr.value($int.to_string(color.hue)),
              $attr.styles(
                listPrepend(
                  ["flex", "1"],
                  listPrepend(["min-width", "40px"], $List$Empty$const),
                ),
              ),
              $event.on_input(
                (_capture) => { return new SetColor(index, _capture); },
              ),
              $event.on_change(
                (_capture) => { return new SetColor(index, _capture); },
              ),
            ]),
          ),
          listPrepend(
            $html.span(
              listPrepend(
                $attr.styles(
                  listPrepend(
                    ["min-width", "3.6em"],
                    listPrepend(["font-size", "12px"], $List$Empty$const),
                  ),
                ),
                $List$Empty$const,
              ),
              listPrepend(
                $html.text(
                  (() => {
                    let $ = color.saved;
                    if ($) {
                      return "saved";
                    } else {
                      return "random";
                    }
                  })(),
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $attr.attribute("data-test-id", "color-random-" + number),
                    listPrepend(
                      $attr.attribute(
                        "title",
                        ("Give color " + number) + " a random hue each time the drawing is made",
                      ),
                      listPrepend(
                        $attr.style("font-size", "12px"),
                        listPrepend(
                          $attr.disabled(!color.saved),
                          listPrepend(
                            $event.on_click(new RandomColor(index)),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend($html.text("Random"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_slider(name, test_id, range, value, shown, on_input) {
  return $html.label(
    listPrepend(
      $attr.styles(
        listPrepend(
          ["display", "flex"],
          listPrepend(
            ["align-items", "center"],
            listPrepend(
              ["gap", "8px"],
              listPrepend(
                ["flex", "1"],
                listPrepend(["min-width", "220px"], $List$Empty$const),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      $html.span(
        $List$Empty$const,
        listPrepend($html.text(name), $List$Empty$const),
      ),
      listPrepend(
        $html.input(
          listPrepend(
            $attr.type_("range"),
            listPrepend(
              $attr.attribute("data-test-id", test_id),
              listPrepend(
                $attr.min(range[0]),
                listPrepend(
                  $attr.max(range[1]),
                  listPrepend(
                    $attr.step(range[2]),
                    listPrepend(
                      $attr.value(value),
                      listPrepend(
                        $attr.style("flex", "1"),
                        listPrepend(
                          $event.on_input(on_input),
                          listPrepend(
                            $event.on_change(on_input),
                            $List$Empty$const,
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $html.span(
            listPrepend(
              $attr.styles(
                listPrepend(
                  ["min-width", "6.5em"],
                  listPrepend(
                    ["font-family", "ui-monospace, Menlo, monospace"],
                    listPrepend(["font-size", "13px"], $List$Empty$const),
                  ),
                ),
              ),
              $List$Empty$const,
            ),
            listPrepend($html.text(shown), $List$Empty$const),
          ),
          $List$Empty$const,
        ),
      ),
    ),
  );
}

function view_button(icon, title, msg) {
  return $html.button(
    listPrepend(
      $attr.class$("icon-btn"),
      listPrepend(
        $attr.attribute("title", title),
        listPrepend(
          $attr.attribute("aria-label", title),
          listPrepend($event.on_click(msg), $List$Empty$const),
        ),
      ),
    ),
    listPrepend($html.text(icon), $List$Empty$const),
  );
}

function view_controls(model) {
  let speed = $float.to_string(model.speed) + "×";
  return $html.div(
    listPrepend(
      $attr.class$("controls"),
      listPrepend(
        $attr.styles(
          listPrepend(
            ["display", "flex"],
            listPrepend(
              ["flex-wrap", "wrap"],
              listPrepend(
                ["align-items", "center"],
                listPrepend(
                  ["gap", "10px 20px"],
                  listPrepend(
                    ["padding", "10px 14px"],
                    listPrepend(
                      ["background", "#1a1a3e"],
                      listPrepend(
                        ["border-top", "1px solid #3a3a5e"],
                        $List$Empty$const,
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    ),
    listPrepend(
      $html.style($List$Empty$const, controls_css),
      listPrepend(
        $html.div(
          listPrepend(
            $attr.styles(
              listPrepend(
                ["display", "flex"],
                listPrepend(["gap", "6px"], $List$Empty$const),
              ),
            ),
            $List$Empty$const,
          ),
          listPrepend(
            view_button("▶", "Play", Msg$Play$const),
            listPrepend(
              view_button("⏸", "Pause", Msg$Pause$const),
              listPrepend(
                view_button("⏮", "Reset", Msg$Reset$const),
                $List$Empty$const,
              ),
            ),
          ),
        ),
        listPrepend(
          view_slider(
            "shape",
            "shape-slider",
            ["0", "100", "1"],
            $int.to_string(model.shape_slider),
            $int.to_string(model.shape_slider),
            (var0) => { return new SetShapeSlider(var0); },
          ),
          listPrepend(
            view_slider(
              "speed",
              "speed-slider",
              ["-3", "3", "0.25"],
              $float.to_string(model.speed),
              (() => {
                let $ = model.paused;
                if ($) {
                  return speed + " (paused)";
                } else {
                  return speed;
                }
              })(),
              (var0) => { return new SetSpeed(var0); },
            ),
            listPrepend(
              $html.div(
                listPrepend(
                  $attr.styles(
                    listPrepend(
                      ["flex-basis", "100%"],
                      listPrepend(
                        ["display", "grid"],
                        listPrepend(
                          [
                            "grid-template-columns",
                            "repeat(auto-fit, minmax(270px, 1fr))",
                          ],
                          listPrepend(["gap", "8px 20px"], $List$Empty$const),
                        ),
                      ),
                    ),
                  ),
                  $List$Empty$const,
                ),
                $list.index_map(model.colors, view_color),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_error(model) {
  let $ = model.error;
  if ($ instanceof Some) {
    let message = $[0];
    return $html.div(
      listPrepend(
        $attr.class$("error"),
        listPrepend(
          $attr.role("alert"),
          listPrepend(
            $attr.styles(
              toList([
                ["position", "absolute"],
                ["top", "12px"],
                ["left", "56px"],
                ["right", "16px"],
                ["z-index", "5"],
                ["padding", "10px 14px"],
                ["border", "1px solid #ff6b6b"],
                ["border-radius", "6px"],
                ["background", "#b3261e"],
                ["color", "#ffffff"],
                ["font-family", "ui-monospace, Menlo, monospace"],
                ["font-size", "13px"],
                ["line-height", "1.4"],
                ["white-space", "pre-wrap"],
                ["word-break", "break-word"],
              ]),
            ),
            $List$Empty$const,
          ),
        ),
      ),
      listPrepend($html.text("Error: " + message), $List$Empty$const),
    );
  } else {
    return $element.none();
  }
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend(
      $attr.styles(
        listPrepend(
          ["flex", "1"],
          listPrepend(
            ["min-width", "0"],
            listPrepend(
              ["display", "flex"],
              listPrepend(["flex-direction", "column"], $List$Empty$const),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      $html.div(
        listPrepend(
          $attr.class$("canvas-area"),
          listPrepend($attr.style("min-height", "0"), $List$Empty$const),
        ),
        listPrepend(
          view_reveal_code(model),
          listPrepend(
            $html.canvas(
              listPrepend(
                $attr.id("animation-canvas"),
                listPrepend($attr.class$("canvas"), $List$Empty$const),
              ),
            ),
            listPrepend(view_error(model), $List$Empty$const),
          ),
        ),
      ),
      listPrepend(view_controls(model), $List$Empty$const),
    ),
  );
}

function view_drawing_menu(model) {
  return $html.select(
    listPrepend(
      $attr.attribute("data-test-id", "drawing-select"),
      listPrepend(
        $attr.styles(
          listPrepend(
            ["flex", "1"],
            listPrepend(
              ["padding", "4px 6px"],
              listPrepend(
                ["background", "#2a2a4a"],
                listPrepend(
                  ["color", "#d4c5a0"],
                  listPrepend(
                    ["border", "1px solid #4a4a8a"],
                    listPrepend(
                      ["border-radius", "4px"],
                      listPrepend(["font-size", "14px"], $List$Empty$const),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
        listPrepend(
          $event.on_change((var0) => { return new OpenDrawing(var0); }),
          $List$Empty$const,
        ),
      ),
    ),
    $list.append(
      $list.map(
        model.drawings,
        (entry) => {
          return $html.option(
            listPrepend(
              $attr.value(entry[0]),
              listPrepend(
                $attr.selected(entry[0] === model.drawing),
                $List$Empty$const,
              ),
            ),
            (() => {
              let $ = entry[0] === tutorial_name;
              if ($) {
                return entry[0] + " (Learn How to Draw)";
              } else {
                return entry[0];
              }
            })(),
          );
        },
      ),
      listPrepend(
        $html.option(
          listPrepend($attr.value(new_option), $List$Empty$const),
          "+ New drawing…",
        ),
        $List$Empty$const,
      ),
    ),
  );
}

function view_drawing_select(model) {
  return $keyed.element(
    "label",
    listPrepend(
      $attr.styles(
        listPrepend(
          ["order", "2"],
          listPrepend(
            ["display", "flex"],
            listPrepend(
              ["align-items", "center"],
              listPrepend(
                ["gap", "8px"],
                listPrepend(
                  ["padding", "8px 14px"],
                  listPrepend(
                    ["border-bottom", "1px solid #3a3a5e"],
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    ),
    listPrepend(
      [
        "label",
        $html.span(
          $List$Empty$const,
          listPrepend($html.text("drawing"), $List$Empty$const),
        ),
      ],
      listPrepend(
        ["menu-" + $int.to_string(model.new_picks), view_drawing_menu(model)],
        $List$Empty$const,
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend(
          $html.div(
            listPrepend(
              $attr.class$("code-stack"),
              listPrepend(
                $attr.styles(
                  listPrepend(
                    ["flex", "1"],
                    listPrepend(
                      ["min-width", "0"],
                      listPrepend(
                        ["display", "flex"],
                        listPrepend(
                          ["flex-direction", "column"],
                          listPrepend(["overflow", "hidden"], $List$Empty$const),
                        ),
                      ),
                    ),
                  ),
                ),
                $List$Empty$const,
              ),
            ),
            listPrepend(
              $html.style($List$Empty$const, code_stack_css),
              listPrepend(
                view_drawing_select(model),
                listPrepend(
                  $editor.view_panel(Msg$ToggleCode$const),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          $List$Empty$const,
        ),
      ),
      listPrepend(
        view_anim(model),
        listPrepend(view_notice(model), $List$Empty$const),
      ),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      1096,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 36319,
        end: 36368,
        pattern_start: 36330,
        pattern_end: 36335
      }
    )
  }
  return undefined;
}

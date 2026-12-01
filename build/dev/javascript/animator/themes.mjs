//# sourceMappingURL=themes.mjs.map
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  toList,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export class Theme extends $CustomType {
  constructor(name, keywords, colors) {
    super();
    this.name = name;
    this.keywords = keywords;
    this.colors = colors;
  }
}
export const Theme$Theme = (name, keywords, colors) =>
  new Theme(name, keywords, colors);
export const Theme$isTheme = (value) => value instanceof Theme;
export const Theme$Theme$name = (value) => value.name;
export const Theme$Theme$0 = (value) => value.name;
export const Theme$Theme$keywords = (value) => value.keywords;
export const Theme$Theme$1 = (value) => value.keywords;
export const Theme$Theme$colors = (value) => value.colors;
export const Theme$Theme$2 = (value) => value.colors;

/**
 * The themes that the app knows. Each keyword is lower case. One with a space
 * in it has to appear as that phrase, and the others match a whole word.
 * No colour is very dark, because the canvas is.
 */
export const all = /* @__PURE__ */ toList([
  /* @__PURE__ */ new Theme(
    "Cal",
    /* @__PURE__ */ listPrepend(
      "cal",
      listPrepend(
        "berkeley",
        listPrepend(
          "bears",
          listPrepend("golden bears", listPrepend("ucb", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [212, 100, 45],
      listPrepend([41, 98, 54], listPrepend([205, 60, 78], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Batman",
    /* @__PURE__ */ listPrepend(
      "batman",
      listPrepend(
        "gotham",
        listPrepend("dark knight", listPrepend("bat", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [50, 100, 55],
      listPrepend([220, 8, 58], listPrepend([225, 60, 45], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Superman",
    /* @__PURE__ */ listPrepend(
      "superman",
      listPrepend(
        "krypton",
        listPrepend("hero", listPrepend("superhero", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [355, 90, 52],
      listPrepend([215, 90, 52], listPrepend([50, 100, 55], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Spider-Man",
    /* @__PURE__ */ listPrepend(
      "spiderman",
      listPrepend("spider man", listPrepend("spider", $List$Empty$const)),
    ),
    /* @__PURE__ */ listPrepend(
      [355, 90, 50],
      listPrepend([220, 85, 50], listPrepend([0, 0, 92], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Hulk",
    /* @__PURE__ */ listPrepend(
      "hulk",
      listPrepend("monster", $List$Empty$const),
    ),
    /* @__PURE__ */ listPrepend(
      [110, 70, 45],
      listPrepend([275, 60, 50], listPrepend([85, 60, 60], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Summer",
    /* @__PURE__ */ listPrepend(
      "summer",
      listPrepend(
        "beach",
        listPrepend(
          "sunny",
          listPrepend("vacation", listPrepend("tropical", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [48, 100, 60],
      listPrepend([190, 90, 55], listPrepend([15, 95, 62], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Winter",
    /* @__PURE__ */ listPrepend(
      "winter",
      listPrepend(
        "snow",
        listPrepend(
          "ice",
          listPrepend(
            "icy",
            listPrepend(
              "frozen",
              listPrepend("cold", listPrepend("frost", $List$Empty$const)),
            ),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [200, 80, 75],
      listPrepend([0, 0, 92], listPrepend([215, 70, 58], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Autumn",
    /* @__PURE__ */ listPrepend(
      "autumn",
      listPrepend(
        "fall",
        listPrepend(
          "harvest",
          listPrepend("thanksgiving", listPrepend("pumpkin", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [25, 90, 52],
      listPrepend([8, 75, 48], listPrepend([42, 90, 52], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Spring",
    /* @__PURE__ */ listPrepend(
      "spring",
      listPrepend(
        "flower",
        listPrepend(
          "blossom",
          listPrepend("garden", listPrepend("bloom", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [330, 80, 75],
      listPrepend([100, 60, 60], listPrepend([50, 90, 70], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Ocean",
    /* @__PURE__ */ listPrepend(
      "ocean",
      listPrepend(
        "sea",
        listPrepend(
          "water",
          listPrepend(
            "wave",
            listPrepend("aqua", listPrepend("marine", $List$Empty$const)),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [200, 90, 50],
      listPrepend([175, 75, 50], listPrepend([225, 75, 60], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Sunset",
    /* @__PURE__ */ listPrepend(
      "sunset",
      listPrepend(
        "sunrise",
        listPrepend(
          "dusk",
          listPrepend("dawn", listPrepend("twilight", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [15, 95, 58],
      listPrepend([335, 85, 60], listPrepend([275, 60, 58], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Forest",
    /* @__PURE__ */ listPrepend(
      "forest",
      listPrepend(
        "nature",
        listPrepend(
          "jungle",
          listPrepend(
            "tree",
            listPrepend("earth", listPrepend("woods", $List$Empty$const)),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [125, 55, 42],
      listPrepend([90, 55, 50], listPrepend([30, 45, 45], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Fire",
    /* @__PURE__ */ listPrepend(
      "fire",
      listPrepend(
        "hot",
        listPrepend(
          "flame",
          listPrepend(
            "lava",
            listPrepend(
              "angry",
              listPrepend("anger", listPrepend("rage", $List$Empty$const)),
            ),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [5, 95, 52],
      listPrepend([25, 100, 52], listPrepend([48, 100, 55], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Happy",
    /* @__PURE__ */ listPrepend(
      "happy",
      listPrepend(
        "joy",
        listPrepend(
          "cheerful",
          listPrepend(
            "fun",
            listPrepend("party", listPrepend("excited", $List$Empty$const)),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [50, 100, 58],
      listPrepend([325, 90, 65], listPrepend([185, 85, 55], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Sad",
    /* @__PURE__ */ listPrepend(
      "sad",
      listPrepend(
        "lonely",
        listPrepend(
          "rain",
          listPrepend(
            "rainy",
            listPrepend("melancholy", listPrepend("gloomy", $List$Empty$const)),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [215, 45, 50],
      listPrepend([230, 25, 60], listPrepend([200, 30, 70], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Calm",
    /* @__PURE__ */ listPrepend(
      "calm",
      listPrepend(
        "peace",
        listPrepend(
          "relax",
          listPrepend(
            "chill",
            listPrepend(
              "zen",
              listPrepend("serene", listPrepend("quiet", $List$Empty$const)),
            ),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [170, 45, 65],
      listPrepend([205, 50, 72], listPrepend([260, 40, 75], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Love",
    /* @__PURE__ */ listPrepend(
      "love",
      listPrepend(
        "romance",
        listPrepend(
          "romantic",
          listPrepend("valentine", listPrepend("heart", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [350, 90, 58],
      listPrepend([335, 85, 72], listPrepend([0, 75, 45], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Spooky",
    /* @__PURE__ */ listPrepend(
      "spooky",
      listPrepend(
        "halloween",
        listPrepend(
          "scary",
          listPrepend("horror", listPrepend("ghost", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [28, 100, 52],
      listPrepend([275, 65, 50], listPrepend([95, 75, 50], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Christmas",
    /* @__PURE__ */ listPrepend(
      "christmas",
      listPrepend(
        "xmas",
        listPrepend("santa", listPrepend("holiday", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [0, 80, 50],
      listPrepend([135, 65, 40], listPrepend([45, 90, 58], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Neon",
    /* @__PURE__ */ listPrepend(
      "neon",
      listPrepend(
        "cyberpunk",
        listPrepend(
          "retro",
          listPrepend("synthwave", listPrepend("arcade", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [315, 100, 60],
      listPrepend(
        [180, 100, 50],
        listPrepend([265, 100, 65], $List$Empty$const),
      ),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Space",
    /* @__PURE__ */ listPrepend(
      "space",
      listPrepend(
        "galaxy",
        listPrepend(
          "night",
          listPrepend(
            "cosmic",
            listPrepend("star", listPrepend("moon", $List$Empty$const)),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [255, 70, 62],
      listPrepend([285, 65, 55], listPrepend([205, 90, 70], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Pastel",
    /* @__PURE__ */ listPrepend(
      "pastel",
      listPrepend(
        "soft",
        listPrepend(
          "baby",
          listPrepend("gentle", listPrepend("cute", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [340, 70, 82],
      listPrepend([195, 70, 80], listPrepend([95, 55, 80], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Rainbow",
    /* @__PURE__ */ listPrepend(
      "rainbow",
      listPrepend(
        "pride",
        listPrepend("colorful", listPrepend("colourful", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [0, 90, 60],
      listPrepend([120, 75, 50], listPrepend([240, 90, 65], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "USA",
    /* @__PURE__ */ listPrepend(
      "usa",
      listPrepend(
        "america",
        listPrepend(
          "american",
          listPrepend("patriotic", listPrepend("july", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [355, 85, 52],
      listPrepend([0, 0, 92], listPrepend([220, 85, 52], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Royal",
    /* @__PURE__ */ listPrepend(
      "royal",
      listPrepend(
        "gold",
        listPrepend(
          "luxury",
          listPrepend(
            "king",
            listPrepend("queen", listPrepend("elegant", $List$Empty$const)),
          ),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [45, 90, 55],
      listPrepend([270, 60, 50], listPrepend([0, 0, 88], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Candy",
    /* @__PURE__ */ listPrepend(
      "candy",
      listPrepend(
        "sweet",
        listPrepend("bubblegum", listPrepend("dessert", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [330, 95, 70],
      listPrepend([190, 85, 65], listPrepend([55, 95, 65], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Desert",
    /* @__PURE__ */ listPrepend(
      "desert",
      listPrepend(
        "sand",
        listPrepend("western", listPrepend("canyon", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [35, 60, 62],
      listPrepend([18, 65, 50], listPrepend([175, 35, 55], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Monochrome",
    /* @__PURE__ */ listPrepend(
      "monochrome",
      listPrepend(
        "black and white",
        listPrepend("grey", listPrepend("gray", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [0, 0, 92],
      listPrepend([0, 0, 65], listPrepend([0, 0, 42], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Energy",
    /* @__PURE__ */ listPrepend(
      "energy",
      listPrepend(
        "energetic",
        listPrepend(
          "electric",
          listPrepend("power", listPrepend("lightning", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [55, 100, 55],
      listPrepend([195, 100, 55], listPrepend([300, 90, 60], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Magic",
    /* @__PURE__ */ listPrepend(
      "magic",
      listPrepend(
        "mystery",
        listPrepend(
          "mystical",
          listPrepend("wizard", listPrepend("dream", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [270, 70, 62],
      listPrepend([240, 60, 58], listPrepend([180, 60, 60], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Cozy",
    /* @__PURE__ */ listPrepend(
      "cozy",
      listPrepend(
        "coffee",
        listPrepend(
          "warm",
          listPrepend("cabin", listPrepend("chocolate", $List$Empty$const)),
        ),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [25, 45, 45],
      listPrepend([35, 55, 65], listPrepend([15, 60, 52], $List$Empty$const)),
    ),
  ),
  /* @__PURE__ */ new Theme(
    "Matrix",
    /* @__PURE__ */ listPrepend(
      "matrix",
      listPrepend(
        "hacker",
        listPrepend("code", listPrepend("computer", $List$Empty$const)),
      ),
    ),
    /* @__PURE__ */ listPrepend(
      [120, 100, 50],
      listPrepend([135, 80, 35], listPrepend([110, 60, 70], $List$Empty$const)),
    ),
  ),
]);

function from_letters(words) {
  let _block;
  let _pipe = $string.join(words, " ");
  let _pipe$1 = $string.to_utf_codepoints(_pipe);
  _block = $list.fold(
    _pipe$1,
    7,
    (number, letter) => {
      return (number * 31 + $string.utf_codepoint_to_int(letter)) % 360_000;
    },
  );
  let number = _block;
  let hue = number % 360;
  let gap = 90 + (((globalThis.Math.trunc(number / 360))) % 61);
  return listPrepend(
    [hue, 85, 65],
    listPrepend(
      [(hue + gap) % 360, 85, 65],
      listPrepend([(hue + gap * 2) % 360, 85, 65], $List$Empty$const),
    ),
  );
}

function matches(words, keyword) {
  let $ = $string.contains(keyword, " ");
  if ($) {
    return $string.contains(
      (" " + $string.join(words, " ")) + " ",
      (" " + keyword) + " ",
    );
  } else {
    return $list.any(
      words,
      (word) => {
        return ((word === keyword) || (word === (keyword + "s"))) || (($string.length(
          keyword,
        ) >= 5) && $string.starts_with(word, keyword));
      },
    );
  }
}

function words(description) {
  let _pipe = $string.lowercase(description);
  let _pipe$1 = $string.to_graphemes(_pipe);
  let _pipe$2 = $list.map(
    _pipe$1,
    (letter) => {
      let $ = $string.contains("abcdefghijklmnopqrstuvwxyz0123456789", letter);
      if ($) {
        return letter;
      } else {
        return " ";
      }
    },
  );
  let _pipe$3 = $string.concat(_pipe$2);
  let _pipe$4 = $string.split(_pipe$3, " ");
  return $list.filter(_pipe$4, (word) => { return word !== ""; });
}

/**
 * The three colours for a description, and the name of the theme they come
 * from. When no theme matches, the name is "" and the colours are worked out
 * from the letters of the description, so the same words always give the same
 * colours.
 */
export function colors_for(description) {
  let words$1 = words(description);
  let best = $list.fold(
    all,
    [0, new Theme("", $List$Empty$const, $List$Empty$const)],
    (best, theme) => {
      let score = $list.count(
        theme.keywords,
        (_capture) => { return matches(words$1, _capture); },
      );
      let $ = score > best[0];
      if ($) {
        return [score, theme];
      } else {
        return best;
      }
    },
  );
  if (best[0] === 0) {
    return ["", from_letters(words$1)];
  } else {
    let theme = best[1];
    return [theme.name, theme.colors];
  }
}

/**
 * The colour as CSS.
 */
export function css(color) {
  return ((((("hsl(" + $int.to_string(color[0])) + ", ") + $int.to_string(
    color[1],
  )) + "%, ") + $int.to_string(color[2])) + "%)";
}

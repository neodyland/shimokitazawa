/**
 * Shimokitazawa Theme Color Palette
 *
 * Inspired by the iconic 4-color palette ("野獣4原色"):
 * - Shirt (服):     #3E343F  Deep Plum Charcoal
 * - Face (顔):      #A1736B  Muted Terracotta Rose
 * - Blind (ブラインド): #979F9B  Sage Gray
 * - Wall (壁):      #C9BFB6  Warm Greige
 */

export const CORE_PALETTE = {
  shirt: "#3E343F",
  face: "#A1736B",
  blind: "#979F9B",
  wall: "#C9BFB6",
} as const;

export interface ThemeTokens {
  name: string;
  appearance: "dark" | "light";
  ui: {
    bgDeep: string;
    bgSurface: string;
    bgEditor: string;
    bgElevated: string;
    bgHighlight: string;
    bgSelection: string;
    border: string;
    borderSubtle: string;
    fgPrimary: string;
    fgSecondary: string;
    fgMuted: string;
    fgSubtle: string;
    accent: string;
    accentHover: string;
    accentFg: string;
    cursor: string;
    lineHighlight: string;
    scrollbar: string;
    scrollbarHover: string;
  };
  syntax: {
    comment: string;
    keyword: string;
    string: string;
    function: string;
    type: string;
    constant: string;
    variable: string;
    property: string;
    operator: string;
    punctuation: string;
    tag: string;
    link: string;
    escape: string;
  };
  semantic: {
    error: string;
    warning: string;
    success: string;
    info: string;
    hint: string;
  };
  ansi: {
    black: string;
    red: string;
    green: string;
    yellow: string;
    blue: string;
    magenta: string;
    cyan: string;
    white: string;
    brightBlack: string;
    brightRed: string;
    brightGreen: string;
    brightYellow: string;
    brightBlue: string;
    brightMagenta: string;
    brightCyan: string;
    brightWhite: string;
  };
}

export const SHIMOKITAZAWA_DARK: ThemeTokens = {
  name: "Shimokitazawa Dark",
  appearance: "dark",
  ui: {
    bgDeep: "#312932",
    bgSurface: "#362D37",
    bgEditor: CORE_PALETTE.shirt, // #3E343F
    bgElevated: "#493E4A",
    bgHighlight: "#574A59",
    bgSelection: "#A1736B44",
    border: "#534754",
    borderSubtle: "#483D49",
    fgPrimary: "#DDD4CC",
    fgSecondary: CORE_PALETTE.wall, // #C9BFB6
    fgMuted: CORE_PALETTE.blind, // #979F9B
    fgSubtle: "#7E7680",
    accent: CORE_PALETTE.face, // #A1736B
    accentHover: "#B5847B",
    accentFg: "#FAF6F2",
    cursor: "#D69A90",
    lineHighlight: "#473C48",
    scrollbar: "#979F9B38",
    scrollbarHover: "#979F9B66",
  },
  syntax: {
    comment: "#9DA6A2",
    keyword: "#D1978E",
    string: "#A9BDB3",
    function: "#E2C9B0",
    type: "#B8C7C0",
    constant: "#D49E8E",
    variable: "#E4DCD5",
    property: CORE_PALETTE.wall, // #C9BFB6
    operator: "#B5ACA5",
    punctuation: "#A8A09B",
    tag: "#D1978E",
    link: "#9FB8AD",
    escape: "#E0B39A",
  },
  semantic: {
    error: "#D9827C",
    warning: "#DBBA8F",
    success: "#93B8A6",
    info: "#96ADB8",
    hint: CORE_PALETTE.blind, // #979F9B
  },
  ansi: {
    black: "#2C242D",
    red: "#C97D76",
    green: "#93B5A5",
    yellow: "#D6B78E",
    blue: "#8FA6B5",
    magenta: "#B88FA8",
    cyan: "#97B5B0",
    white: CORE_PALETTE.wall,
    brightBlack: "#6E6570",
    brightRed: "#DF948D",
    brightGreen: "#ABC9BA",
    brightYellow: "#E6CCA6",
    brightBlue: "#A7BCCA",
    brightMagenta: "#CEA8BF",
    brightCyan: "#AFC9C5",
    brightWhite: "#EFE9E3",
  },
};

export const SHIMOKITAZAWA_LIGHT: ThemeTokens = {
  name: "Shimokitazawa Light",
  appearance: "light",
  ui: {
    bgDeep: CORE_PALETTE.wall, // #C9BFB6
    bgSurface: "#D2C9C1",
    bgEditor: "#DDD5CE",
    bgElevated: "#D1C7BE",
    bgHighlight: "#C2B7AE",
    bgSelection: "#A1736B38",
    border: "#B5ABA2",
    borderSubtle: "#C2B9B0",
    fgPrimary: CORE_PALETTE.shirt, // #3E343F
    fgSecondary: "#564A57",
    fgMuted: "#525C57",
    fgSubtle: "#756E6B",
    accent: CORE_PALETTE.face, // #A1736B
    accentHover: "#8F625A",
    accentFg: "#FAF6F2",
    cursor: "#7E4C44",
    lineHighlight: "#D3CAC2",
    scrollbar: "#3E343F30",
    scrollbarHover: "#3E343F55",
  },
  syntax: {
    comment: "#525C57",
    keyword: "#7E4C44",
    string: "#3E5B4D",
    function: "#5D4361",
    type: "#42575D",
    constant: "#824B38",
    variable: CORE_PALETTE.shirt, // #3E343F
    property: "#6B474E",
    operator: "#5C515C",
    punctuation: "#635961",
    tag: "#7E4C44",
    link: "#3E5B4D",
    escape: "#7D5132",
  },
  semantic: {
    error: "#A6443E",
    warning: "#8C6229",
    success: "#406654",
    info: "#456070",
    hint: "#5C6661",
  },
  ansi: {
    black: CORE_PALETTE.shirt,
    red: "#A34B45",
    green: "#476959",
    yellow: "#8A652E",
    blue: "#486173",
    magenta: "#734B69",
    cyan: "#446B66",
    white: "#E6DFD8",
    brightBlack: "#695E6A",
    brightRed: "#BA5B54",
    brightGreen: "#587D6C",
    brightYellow: "#A1793D",
    brightBlue: "#59758A",
    brightMagenta: "#8A5D7E",
    brightCyan: "#557F79",
    brightWhite: "#F5F0EB",
  },
};

export const ALL_THEMES: ThemeTokens[] = [
  SHIMOKITAZAWA_DARK,
  SHIMOKITAZAWA_LIGHT,
];

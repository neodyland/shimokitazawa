import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import {
  ALL_THEMES,
  SHIMOKITAZAWA_DARK,
  SHIMOKITAZAWA_LIGHT,
  type ThemeTokens,
} from "./palette.ts";

const ROOT_DIR = resolve(import.meta.dirname, "..");

function buildVSCodeTheme(t: ThemeTokens) {
  const { ui, syntax, semantic, ansi } = t;

  return {
    $schema: "vscode://schemas/color-theme",
    name: t.name,
    type: t.appearance,
    semanticHighlighting: true,
    colors: {
      // Base
      focusBorder: ui.accent,
      foreground: ui.fgPrimary,
      disabledForeground: ui.fgSubtle,
      "widget.border": ui.border,
      "selection.background": ui.bgSelection,
      descriptionForeground: ui.fgSecondary,
      errorForeground: semantic.error,
      "icon.foreground": ui.fgSecondary,

      // Text
      "textLink.foreground": syntax.link,
      "textLink.activeForeground": ui.accent,
      "textBlockQuote.background": ui.bgSurface,
      "textBlockQuote.border": ui.accent,
      "textCodeBlock.background": ui.bgDeep,

      // Buttons & Inputs
      "button.background": ui.accent,
      "button.foreground": ui.accentFg,
      "button.hoverBackground": ui.accentHover,
      "button.secondaryBackground": ui.bgElevated,
      "button.secondaryForeground": ui.fgPrimary,
      "button.secondaryHoverBackground": ui.bgHighlight,
      "input.background": ui.bgDeep,
      "input.border": ui.border,
      "input.foreground": ui.fgPrimary,
      "input.placeholderForeground": ui.fgMuted,
      "inputOption.activeBorder": ui.accent,
      "inputOption.activeBackground": ui.bgSelection,
      "dropdown.background": ui.bgSurface,
      "dropdown.border": ui.border,
      "dropdown.foreground": ui.fgPrimary,

      // Scrollbar
      "scrollbar.shadow": "#00000022",
      "scrollbarSlider.background": ui.scrollbar,
      "scrollbarSlider.hoverBackground": ui.scrollbarHover,
      "scrollbarSlider.activeBackground": ui.scrollbarHover,

      // Badges & Progress
      "badge.background": ui.accent,
      "badge.foreground": ui.accentFg,
      "progressBar.background": ui.accent,

      // Lists & Trees
      "list.activeSelectionBackground": ui.bgHighlight,
      "list.activeSelectionForeground": ui.fgPrimary,
      "list.inactiveSelectionBackground": ui.bgElevated,
      "list.inactiveSelectionForeground": ui.fgPrimary,
      "list.hoverBackground": ui.bgElevated,
      "list.hoverForeground": ui.fgPrimary,
      "list.focusOutline": ui.accent,
      "list.highlightForeground": ui.accent,
      "list.errorForeground": semantic.error,
      "list.warningForeground": semantic.warning,

      // Activity Bar
      "activityBar.background": ui.bgDeep,
      "activityBar.foreground": ui.fgPrimary,
      "activityBar.inactiveForeground": ui.fgMuted,
      "activityBar.border": ui.borderSubtle,
      "activityBar.activeBorder": ui.accent,
      "activityBarBadge.background": ui.accent,
      "activityBarBadge.foreground": ui.accentFg,

      // Side Bar
      "sideBar.background": ui.bgSurface,
      "sideBar.foreground": ui.fgSecondary,
      "sideBar.border": ui.borderSubtle,
      "sideBarTitle.foreground": ui.fgPrimary,
      "sideBarSectionHeader.background": ui.bgDeep,
      "sideBarSectionHeader.foreground": ui.fgPrimary,
      "sideBarSectionHeader.border": ui.borderSubtle,

      // Editor Groups & Tabs
      "editorGroup.border": ui.borderSubtle,
      "editorGroupHeader.tabsBackground": ui.bgDeep,
      "editorGroupHeader.tabsBorder": ui.borderSubtle,
      "tab.activeBackground": ui.bgEditor,
      "tab.activeForeground": ui.fgPrimary,
      "tab.activeBorderTop": ui.accent,
      "tab.inactiveBackground": ui.bgDeep,
      "tab.inactiveForeground": ui.fgMuted,
      "tab.hoverBackground": ui.bgSurface,
      "tab.border": ui.borderSubtle,

      // Editor
      "editor.background": ui.bgEditor,
      "editor.foreground": ui.fgPrimary,
      "editorLineNumber.foreground": ui.fgSubtle,
      "editorLineNumber.activeForeground": ui.fgSecondary,
      "editorCursor.foreground": ui.cursor,
      "editor.selectionBackground": ui.bgSelection,
      "editor.inactiveSelectionBackground": ui.bgElevated,
      "editor.selectionHighlightBackground": ui.bgElevated,
      "editor.wordHighlightBackground": ui.bgElevated,
      "editor.findMatchBackground": `${ui.accent}66`,
      "editor.findMatchHighlightBackground": `${ui.accent}33`,
      "editor.lineHighlightBackground": ui.lineHighlight,
      "editorIndentGuide.background1": ui.borderSubtle,
      "editorIndentGuide.activeBackground1": ui.border,
      "editorWhitespace.foreground": ui.border,
      "editorBracketMatch.background": ui.bgHighlight,
      "editorBracketMatch.border": ui.accent,
      "editorGutter.background": ui.bgEditor,
      "editorGutter.addedBackground": semantic.success,
      "editorGutter.modifiedBackground": semantic.warning,
      "editorGutter.deletedBackground": semantic.error,

      // Editor Widgets
      "editorWidget.background": ui.bgSurface,
      "editorWidget.border": ui.border,
      "editorSuggestWidget.background": ui.bgSurface,
      "editorSuggestWidget.border": ui.border,
      "editorSuggestWidget.foreground": ui.fgPrimary,
      "editorSuggestWidget.selectedBackground": ui.bgHighlight,
      "editorSuggestWidget.highlightForeground": ui.accent,
      "editorHoverWidget.background": ui.bgSurface,
      "editorHoverWidget.border": ui.border,

      // Diagnostics
      "editorError.foreground": semantic.error,
      "editorWarning.foreground": semantic.warning,
      "editorInfo.foreground": semantic.info,
      "editorHint.foreground": semantic.hint,

      // Diff Editor
      "diffEditor.insertedTextBackground": `${semantic.success}26`,
      "diffEditor.removedTextBackground": `${semantic.error}26`,

      // Panel
      "panel.background": ui.bgSurface,
      "panel.border": ui.borderSubtle,
      "panelTitle.activeBorder": ui.accent,
      "panelTitle.activeForeground": ui.fgPrimary,
      "panelTitle.inactiveForeground": ui.fgMuted,

      // Status Bar
      "statusBar.background": ui.bgDeep,
      "statusBar.foreground": ui.fgSecondary,
      "statusBar.border": ui.borderSubtle,
      "statusBar.debuggingBackground": ui.accent,
      "statusBar.debuggingForeground": ui.accentFg,
      "statusBar.noFolderBackground": ui.bgDeep,
      "statusBarItem.hoverBackground": ui.bgElevated,

      // Title Bar
      "titleBar.activeBackground": ui.bgDeep,
      "titleBar.activeForeground": ui.fgPrimary,
      "titleBar.inactiveBackground": ui.bgDeep,
      "titleBar.inactiveForeground": ui.fgMuted,
      "titleBar.border": ui.borderSubtle,

      // Breadcrumbs
      "breadcrumb.background": ui.bgEditor,
      "breadcrumb.foreground": ui.fgMuted,
      "breadcrumb.focusForeground": ui.fgPrimary,
      "breadcrumb.activeSelectionForeground": ui.accent,

      // Git Decorations
      "gitDecoration.addedResourceForeground": semantic.success,
      "gitDecoration.modifiedResourceForeground": semantic.warning,
      "gitDecoration.deletedResourceForeground": semantic.error,
      "gitDecoration.untrackedResourceForeground": semantic.success,
      "gitDecoration.ignoredResourceForeground": ui.fgSubtle,
      "gitDecoration.conflictingResourceForeground": semantic.error,

      // Terminal
      "terminal.background": ui.bgSurface,
      "terminal.foreground": ui.fgPrimary,
      "terminalCursor.foreground": ui.cursor,
      "terminal.ansiBlack": ansi.black,
      "terminal.ansiRed": ansi.red,
      "terminal.ansiGreen": ansi.green,
      "terminal.ansiYellow": ansi.yellow,
      "terminal.ansiBlue": ansi.blue,
      "terminal.ansiMagenta": ansi.magenta,
      "terminal.ansiCyan": ansi.cyan,
      "terminal.ansiWhite": ansi.white,
      "terminal.ansiBrightBlack": ansi.brightBlack,
      "terminal.ansiBrightRed": ansi.brightRed,
      "terminal.ansiBrightGreen": ansi.brightGreen,
      "terminal.ansiBrightYellow": ansi.brightYellow,
      "terminal.ansiBrightBlue": ansi.brightBlue,
      "terminal.ansiBrightMagenta": ansi.brightMagenta,
      "terminal.ansiBrightCyan": ansi.brightCyan,
      "terminal.ansiBrightWhite": ansi.brightWhite,
    },
    tokenColors: [
      {
        name: "Comments",
        scope: ["comment", "punctuation.definition.comment"],
        settings: {
          foreground: syntax.comment,
          fontStyle: "italic",
        },
      },
      {
        name: "Keywords & Storage",
        scope: [
          "keyword",
          "storage.type",
          "storage.modifier",
          "keyword.control",
          "keyword.operator.new",
          "keyword.operator.expression",
        ],
        settings: {
          foreground: syntax.keyword,
        },
      },
      {
        name: "Strings",
        scope: ["string", "string.quoted", "string.template"],
        settings: {
          foreground: syntax.string,
        },
      },
      {
        name: "String Escape & RegExp",
        scope: ["constant.character.escape", "string.regexp"],
        settings: {
          foreground: syntax.escape,
        },
      },
      {
        name: "Functions & Methods",
        scope: [
          "entity.name.function",
          "meta.function-call",
          "support.function",
          "variable.function",
        ],
        settings: {
          foreground: syntax.function,
        },
      },
      {
        name: "Types, Classes & Interfaces",
        scope: [
          "entity.name.type",
          "entity.name.class",
          "entity.other.inherited-class",
          "support.type",
          "support.class",
        ],
        settings: {
          foreground: syntax.type,
        },
      },
      {
        name: "Constants, Numbers & Booleans",
        scope: [
          "constant.numeric",
          "constant.language",
          "constant.other",
          "variable.other.constant",
        ],
        settings: {
          foreground: syntax.constant,
        },
      },
      {
        name: "Variables & Parameters",
        scope: ["variable", "variable.parameter", "variable.other"],
        settings: {
          foreground: syntax.variable,
        },
      },
      {
        name: "Properties & Attributes",
        scope: [
          "variable.other.property",
          "entity.other.attribute-name",
          "support.type.property-name",
          "meta.object-literal.key",
        ],
        settings: {
          foreground: syntax.property,
        },
      },
      {
        name: "Operators & Punctuation",
        scope: ["keyword.operator", "punctuation"],
        settings: {
          foreground: syntax.operator,
        },
      },
      {
        name: "HTML / XML / JSX Tags",
        scope: ["entity.name.tag", "punctuation.definition.tag"],
        settings: {
          foreground: syntax.tag,
        },
      },
      {
        name: "Markdown Headings",
        scope: ["markup.heading", "entity.name.section"],
        settings: {
          foreground: syntax.keyword,
          fontStyle: "bold",
        },
      },
      {
        name: "Markdown Links",
        scope: ["markup.underline.link", "string.other.link"],
        settings: {
          foreground: syntax.link,
        },
      },
      {
        name: "Markdown Bold",
        scope: ["markup.bold"],
        settings: {
          foreground: syntax.function,
          fontStyle: "bold",
        },
      },
      {
        name: "Markdown Italic",
        scope: ["markup.italic"],
        settings: {
          foreground: syntax.constant,
          fontStyle: "italic",
        },
      },
      {
        name: "Markdown Code",
        scope: ["markup.inline.raw", "markup.fenced_code.block"],
        settings: {
          foreground: syntax.string,
        },
      },
      {
        name: "Invalid",
        scope: ["invalid", "invalid.illegal"],
        settings: {
          foreground: semantic.error,
          fontStyle: "underline",
        },
      },
    ],
    semanticTokenColors: {
      function: syntax.function,
      method: syntax.function,
      type: syntax.type,
      class: syntax.type,
      interface: syntax.type,
      enum: syntax.type,
      enumMember: syntax.constant,
      property: syntax.property,
      variable: syntax.variable,
      "variable.readonly": syntax.constant,
      parameter: syntax.variable,
      keyword: syntax.keyword,
      string: syntax.string,
      number: syntax.constant,
      comment: syntax.comment,
    },
  };
}

function buildZedVariant(t: ThemeTokens) {
  const { ui, syntax, semantic, ansi } = t;

  return {
    name: t.name,
    appearance: t.appearance,
    style: {
      // Borders
      border: ui.border,
      "border.variant": ui.borderSubtle,
      "border.focused": ui.accent,
      "border.selected": ui.accent,
      "border.transparent": "#00000000",
      "border.disabled": ui.borderSubtle,

      // Surfaces & Backgrounds
      background: ui.bgDeep,
      "surface.background": ui.bgSurface,
      "elevated_surface.background": ui.bgElevated,
      "panel.background": ui.bgSurface,
      "panel.focused_border": ui.accent,
      "pane.focused_border": ui.accent,
      "title_bar.background": ui.bgDeep,
      "title_bar.inactive_background": ui.bgDeep,
      "toolbar.background": ui.bgEditor,
      "tab_bar.background": ui.bgDeep,
      "tab.inactive_background": ui.bgDeep,
      "tab.active_background": ui.bgEditor,
      "status_bar.background": ui.bgDeep,

      // Elements
      "element.background": ui.bgElevated,
      "element.hover": ui.bgHighlight,
      "element.active": ui.bgHighlight,
      "element.selected": ui.bgHighlight,
      "element.disabled": ui.bgSurface,
      "ghost_element.background": "#00000000",
      "ghost_element.hover": ui.bgElevated,
      "ghost_element.active": ui.bgHighlight,
      "ghost_element.selected": ui.bgHighlight,
      "ghost_element.disabled": "#00000000",
      "drop_target.background": ui.bgSelection,

      // Text & Icons
      text: ui.fgPrimary,
      "text.muted": ui.fgMuted,
      "text.placeholder": ui.fgSubtle,
      "text.disabled": ui.fgSubtle,
      "text.accent": ui.accent,
      icon: ui.fgPrimary,
      "icon.muted": ui.fgMuted,
      "icon.disabled": ui.fgSubtle,
      "icon.placeholder": ui.fgSubtle,
      "icon.accent": ui.accent,

      // Scrollbar
      "scrollbar.thumb.background": ui.scrollbar,
      "scrollbar.thumb.hover_background": ui.scrollbarHover,
      "scrollbar.thumb.border": "#00000000",
      "scrollbar.track.background": "#00000000",
      "scrollbar.track.border": ui.borderSubtle,

      // Editor
      "editor.foreground": ui.fgPrimary,
      "editor.background": ui.bgEditor,
      "editor.gutter.background": ui.bgEditor,
      "editor.subheader.background": ui.bgSurface,
      "editor.active_line.background": ui.lineHighlight,
      "editor.highlighted_line.background": ui.lineHighlight,
      "editor.line_number": ui.fgSubtle,
      "editor.active_line_number": ui.fgSecondary,
      "editor.hover_line_number": ui.fgSecondary,
      "editor.invisible": ui.border,
      "editor.wrap_guide": ui.borderSubtle,
      "editor.active_wrap_guide": ui.border,
      "editor.document_highlight.read_background": ui.bgElevated,
      "editor.document_highlight.write_background": ui.bgHighlight,
      "search.match_background": `${ui.accent}44`,
      "link_text.hover": syntax.link,

      // Status / Diagnostics / VCS
      conflict: semantic.error,
      "conflict.background": `${semantic.error}22`,
      "conflict.border": semantic.error,
      created: semantic.success,
      "created.background": `${semantic.success}22`,
      "created.border": semantic.success,
      deleted: semantic.error,
      "deleted.background": `${semantic.error}22`,
      "deleted.border": semantic.error,
      error: semantic.error,
      "error.background": `${semantic.error}22`,
      "error.border": semantic.error,
      hidden: ui.fgSubtle,
      "hidden.background": ui.bgSurface,
      "hidden.border": ui.borderSubtle,
      hint: semantic.hint,
      "hint.background": `${semantic.hint}22`,
      "hint.border": semantic.hint,
      ignored: ui.fgSubtle,
      "ignored.background": ui.bgSurface,
      "ignored.border": ui.borderSubtle,
      info: semantic.info,
      "info.background": `${semantic.info}22`,
      "info.border": semantic.info,
      modified: semantic.warning,
      "modified.background": `${semantic.warning}22`,
      "modified.border": semantic.warning,
      predictive: ui.fgMuted,
      "predictive.background": ui.bgSurface,
      "predictive.border": ui.borderSubtle,
      renamed: semantic.info,
      "renamed.background": `${semantic.info}22`,
      "renamed.border": semantic.info,
      success: semantic.success,
      "success.background": `${semantic.success}22`,
      "success.border": semantic.success,
      unreachable: ui.fgSubtle,
      "unreachable.background": ui.bgSurface,
      "unreachable.border": ui.borderSubtle,
      warning: semantic.warning,
      "warning.background": `${semantic.warning}22`,
      "warning.border": semantic.warning,

      // Terminal
      "terminal.background": ui.bgSurface,
      "terminal.foreground": ui.fgPrimary,
      "terminal.bright_foreground": ui.fgPrimary,
      "terminal.dim_foreground": ui.fgMuted,
      "terminal.ansi.black": ansi.black,
      "terminal.ansi.red": ansi.red,
      "terminal.ansi.green": ansi.green,
      "terminal.ansi.yellow": ansi.yellow,
      "terminal.ansi.blue": ansi.blue,
      "terminal.ansi.magenta": ansi.magenta,
      "terminal.ansi.cyan": ansi.cyan,
      "terminal.ansi.white": ansi.white,
      "terminal.ansi.bright_black": ansi.brightBlack,
      "terminal.ansi.bright_red": ansi.brightRed,
      "terminal.ansi.bright_green": ansi.brightGreen,
      "terminal.ansi.bright_yellow": ansi.brightYellow,
      "terminal.ansi.bright_blue": ansi.brightBlue,
      "terminal.ansi.bright_magenta": ansi.brightMagenta,
      "terminal.ansi.bright_cyan": ansi.brightCyan,
      "terminal.ansi.bright_white": ansi.brightWhite,

      // Collaboration Players
      players: [
        {
          cursor: ui.cursor,
          background: ui.accent,
          selection: ui.bgSelection,
        },
        {
          cursor: syntax.string,
          background: syntax.string,
          selection: `${syntax.string}33`,
        },
        {
          cursor: syntax.function,
          background: syntax.function,
          selection: `${syntax.function}33`,
        },
        {
          cursor: syntax.type,
          background: syntax.type,
          selection: `${syntax.type}33`,
        },
      ],

      // Syntax
      syntax: {
        attribute: { color: syntax.property },
        boolean: { color: syntax.constant },
        comment: { color: syntax.comment, font_style: "italic" },
        "comment.doc": { color: syntax.comment, font_style: "italic" },
        constant: { color: syntax.constant },
        constructor: { color: syntax.type },
        embedded: { color: syntax.variable },
        emphasis: { color: syntax.constant, font_style: "italic" },
        "emphasis.strong": { color: syntax.function, font_weight: 700 },
        enum: { color: syntax.type },
        function: { color: syntax.function },
        hint: { color: semantic.hint },
        keyword: { color: syntax.keyword },
        label: { color: syntax.keyword },
        link_text: { color: syntax.link },
        link_uri: { color: syntax.link, font_style: "italic" },
        number: { color: syntax.constant },
        operator: { color: syntax.operator },
        predictive: { color: ui.fgMuted, font_style: "italic" },
        preproc: { color: syntax.keyword },
        primary: { color: ui.fgPrimary },
        property: { color: syntax.property },
        punctuation: { color: syntax.punctuation },
        "punctuation.bracket": { color: syntax.punctuation },
        "punctuation.delimiter": { color: syntax.punctuation },
        "punctuation.list_marker": { color: syntax.keyword },
        "punctuation.special": { color: syntax.escape },
        string: { color: syntax.string },
        "string.escape": { color: syntax.escape },
        "string.regex": { color: syntax.escape },
        "string.special": { color: syntax.escape },
        "string.special.symbol": { color: syntax.constant },
        tag: { color: syntax.tag },
        "text.literal": { color: syntax.string },
        title: { color: syntax.keyword, font_weight: 700 },
        type: { color: syntax.type },
        variable: { color: syntax.variable },
        "variable.special": { color: syntax.keyword },
        variant: { color: syntax.type },
      },
    },
  };
}

function buildZedThemeFamily() {
  return {
    $schema: "https://zed.dev/schema/themes/v0.2.0.json",
    name: "Shimokitazawa",
    author: "Shimokitazawa Theme Contributors",
    themes: ALL_THEMES.map(buildZedVariant),
  };
}

function writeJson(filePath: string, data: unknown) {
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

function main() {
  const vscodeDarkPath = resolve(
    ROOT_DIR,
    "vscode/themes/shimokitazawa-dark-color-theme.json",
  );
  const vscodeLightPath = resolve(
    ROOT_DIR,
    "vscode/themes/shimokitazawa-light-color-theme.json",
  );
  const zedThemePath = resolve(ROOT_DIR, "zed/themes/shimokitazawa.json");

  writeJson(vscodeDarkPath, buildVSCodeTheme(SHIMOKITAZAWA_DARK));
  writeJson(vscodeLightPath, buildVSCodeTheme(SHIMOKITAZAWA_LIGHT));
  writeJson(zedThemePath, buildZedThemeFamily());

  console.log("Generated themes:");
  console.log(`  - ${vscodeDarkPath}`);
  console.log(`  - ${vscodeLightPath}`);
  console.log(`  - ${zedThemePath}`);
}

main();

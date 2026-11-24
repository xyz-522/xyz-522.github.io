const themeParameters = new URLSearchParams(window.location.search);
const parentTheme = window.parent === window
  ? null
  : window.parent.document.documentElement.dataset.theme;
const initialTheme = ["dark", "light"].includes(themeParameters.get("theme"))
  ? themeParameters.get("theme")
  : ["dark", "light"].includes(document.documentElement.dataset.theme)
    ? document.documentElement.dataset.theme
    : ["dark", "light"].includes(parentTheme)
      ? parentTheme
      : "dark";

document.documentElement.dataset.theme = initialTheme;

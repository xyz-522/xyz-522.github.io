function applyPageLanguage(language) {
  document.documentElement.dataset.lang = language;
  document.documentElement.lang = language === "en" ? "en" : "zh-CN";

  document.querySelectorAll("[data-en]").forEach((element) => {
    if (element.dataset.zhHtml === undefined) element.dataset.zhHtml = element.innerHTML;
    if (language === "en") {
      element.textContent = element.dataset.en;
    } else {
      element.innerHTML = element.dataset.zhHtml;
    }
  });

  const translatedAttributes = [
    { attribute: "aria-label", selector: "[data-en-aria-label]", englishKey: "enAriaLabel", chineseKey: "zhAriaLabel" },
    { attribute: "alt", selector: "[data-en-alt]", englishKey: "enAlt", chineseKey: "zhAlt" }
  ];

  translatedAttributes.forEach(({ attribute, selector, englishKey, chineseKey }) => {
    document.querySelectorAll(selector).forEach((element) => {
      if (element.dataset[chineseKey] === undefined) {
        element.dataset[chineseKey] = element.getAttribute(attribute) || "";
      }
      element.setAttribute(attribute, language === "en"
        ? element.dataset[englishKey]
        : element.dataset[chineseKey]);
    });
  });

  document.querySelectorAll("[data-en-title]").forEach((element) => {
    if (element.dataset.zhTitle === undefined) element.dataset.zhTitle = element.title;
    element.title = language === "en" ? element.dataset.enTitle : element.dataset.zhTitle;
  });
}

window.addEventListener("message", (event) => {
  if (event.source !== window.parent) return;

  const message = event.data;
  if (!message || message.type !== "language:change") return;
  if (message.language !== "zh" && message.language !== "en") return;

  applyPageLanguage(message.language);
});

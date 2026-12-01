const noteContent = document.querySelector(".note-content");
const noteId = document.documentElement.dataset.noteId;
let resizeScheduled = false;

function sendNoteHeight() {
  window.parent.postMessage({
    type: "note-page:resize",
    height: noteContent.scrollHeight
  }, "*");
}

function scheduleNoteHeight() {
  if (resizeScheduled) return;
  resizeScheduled = true;
  window.requestAnimationFrame(() => {
    resizeScheduled = false;
    sendNoteHeight();
  });
}

function sendNoteHeadings() {
  const headings = Array.from(noteContent.querySelectorAll("h2, h3"));
  const usedIds = new Set();

  headings.forEach((heading, index) => {
    if (!heading.id || usedIds.has(heading.id)) {
      let suffix = index + 1;
      let id = `note-section-${suffix}`;
      while (document.getElementById(id) && document.getElementById(id) !== heading) {
        suffix += 1;
        id = `note-section-${suffix}`;
      }
      heading.id = id;
    }
    usedIds.add(heading.id);
  });

  window.parent.postMessage({
    type: "note-page:headings",
    noteId,
    headings: headings.map((heading) => ({
      id: heading.id,
      level: Number(heading.tagName.slice(1)),
      text: heading.textContent.trim()
    }))
  }, "*");
}

window.addEventListener("message", (event) => {
  if (event.source !== window.parent) return;
  const message = event.data;
  if (message && message.type === "theme:change" &&
      (message.theme === "dark" || message.theme === "light")) {
    document.documentElement.dataset.theme = message.theme;
    return;
  }
  if (message && message.type === "language:change" &&
      (message.language === "zh" || message.language === "en")) {
    sendNoteHeadings();
    return;
  }
  if (message && message.type === "note-page:request-size") {
    scheduleNoteHeight();
  }
});

new ResizeObserver(scheduleNoteHeight).observe(noteContent);
window.addEventListener("resize", scheduleNoteHeight);
window.parent.postMessage({ type: "note-page:opened", id: noteId }, "*");
sendNoteHeadings();
scheduleNoteHeight();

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

window.addEventListener("message", (event) => {
  if (event.source !== window.parent) return;
  const message = event.data;
  if (message && message.type === "theme:change" &&
      (message.theme === "dark" || message.theme === "light")) {
    document.documentElement.dataset.theme = message.theme;
    return;
  }
  if (message && message.type === "note-page:request-size") {
    scheduleNoteHeight();
  }
});

new ResizeObserver(scheduleNoteHeight).observe(noteContent);
window.addEventListener("resize", scheduleNoteHeight);
window.parent.postMessage({ type: "note-page:opened", id: noteId }, "*");
scheduleNoteHeight();

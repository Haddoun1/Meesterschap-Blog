console.log("Bomboclat");

document.querySelectorAll("dialog").forEach((d) => d.removeAttribute("open"));

function updateClock() {
  const clock = document.getElementById("clock");
  const now = new Date();
  clock.textContent = now.toLocaleTimeString("nl-NL", {
    hour: "2-digit",
    minute: "2-digit",
  });
  clock.setAttribute("datetime", now.toISOString());
}
updateClock();
setInterval(updateClock, 30000);

document.querySelectorAll("dialog").forEach((dialog) => {
  const header = dialog.querySelector(".dialog-header");

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("mousedown", (e) => {
    if (e.target.closest("button")) return;

    isDragging = true;

    const rect = dialog.getBoundingClientRect();
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;

    dialog.style.margin = "0";
    dialog.style.position = "fixed";
    dialog.style.left = rect.left + "px";
    dialog.style.top = rect.top + "px";

    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    dialog.style.left = e.clientX - offsetX + "px";
    dialog.style.top = e.clientY - offsetY + "px";
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
});

document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("mousedown", () => {
    document.querySelectorAll("dialog").forEach((d) => (d.style.zIndex = "1"));
    dialog.style.zIndex = "2";
  });
});

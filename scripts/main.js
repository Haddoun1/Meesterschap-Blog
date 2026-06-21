console.log("Bomboclat");

const toggle = document.getElementById("darkmode-toggle");

toggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  toggle.setAttribute("aria-pressed", isDark);
  toggle.querySelector(".darkmode-icon").textContent = isDark ? "☀️" : "🌙";
});

const head = document.getElementById("open-about");
const about = document.getElementById("about");

head.addEventListener("click", () => {
  about.show();
  positionDialog();
});

function positionDialog() {
  const headRect = head.getBoundingClientRect();
  about.style.left =
    headRect.left + headRect.width / 2 - about.offsetWidth / 2 + "px";
  about.style.top = headRect.top - about.offsetHeight - 16 + "px";
}

document.getElementById("about-close").addEventListener("click", () => {
  about.close();
});

document.addEventListener("click", (e) => {
  if (about.open && !about.contains(e.target) && e.target !== head) {
    about.close();
  }
});

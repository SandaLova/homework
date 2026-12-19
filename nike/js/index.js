const burgerButton = document.querySelector(".burger");
const burgerMenu = document.querySelector(".header__nav");

burgerButton.addEventListener("click", () => {
  const isOpen = burgerButton.classList.toggle("burger--open");
  burgerMenu.classList.toggle("header__nav--open", isOpen);
  document.body.classList.toggle("body--no-scroll", isOpen);
  burgerButton.setAttribute("aria-expanded", isOpen);
  if (isOpen) {
    burgerButton.setAttribute("aria-label", "Закрыть меню");
  } else {
    burgerButton.setAttribute("aria-label", "Открыть меню");
  }
});

function closeMenu() {
  burgerButton.classList.remove("burger--open");
  burgerMenu.classList.remove("header__nav--open");
  document.body.classList.remove("body--no-scroll");
  burgerButton.setAttribute("aria-expanded", "false");
  burgerButton.setAttribute("aria-label", "Открыть меню");
}

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    burgerButton.classList.contains("burger--open")
  ) {
    closeMenu();
    burgerButton.focus();
  }
});

burgerMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 800) {
    closeMenu();
  }
});
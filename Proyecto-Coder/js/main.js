const nav = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
  if (!nav) {
    return;
  }

  if (window.scrollY > 20) {
    nav.classList.add("navbar-scrolled");
  } else {
    nav.classList.remove("navbar-scrolled");
  }
});

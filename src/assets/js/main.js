const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const dropdownToggle = document.querySelector(".dropdown-toggle");
const navDropdown = document.querySelector(".nav-dropdown");

if (dropdownToggle && navDropdown) {
  dropdownToggle.addEventListener("click", () => {
    const isOpen = navDropdown.classList.toggle("open");
    dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

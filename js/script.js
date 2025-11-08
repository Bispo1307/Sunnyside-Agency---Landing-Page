const iconMenu = document.querySelector(".icon-menu");
const menuMobile = document.querySelector(".menu-mobile");

iconMenu.addEventListener("click", () => {
  menuMobile.classList.toggle("show");
});

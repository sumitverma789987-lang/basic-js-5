const buttons = document.querySelectorAll(".btn");
const underline = document.querySelector("span");
const tabs = [
  document.getElementById("first-tab"),
  document.getElementById("second-tab"),
  document.getElementById("third-tab")
];
tabs[0].style.display = "block";
underline.style.left = `${buttons[0].offsetLeft}px`;
underline.style.width = `${buttons[0].offsetWidth}px`;

buttons.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    tabs.forEach(t => t.style.display = "none");
    tabs[i].style.display = "block";
    underline.style.left = `${btn.offsetLeft}px`;
    underline.style.width = `${btn.offsetWidth}px`;
  });
});

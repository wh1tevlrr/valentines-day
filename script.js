const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");

let yesScale = 1;
let noClicks = 0;

const updateYesScale = () => {
  yesButton.style.transform = `scale(${yesScale})`;
};

const maximizeYesButton = () => {
  yesButton.classList.add("is-maxed");
  noButton.classList.add("is-hidden");
};

noButton.addEventListener("click", () => {
  noClicks += 1;
  yesScale = Math.min(1 + noClicks * 0.35, 5);
  updateYesScale();

  if (yesScale >= 5) {
    maximizeYesButton();
  }
});

yesButton.addEventListener("click", () => {
  window.location.href = "tak.html";
});

"use strict";

const titleElement = document.querySelector(".title");
const buttonsContainer = document.querySelector(".buttons");
const yesButton = document.querySelector(".btn--yes");
const noButton = document.querySelector(".btn--no");
const catImg = document.querySelector(".cat-img");

const MAX_IMAGES = 5;

let play = true;
let noCount = 0;

// DANH SÁCH ẢNH (file nằm cùng folder với HTML/JS)
const images = [
  "cat-1.jpg",
  "cat-2.jpg",
  "cat-3.jpg",
  "cat-4.jpg",
  "cat-5.jpg",
];

// Ảnh khi bấm YES
const yesImage = "cat-yes.jpg";

// CLICK YES
yesButton.addEventListener("click", () => {
  titleElement.innerHTML = "Em vẫn thích chị ...cảm ơn nhìu.. 💖";
  buttonsContainer.classList.add("hidden");
  catImg.src = yesImage; // load ảnh từ cùng folder
});

// CLICK NO
noButton.addEventListener("click", () => {
  if (!play) return;

  noCount++;

  const index = Math.min(noCount, images.length - 1);
  catImg.src = images[index]; // load ảnh từ cùng folder

  resizeYesButton();
  updateNoButtonText();

  if (noCount === images.length - 1) play = false;
});

// ===== FUNCTIONS =====
function resizeYesButton() {
  const fontSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = fontSize * 1.4 + "px";
}

function generateMessage(count) {
  const messages = [
    "Không Bao Giờ",
    "Em bicc lỗi rồi ạa",
    "Mong Chị tha lỗi choo emm :((",
    "Em biết saii rồi , em không vậy nữa....",
    "Chị đừng giận em nha...",
    "Cảm ơnnnnn 💕",
  ];

  return messages[Math.min(count, messages.length - 1)];
}

function updateNoButtonText() {
  noButton.innerHTML = generateMessage(noCount);
}

let count = 0;

const countEl = document.getElementById("count");
const increaseBtn = document.getElementById("increase");
const decreaseBtn = document.getElementById("decrease");
const sendBtn = document.getElementById("sendBtn");
const numberInput = document.getElementById("numberInput");
const colorPicker = document.getElementById("colorPicker");

countEl.textContent = count;

increaseBtn.addEventListener("click", () => {
  count++;
  countEl.textContent = count;
});

decreaseBtn.addEventListener("click", () => {
  count--;
  countEl.textContent = count;
});

sendBtn.addEventListener("click", () => {
  let value = parseInt(numberInput.value);
  if (!isNaN(value)) {
    count = value;
    countEl.textContent = count;
  }
});

colorPicker.addEventListener("input", () => {
  countEl.style.color = colorPicker.value;
});

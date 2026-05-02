// 4.1 Ambil elemen
const btn = document.getElementById("btnKlik");
const input = document.getElementById("inputText");
const output = document.getElementById("output");
const form = document.getElementById("formDemo");
const nama = document.getElementById("nama");
const keyOutput = document.getElementById("keyOutput");
const box = document.getElementById("boxHover");

// 4.2 Klik
btn.addEventListener("click", function () {
  output.textContent = "Tombol diklik!";
});

// 4.3 Input & Change
input.addEventListener("input", function (e) {
  output.textContent = "Ketik: " + e.target.value;
});

// 4.4 Submit Form
form.addEventListener("submit", function (e) {
  e.preventDefault(); // cegah reload
  output.textContent = "Halo " + nama.value;
});

// 4.5 Keyup
document.addEventListener("keyup", function (e) {
  keyOutput.textContent = "Tombol terakhir: " + e.key;
});

// 4.6 Mouseover & Mouseout
box.addEventListener("mouseover", function () {
  box.style.background = "yellow";
  output.textContent = "Mouse masuk";
});

box.addEventListener("mouseout", function () {
  box.style.background = "lightgray";
  output.textContent = "Mouse keluar";
});

// 4.7 Focus & Blur
input.addEventListener("focus", function () {
  input.style.background = "#e0f7fa";
});

input.addEventListener("blur", function () {
  input.style.background = "white";
});

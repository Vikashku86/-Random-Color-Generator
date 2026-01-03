const btn = document.getElementById("btn");
const code = document.getElementById("code");

btn.addEventListener("click", () => {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
  code.innerText = randomColor;
});

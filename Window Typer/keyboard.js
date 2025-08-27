//approach

let h1 = document.querySelector("h1");
let typed = "";
window.addEventListener("keydown", (e) => {
  if (e.key === "Backspace") e.preventDefault();

  if (e.key === "Backspace") {
    typed = typed.slice(0, -1);
  } else if (e.key === "Enter") {
    typed += "\n";
  } else if (e.key.length === 1) {
    typed += e.key;
  }
  h1.innerText = typed;
});

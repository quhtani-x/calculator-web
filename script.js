// grab the screen and all the buttons
const screen = document.getElementById("screen");
let current = "";

function refresh() {
  // show whats typed, or 0 if empty
  screen.textContent = current || "0";
}

// loop over every button and decide what it does
document.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.hasAttribute("data-num")) {
      // a number or dot, just add it on
      current += btn.textContent === "0" && current === "" ? "0" : btn.textContent;
    } else if (btn.hasAttribute("data-op")) {
      // an operator, use the real symbol from the data attribute
      current += btn.getAttribute("data-op");
    } else if (btn.hasAttribute("data-clear")) {
      current = "";
    } else if (btn.hasAttribute("data-del")) {
      // delete the last character
      current = current.slice(0, -1);
    } else if (btn.hasAttribute("data-equals")) {
      // work out the answer. eval is fine here since its just my buttons.
      try {
        current = String(eval(current));
      } catch {
        current = "error";
      }
    }
    refresh();
  });
});

refresh();

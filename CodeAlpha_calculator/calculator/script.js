const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let input = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (value === "C") {
      input = "";
    } else if (value === "DEL") {
      input = input.slice(0, -1);
    } else if (value === "=") {
      try {
        input = eval(input).toString();
      } catch {
        input = "Error";
      }
    } else {
      input += value;
    }

    display.value = input;
  });
});

// Keyboard Support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if ((key >= "0" && key <= "9") || "+-*/.".includes(key)) {
    input += key;
  } else if (key === "Enter") {
    try {
      input = eval(input).toString();
    } catch {
      input = "Error";
    }
  } else if (key === "Backspace") {
    input = input.slice(0, -1);
  } else if (key === "Escape") {
    input = "";
  }

  display.value = input;
});

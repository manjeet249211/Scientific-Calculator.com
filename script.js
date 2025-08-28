const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "=") {
      try {
        display.value = eval(display.value
          .replace(/√/g, "Math.sqrt")
          .replace(/x²/g, "**2")
          .replace(/\^/g, "**"));
      } catch {
        display.value = "Error";
      }
    } else if (value === "C") {
      display.value = "";
    } else {
      display.value += value;
    }
  });
});

// Keyboard support
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (/[0-9+\-*/().]/.test(key)) {
    display.value += key;
  } else if (key === "Enter") {
    try {
      display.value = eval(display.value
        .replace(/√/g, "Math.sqrt")
        .replace(/x²/g, "**2")
        .replace(/\^/g, "**"));
    } catch {
      display.value = "Error";
    }
  } else if (key === "Backspace") {
    display.value = display.value.slice(0, -1);
  } else if (key.toLowerCase() === "c") {
    display.value = "";
  }
});
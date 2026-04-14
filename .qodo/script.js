const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
const historyList = document.getElementById("history-list");
const toggleTheme = document.getElementById("toggle-theme");
const modeBtn = document.getElementById("mode");

let current = "";
let isDegree = true;

// Botones calculadora
buttons.forEach(btn => {
  btn.addEventListener("click", () => handleInput(btn.textContent));
});

// Tema
toggleTheme.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Modo DEG/RAD
modeBtn.addEventListener("click", () => {
  isDegree = !isDegree;
  modeBtn.textContent = isDegree ? "DEG" : "RAD";
});

// Input
function handleInput(value) {
  switch (value) {
    case "C":
      current = "";
      break;

    case "=":
      calculate();
      return;

    case "π":
      current += "Math.PI";
      break;

    case "e":
      current += "Math.E";
      break;

    case "sin":
      current += isDegree ? "Math.sin((Math.PI/180)*" : "Math.sin(";
      break;

    case "cos":
      current += isDegree ? "Math.cos((Math.PI/180)*" : "Math.cos(";
      break;

    case "tan":
      current += isDegree ? "Math.tan((Math.PI/180)*" : "Math.tan(";
      break;

    case "√":
      current += "Math.sqrt(";
      break;

    case "log":
      current += "Math.log10(";
      break;

    case "ln":
      current += "Math.log(";
      break;

    case "x²":
      current += "**2";
      break;

    case "xʸ":
      current += "**";
      break;

    default:
      current += value;
  }

  display.value = current;
}

// Calcular
function calculate() {
  try {
    let result = eval(current);
    addToHistory(current + " = " + result);
    current = result.toString();

    display.style.color = "#00ffcc";
    setTimeout(() => display.style.color = "white", 500);

  } catch {
    current = "Error";
    display.style.color = "red";
  }

  display.value = current;
}

// Historial
function addToHistory(entry) {
  const li = document.createElement("li");
  li.textContent = entry;
  historyList.appendChild(li);

  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.push(entry);
  localStorage.setItem("history", JSON.stringify(history));
}

// Cargar historial
(function () {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
})();

// Limpiar historial
document.getElementById("clear-history").addEventListener("click", () => {
  localStorage.removeItem("history");
  historyList.innerHTML = "";
});

// Teclado
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || "+-*/.%()".includes(e.key)) {
    current += e.key;
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    current = current.slice(0, -1);
  }

  display.value = current;
});
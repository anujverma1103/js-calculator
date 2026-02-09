const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

// 1. Core Logic Function
function calculate(input) {
    try {
        // Handle "AC"
        if (input === "AC") {
            display.value = "";
        }
        // Handle Delete (DEL)
        else if (input === "DEL") {
            display.value = display.value.toString().slice(0, -1);
        }
        // Handle Calculation (=)
        else if (input === "=") {
            // Note: eval is risky in backend code, but acceptable for simple frontend calcs.
            // A safer alternative for production is 'Function("return " + expression)()'
            if(display.value === "") return;
            display.value = eval(display.value); 
        }
        // Handle normal inputs
        else {
            display.value += input;
        }
    } catch (error) {
        display.value = "Error";
        setTimeout(() => display.value = "", 1500); // Clear error after 1.5s
    }
}

// 2. Click Event Listener
buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        // Check if the click is on the button itself
        const val = e.target.innerText;
        calculate(val);
    });
});

// 3. Keyboard Support (Professional Touch)
document.addEventListener("keydown", (e) => {
    const key = e.key;
    
    // Map keyboard keys to calculator functions
    if ((key >= 0 && key <= 9) || key === "." || key === "/" || key === "*" || key === "-" || key === "+" || key === "%") {
        calculate(key);
    } else if (key === "Enter" || key === "=") {
        calculate("=");
    } else if (key === "Backspace") {
        calculate("DEL");
    } else if (key === "Escape" || key === "c") {
        calculate("AC");
    }
});
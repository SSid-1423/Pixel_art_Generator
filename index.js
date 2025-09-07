let container = document.querySelector(".container");
let gridButton = document.getElementById("submit-grid");
let clearGridButton = document.getElementById("clear-grid");
let gridWidth = document.getElementById("width-range");
let gridHeight = document.getElementById("height-range");
let colorButton = document.getElementById("color-input");
let eraseBtn = document.getElementById("erase-btn");
let paintBtn = document.getElementById("paint-btn");
let widthValue = document.getElementById("width-value");
let heightValue = document.getElementById("height-value");

let draw = false;
let erase = false;

// Update slider values
gridWidth.addEventListener("input", () => {
    widthValue.textContent = gridWidth.value < 10 ? `0${gridWidth.value}` : gridWidth.value;
});

gridHeight.addEventListener("input", () => {
    heightValue.textContent = gridHeight.value < 10 ? `0${gridHeight.value}` : gridHeight.value;
});

// Paint / Erase toggle
eraseBtn.addEventListener("click", () => {
    erase = true;
    eraseBtn.classList.add("active");
    paintBtn.classList.remove("active");
});

paintBtn.addEventListener("click", () => {
    erase = false;
    paintBtn.classList.add("active");
    eraseBtn.classList.remove("active");
});

// Create grid
gridButton.addEventListener("click", () => {
    container.innerHTML = "";
    for (let i = 0; i < gridHeight.value; i++) {
        let row = document.createElement("div");
        row.classList.add("gridRow");
        for (let j = 0; j < gridWidth.value; j++) {
            let col = document.createElement("div");
            col.classList.add("gridCol");

            col.addEventListener("mousedown", () => { draw = true; colorCell(col); });
            col.addEventListener("mousemove", (e) => { if(draw) colorCell(col); });
            col.addEventListener("mouseup", () => { draw = false; });

            row.appendChild(col);
        }
        container.appendChild(row);
    }
});

// Clear grid
clearGridButton.addEventListener("click", () => container.innerHTML = "");

function colorCell(col) {
    col.style.backgroundColor = erase ? "transparent" : colorButton.value;
}

// Initialize slider values
window.onload = () => {
    widthValue.textContent = "00";
    heightValue.textContent = "00";
};

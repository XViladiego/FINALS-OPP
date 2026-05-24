const canvas = document.getElementById("paintCanvas");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");
const eraserBtn = document.getElementById("eraserBtn");
const saveBtn = document.getElementById("saveBtn");

let painting = false;
let erasing = false;

// Start Drawing
function startPosition(e){
  painting = true;
  draw(e);
}

// Stop Drawing
function endPosition(){
  painting = false;
  ctx.beginPath();
}

// Draw Function
function draw(e){
  if(!painting) return;

  ctx.lineWidth = brushSize.value;
  ctx.lineCap = "round";

  if(erasing){
    ctx.strokeStyle = "white";
  } else {
    ctx.strokeStyle = colorPicker.value;
  }

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}

// Mouse Events
canvas.addEventListener("mousedown", startPosition);
canvas.addEventListener("mouseup", endPosition);
canvas.addEventListener("mousemove", draw);

// Clear Canvas
clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

// Eraser Toggle
eraserBtn.addEventListener("click", () => {
  erasing = !erasing;

  if(erasing){
    eraserBtn.textContent = "Drawing Mode";
  } else {
    eraserBtn.textContent = "Eraser";
  }
});

// Save Drawing
saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "my-painting.png";
  link.href = canvas.toDataURL();
  link.click();
});
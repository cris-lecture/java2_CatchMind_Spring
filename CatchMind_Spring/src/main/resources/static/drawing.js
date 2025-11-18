const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
let drawing = false;
let prevX = 0, prevY = 0;

const colorPicker = document.getElementById("colorPicker");
let currentColor = colorPicker.value;

colorPicker.addEventListener("input", (e) => {
  currentColor = e.target.value;
});

const drawSocket = new WebSocket("ws://192.168.45.76:8080/draw");
const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSocket.send(JSON.stringify({ type: "clear" }));

});

canvas.addEventListener("mousedown", (e) => {
  drawing = true;
  justStarted = true;
  prevX = e.offsetX;
  prevY = e.offsetY;
});

canvas.addEventListener("mouseup", () => drawing = false);

canvas.addEventListener("mousemove", (e) => {
  if (!drawing) return;

  const x = e.offsetX;
  const y = e.offsetY;

  if (justStarted) {
    justStarted = false;
    prevX = x;
    prevY = y;
    return; // 첫 이동은 선을 그리지 않음
  }

  ctx.strokeStyle = currentColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(prevX, prevY);
  ctx.lineTo(x, y);
  ctx.stroke();

  drawSocket.send(JSON.stringify({ x1: prevX, y1: prevY, x2: x, y2: y, color: currentColor }));

  prevX = x;
  prevY = y;
});


drawSocket.onmessage = (e) => {
	const data = JSON.parse(e.data);
	  if (data.type === "clear") {
	    ctx.clearRect(0, 0, canvas.width, canvas.height);
	    return;
	  }

	  const { x1, y1, x2, y2, color } = data;
	  ctx.strokeStyle = color;
	  ctx.lineWidth = 2;
	  ctx.beginPath();
	  ctx.moveTo(x1, y1);
	  ctx.lineTo(x2, y2);
	  ctx.stroke();

};

// history.js — draws the "Your Emission History" line chart
// Plain canvas, no external libraries.

document.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("historyChart");
  if (!canvas) return;

  // Sample data — later replace with real saved data from localStorage or backend
  const labels = ["Mar", "Apr", "May", "Jun", "Jul", "Aug"];
  const values = [190, 170, 110, 105, 130, 125];

  drawLineChart(canvas, labels, values);

  // Redraw on window resize so it stays sharp
  window.addEventListener("resize", () => drawLineChart(canvas, labels, values));
});

function drawLineChart(canvas, labels, values) {
  const ctx = canvas.getContext("2d");

  // Make canvas crisp on retina screens
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = 220 * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = 220;
  const padding = { top: 20, right: 20, bottom: 30, left: 40 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;

  ctx.clearRect(0, 0, width, height);

  const maxVal = Math.max(...values) * 1.2;
  const minVal = 0;

  // --- Draw horizontal gridlines + Y axis labels ---
  ctx.strokeStyle = "#e5e7eb";
  ctx.fillStyle = "#6b7280";
  ctx.font = "11px Inter, sans-serif";
  ctx.lineWidth = 1;

  const ySteps = 4;
  for (let i = 0; i <= ySteps; i++) {
    const y = padding.top + (chartHeight / ySteps) * i;
    const value = Math.round(maxVal - (maxVal / ySteps) * i);

    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();

    ctx.fillText(value, 5, y + 4);
  }

  // --- Plot points ---
  const points = values.map((val, i) => {
    const x = padding.left + (chartWidth / (values.length - 1)) * i;
    const y = padding.top + chartHeight - ((val - minVal) / (maxVal - minVal)) * chartHeight;
    return { x, y };
  });

  // --- Draw line ---
  ctx.strokeStyle = "#2e7d32";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(p.x, p.y);
    else ctx.lineTo(p.x, p.y);
  });
  ctx.stroke();

  // --- Draw dots ---
  ctx.fillStyle = "#2e7d32";
  points.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- X axis labels ---
  ctx.fillStyle = "#6b7280";
  ctx.font = "11px Inter, sans-serif";
  ctx.textAlign = "center";
  labels.forEach((label, i) => {
    ctx.fillText(label, points[i].x, height - 8);
  });
  ctx.textAlign = "start";
}
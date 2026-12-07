/* =================================
   PAGE NAVIGATION
================================= */

function goToPage(pageId) {

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(pageId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (pageId === "mir") {
    setTimeout(drawSpectrum, 100);
  }

  if (pageId === "dashboard") {
    setTimeout(drawSoilChart, 100);
  }
}


/* =================================
   MIR SPECTRUM GRAPH
   Illustrative visualization
================================= */

function drawSpectrum() {

  const canvas = document.getElementById("spectrumChart");

  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();

  if (rect.width === 0) return;

  const dpr = window.devicePixelRatio || 1;
  const width = rect.width;
  const height = 250;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.clearRect(0, 0, width, height);

  const left = 45;
  const right = width - 15;
  const top = 20;
  const bottom = height - 40;


  // Background

  ctx.fillStyle = "#fbfff8";

  ctx.fillRect(0, 0, width, height);


  // Grid

  ctx.strokeStyle = "#dcebd8";
  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {

    const y = top + (bottom - top) * i / 4;

    ctx.beginPath();

    ctx.moveTo(left, y);
    ctx.lineTo(right, y);

    ctx.stroke();

    ctx.fillStyle = "#799079";
    ctx.font = "10px Nunito Sans";
    ctx.textAlign = "right";

    ctx.fillText(
      (1 - i * 0.25).toFixed(2),
      left - 8,
      y + 4
    );

  }


  // Axis

  ctx.strokeStyle = "#77977b";

  ctx.beginPath();

  ctx.moveTo(left, top);
  ctx.lineTo(left, bottom);
  ctx.lineTo(right, bottom);

  ctx.stroke();


  // Illustrative spectrum data

  const points = 140;

  function absorption(x, center, width, depth) {

    return depth * Math.exp(
      -Math.pow((x - center) / width, 2)
    );

  }

  function signal(x) {

    return 0.84
      - absorption(x, 0.15, 0.035, 0.34)
      - absorption(x, 0.36, 0.055, 0.22)
      - absorption(x, 0.57, 0.045, 0.40)
      - absorption(x, 0.79, 0.065, 0.30)
      + 0.015 * Math.sin(x * 40)
      + 0.01 * Math.cos(x * 83);

  }


  // Spectrum line

  ctx.beginPath();

  for (let i = 0; i <= points; i++) {

    const x = i / points;

    const px = left + x * (right - left);

    const value = signal(x);

    const py = top + (1 - value) * (bottom - top);

    if (i === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }

  }

  ctx.strokeStyle = "#398a55";
  ctx.lineWidth = 2.5;

  ctx.stroke();


  // Labels

  ctx.fillStyle = "#57765d";
  ctx.font = "10px Nunito Sans";
  ctx.textAlign = "center";

  const labels = [
    "4000",
    "3200",
    "2400",
    "1600",
    "800",
    "400"
  ];

  labels.forEach((label, i) => {

    const x = left + (right - left) * i / 5;

    ctx.fillText(label, x, bottom + 17);

  });


  ctx.save();

  ctx.translate(12, height / 2);

  ctx.rotate(-Math.PI / 2);

  ctx.fillText("Relative response", 0, 0);

  ctx.restore();

  ctx.fillText(
    "Wavenumber (cm⁻¹)",
    width / 2,
    height - 5
  );

}


/* =================================
   SOIL DASHBOARD
================================= */

const soilColors = [
  "#398a55",
  "#e6b84d",
  "#4b9ab0",
  "#a58ac5",
  "#e68a65"
];

let soilValues = [45, 30, 25, 1.2, 35];


function getValue(id) {

  return Number(document.getElementById(id).value);

}


/* =================================
   DRAW SOIL CHART
================================= */

function drawSoilChart() {

  const canvas = document.getElementById("soilChart");

  if (!canvas) return;

  const rect = canvas.getBoundingClientRect();

  if (rect.width === 0) return;

  const dpr = window.devicePixelRatio || 1;

  const width = rect.width;

  const height = 250;

  canvas.width = width * dpr;

  canvas.height = height * dpr;

  const ctx = canvas.getContext("2d");

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.clearRect(0, 0, width, height);


  const labels = [
    "Nitrogen",
    "Phosphorus",
    "Potassium",
    "Organic C.",
    "Moisture"
  ];


  // Values shown are input measurements,
  // not comparable nutrient scores.

  const values = soilValues;

  const maxValue = Math.max(10, ...values) * 1.2;


  const left = 35;

  const right = width - 12;

  const top = 18;

  const bottom = height - 48;

  const graphHeight = bottom - top;


  // Chart background

  ctx.fillStyle = "#fbfff8";

  ctx.fillRect(0, 0, width, height);


  // Horizontal grid

  ctx.strokeStyle = "#e1eddd";

  ctx.lineWidth = 1;

  for (let i = 0; i <= 4; i++) {

    const y = top + graphHeight * i / 4;

    ctx.beginPath();

    ctx.moveTo(left, y);

    ctx.lineTo(right, y);

    ctx.stroke();

  }


  const slot = (right - left) / labels.length;

  const barWidth = Math.min(32, slot * 0.52);


  values.forEach((value, i) => {

    const barHeight = Math.max(
      2,
      value / maxValue * graphHeight
    );

    const x = left + slot * i + (slot - barWidth) / 2;

    const y = bottom - barHeight;


    // Bar

    ctx.fillStyle = soilColors[i];

    ctx.beginPath();

    ctx.roundRect(
      x,
      y,
      barWidth,
      barHeight,
      6
    );

    ctx.fill();


    // Value

    ctx.fillStyle = "#45634a";

    ctx.font = "bold 10px Nunito Sans";

    ctx.textAlign = "center";

    ctx.fillText(
      Number(value).toFixed(1),
      x + barWidth / 2,
      Math.max(top + 10, y - 7)
    );


    // Label

    ctx.fillStyle = "#657b68";

    ctx.font = "9px Nunito Sans";

    ctx.fillText(
      labels[i],
      x + barWidth / 2,
      bottom + 16
    );

  });


  // Chart note

  ctx.fillStyle = "#80917e";

  ctx.font = "9px Nunito Sans";

  ctx.textAlign = "center";

  ctx.fillText(
    "Entered values (original units)",
    width / 2,
    height - 7
  );

}


/* =================================
   CALCULATE SOIL FERTILITY
   DEMONSTRATION ONLY
================================= */

function calculateSoil() {

  const name =
    document.getElementById("sampleName").value.trim() ||
    "Unnamed Sample";


  const ph = getValue("ph");

  const nitrogen = getValue("nitrogen");

  const phosphorus = getValue("phosphorus");

  const potassium = getValue("potassium");

  const organic = getValue("organic");

  const moisture = getValue("moisture");


  const values = [
    ph,
    nitrogen,
    phosphorus,
    potassium,
    organic,
    moisture
  ];


  // Check valid numbers

  if (!values.every(Number.isFinite)) {

    alert("Please enter valid numbers in all soil fields.");

    return;

  }


  // Check permitted ranges

  if (
    ph < 0 || ph > 14 ||
    nitrogen < 0 || nitrogen > 100 ||
    phosphorus < 0 || phosphorus > 100 ||
    potassium < 0 || potassium > 100 ||
    organic < 0 || organic > 20 ||
    moisture < 0 || moisture > 100
  ) {

    alert("Please check your values and their permitted ranges.");

    return;

  }


  // Update result name

  document.getElementById("resultName").textContent = name;


  // Illustrative normalized indicators
  // These are NOT laboratory fertility thresholds.

  const nScore = Math.min(nitrogen, 100);

  const pScore = Math.min(phosphorus, 100);

  const kScore = Math.min(potassium, 100);

  const organicScore = Math.min(organic / 3 * 100, 100);

  const moistureScore = Math.max(
    0,
    100 - Math.abs(moisture - 35) * 2
  );

  const phScore = Math.max(
    0,
    100 - Math.abs(ph - 6.5) * 18
  );


  // Calculate demonstration score

  const score = Math.round(

    nScore * 0.20 +
    pScore * 0.15 +
    kScore * 0.20 +
    organicScore * 0.20 +
    moistureScore * 0.10 +
    phScore * 0.15

  );


  // Show score

  document.getElementById("fertilityScore").textContent = score;


  const circle = document.getElementById("scoreCircle");

  circle.style.background =
    `conic-gradient(#398a55 ${score * 3.6}deg, #e2eddc 0deg)`;


  // Result classification

  let label;

  let status;

  let message;


  if (score >= 70) {

    label = "Promising Soil 🌿";

    status = "GOOD DEMO SCORE";

    message =
      "The entered indicators produce a relatively high demonstration score.";

  } else if (score >= 40) {

    label = "Moderate Soil 🌱";

    status = "MODERATE DEMO SCORE";

    message =
      "Some entered indicators may need further investigation.";

  } else {

    label = "Needs Attention 🌻";

    status = "LOW DEMO SCORE";

    message =
      "Review the input parameters and obtain a validated soil test.";

  }


  document.getElementById("fertilityLabel").textContent = label;

  document.getElementById("fertilityMessage").textContent = message;

  document.getElementById("status").textContent = status;


  // Store actual input measurements for chart

  soilValues = [
    nitrogen,
    phosphorus,
    potassium,
    organic,
    moisture
  ];


  drawSoilChart();


  // Generate recommendations

  const recommendations = [];


  if (ph < 5.5) {

    recommendations.push(
      "🌼 Soil is acidic. Check lime requirement using a soil test."
    );

  } else if (ph > 7.5) {

    recommendations.push(
      "🌿 Soil is alkaline. Investigate nutrient availability."
    );

  } else {

    recommendations.push(
      "🌱 Check soil pH periodically to maintain suitable conditions."
    );

  }


  if (nitrogen < 40) {

    recommendations.push(
      "🍃 Review nitrogen availability and consider an appropriate nitrogen source."
    );

  } else {

    recommendations.push(
      "🌿 Nitrogen indicator is relatively high in this demo input."
    );

  }


  if (phosphorus < 30) {

    recommendations.push(
      "🌻 Review available phosphorus using laboratory soil testing."
    );

  }


  if (potassium < 30) {

    recommendations.push(
      "🌾 Review potassium availability and crop requirements."
    );

  }


  if (organic < 1) {

    recommendations.push(
      "🍂 Consider suitable compost or organic matter management."
    );

  } else {

    recommendations.push(
      "🌳 Continue practices that maintain soil organic matter."
    );

  }


  if (moisture < 20) {

    recommendations.push(
      "💧 Check irrigation and soil water conservation."
    );

  } else if (moisture > 70) {

    recommendations.push(
      "💧 Check drainage and possible waterlogging."
    );

  }


  document.getElementById("recommendationList").innerHTML =

    recommendations.map(item => `<p>${item}</p>`).join("");


  // Demonstration crop suggestion only

  let crop = "Wheat 🌾";


  if (ph < 5.5) {

    crop = "Rice 🌾 (check local suitability)";

  } else if (moisture > 70) {

    crop = "Rice 🌾 (check drainage and suitability)";

  } else if (moisture < 20) {

    crop = "Millets 🌾 (check local suitability)";

  } else if (score >= 70) {

    crop = "Maize 🌽 (check nutrient requirements)";

  }


  document.getElementById("cropName").textContent = crop;


  // Scroll to result

  document.querySelector(".result-card").scrollIntoView({

    behavior: "smooth",

    block: "start"

  });

}


/* =================================
   RESET DASHBOARD
================================= */

function resetSoil() {

  document.getElementById("sampleName").value =
    "My Soil Sample";

  document.getElementById("ph").value = 6.5;

  document.getElementById("nitrogen").value = 45;

  document.getElementById("phosphorus").value = 30;

  document.getElementById("potassium").value = 25;

  document.getElementById("organic").value = 1.2;

  document.getElementById("moisture").value = 35;


  document.getElementById("fertilityScore").textContent = "--";

  document.getElementById("fertilityLabel").textContent =
    "Ready to grow?";

  document.getElementById("fertilityMessage").textContent =
    "Enter your soil details and calculate to see the assessment.";

  document.getElementById("status").textContent =
    "Awaiting calculation";

  document.getElementById("resultName").textContent =
    "My Soil Sample";

  document.getElementById("cropName").textContent =
    "Awaiting assessment";


  document.getElementById("recommendationList").innerHTML =

    "<p>🌱 Your recommendations will appear here after calculation.</p>";


  document.getElementById("scoreCircle").style.background =

    "conic-gradient(#398a55 0deg, #e2eddc 0deg)";


  soilValues = [45, 30, 25, 1.2, 35];

  drawSoilChart();

}


/* =================================
   RESPONSIVE CHARTS
================================= */

window.addEventListener("resize", () => {

  if (
    document.getElementById("mir").classList.contains("active")
  ) {

    drawSpectrum();

  }

  if (
    document.getElementById("dashboard").classList.contains("active")
  ) {

    drawSoilChart();

  }

});


/* =================================
   INITIAL SETUP
================================= */

document.addEventListener("DOMContentLoaded", () => {

  drawSpectrum();

  drawSoilChart();

});
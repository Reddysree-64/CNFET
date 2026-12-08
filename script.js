
// =====================================
// CNFET PRESENTATION NAVIGATION
// =====================================

const slides = document.querySelectorAll(".slide");
let current = 0;

const total = slides.length;

document.getElementById("totalSlides").textContent =
  String(total).padStart(2, "0");

function showSlide(index) {
  if (index < 0 || index >= total) return;

  slides.forEach(slide => slide.classList.remove("active"));

  current = index;
  slides[current].classList.add("active");

  document.getElementById("currentSlide").textContent =
    String(current + 1).padStart(2, "0");

  document.getElementById("progress").style.width =
    ((current + 1) / total * 100) + "%";

  document.getElementById("prevBtn").disabled = current === 0;
  document.getElementById("nextBtn").disabled = current === total - 1;

  if (current === 7) {
    setTimeout(createCharts, 100);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextSlide() {
  if (current < total - 1) showSlide(current + 1);
}

function prevSlide() {
  if (current > 0) showSlide(current - 1);
}

function restartPresentation() {
  showSlide(0);
}

// Keyboard navigation
document.addEventListener("keydown", event => {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();

  if (event.key.toLowerCase() === "f") {
    toggleFullscreen();
  }
});

// Fullscreen
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}


// =====================================
// CNFET GATE SIMULATION
// =====================================

const gateSlider = document.getElementById("gateSlider");

const gateVoltage = document.getElementById("gateVoltage");
const stateBadge = document.getElementById("stateBadge");
const circuitDemo = document.getElementById("circuitDemo");
const simulationText = document.getElementById("simulationText");
const gateIndicator = document.getElementById("gateIndicator");

// Example threshold voltage for this demonstration
// This is a simulated illustrative value.
const demoThreshold = 0.8;

function updateGate() {
  const voltage = Number(gateSlider.value);

  gateVoltage.textContent = voltage.toFixed(1) + " V";
  gateIndicator.textContent = "GATE: " + voltage.toFixed(1) + " V";

  if (voltage >= demoThreshold) {
    circuitDemo.classList.add("is-on");

    stateBadge.textContent = "ON STATE";
    stateBadge.className = "state-badge on";

    simulationText.textContent =
      "Gate voltage exceeds the illustrative threshold. The channel is conducting and drain current flows.";

    simulationText.style.background = "#E2F8F0";
  } else {
    circuitDemo.classList.remove("is-on");

    stateBadge.textContent = "OFF STATE";
    stateBadge.className = "state-badge off";

    simulationText.textContent =
      "Insufficient gate voltage. The channel is OFF and drain current is very small.";

    simulationText.style.background = "#FFF5F5";
  }
}

gateSlider.addEventListener("input", updateGate);

function toggleGate() {
  gateSlider.value =
    Number(gateSlider.value) >= demoThreshold ? 0 : 1.2;

  updateGate();
}

updateGate();


// =====================================
// I-V CHARACTERISTICS GRAPHS
// =====================================

let outputChartInstance = null;
let transferChartInstance = null;

function createCharts() {
  if (typeof Chart === "undefined") {
    console.warn("Chart.js is unavailable. Check your internet connection.");
    return;
  }

  const outputCanvas = document.getElementById("outputChart");
  const transferCanvas = document.getElementById("transferChart");

  if (!outputCanvas || !transferCanvas) return;

  if (outputChartInstance) outputChartInstance.destroy();
  if (transferChartInstance) transferChartInstance.destroy();

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 1200,
      easing: "easeOutQuart"
    },
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          color: "#102A43",
          usePointStyle: true,
          boxWidth: 8
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          color: "#102A43",
          font: { weight: "bold" }
        },
        grid: { color: "#EAF0F4" },
        ticks: { color: "#627D98" }
      },
      y: {
        beginAtZero: true,
        title: {
          display: true,
          color: "#102A43",
          font: { weight: "bold" }
        },
        grid: { color: "#EAF0F4" },
        ticks: { color: "#627D98" }
      }
    }
  };

  // OUTPUT CHARACTERISTICS
  outputChartInstance = new Chart(outputCanvas, {
    type: "line",
    data: {
      labels: ["0", "0.2", "0.4", "0.6", "0.8", "1.0", "1.2", "1.4", "1.6"],
      datasets: [
        {
          label: "VGS = 1.0 V",
          data: [0, 0.3, 0.6, 0.85, 1.0, 1.05, 1.07, 1.08, 1.08],
          borderColor: "#00B8D9",
          backgroundColor: "rgba(0,184,217,.08)",
          tension: .35
        },
        {
          label: "VGS = 1.5 V",
          data: [0, 0.5, 1.0, 1.4, 1.7, 1.85, 1.9, 1.92, 1.92],
          borderColor: "#00A896",
          backgroundColor: "rgba(0,168,150,.08)",
          tension: .35
        },
        {
          label: "VGS = 2.0 V",
          data: [0, 0.8, 1.5, 2.1, 2.6, 2.85, 2.95, 3.0, 3.0],
          borderColor: "#5476A8",
          tension: .35
        }
      ]
    },
    options: {
      ...commonOptions,
      scales: {
        ...commonOptions.scales,
        x: {
          ...commonOptions.scales.x,
          title: { display: true, text: "VDS (V)" }
        },
        y: {
          ...commonOptions.scales.y,
          title: { display: true, text: "IDS (Arbitrary units)" }
        }
      }
    }
  });

  // TRANSFER CHARACTERISTICS
  transferChartInstance = new Chart(transferCanvas, {
    type: "line",
    data: {
      labels: ["0", "0.2", "0.4", "0.6", "0.8", "1.0", "1.2", "1.4", "1.6", "1.8", "2.0"],
      datasets: [
        {
          label: "Drain current",
          data: [0.01, 0.02, 0.03, 0.05, 0.12, 0.35, 0.8, 1.5, 2.4, 3.4, 4.5],
          borderColor: "#00A896",
          backgroundColor: "rgba(0,168,150,.12)",
          fill: true,
          tension: .35
        }
      ]
    },
    options: {
      ...commonOptions,
      scales: {
        ...commonOptions.scales,
        x: {
          ...commonOptions.scales.x,
          title: { display: true, text: "VGS (V)" }
        },
        y: {
          ...commonOptions.scales.y,
          title: { display: true, text: "IDS (Arbitrary units)" }
        }
      }
    }
  });
}


// =====================================
// INTERACTIVE QUIZ
// =====================================

const questions = [
  {
    question: "What is used as the conducting channel in a CNFET?",
    options: [
      "Copper wire",
      "Carbon nanotube",
      "Aluminium sheet",
      "Germanium crystal"
    ],
    answer: 1,
    explanation: "Correct! A semiconducting carbon nanotube forms the channel."
  },
  {
    question: "How many main terminals does a CNFET have?",
    options: ["Two", "Three", "Four", "Five"],
    answer: 1,
    explanation: "Correct! The three terminals are Source, Drain and Gate."
  },
  {
    question: "What does the Gate control?",
    options: [
      "Substrate thickness",
      "Channel current",
      "Chip colour",
      "Temperature only"
    ],
    answer: 1,
    explanation: "Correct! Gate voltage controls charge transport through the channel."
  },
  {
    question: "What does chirality determine in a carbon nanotube?",
    options: [
      "Its colour",
      "Its length only",
      "Its electrical properties",
      "Its weight"
    ],
    answer: 2,
    explanation: "Correct! Chirality influences whether a CNT is metallic or semiconducting."
  },
  {
    question: "What is one important challenge in commercial CNFET manufacturing?",
    options: [
      "Finding electricity",
      "Separating metallic and semiconducting CNTs",
      "Producing water",
      "Making glass"
    ],
    answer: 1,
    explanation: "Correct! Reliable sorting of semiconducting CNTs is a major challenge."
  }
];

let questionIndex = 0;
let quizScore = 0;
let answered = false;

function loadQuestion() {
  const question = questions[questionIndex];

  document.getElementById("quizCount").textContent =
    `QUESTION ${String(questionIndex + 1).padStart(2, "0")} / ${questions.length}`;

  document.getElementById("quizQuestion").textContent =
    question.question;

  document.getElementById("quizFeedback").textContent = "";
  document.getElementById("quizNext").disabled = true;

  const optionsContainer = document.getElementById("quizOptions");
  optionsContainer.innerHTML = "";

  answered = false;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "quiz-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    optionsContainer.appendChild(button);
  });

  document.getElementById("quizNext").textContent =
    questionIndex === questions.length - 1
      ? "See My Result →"
      : "Next Question →";
}

function selectAnswer(selectedIndex) {
  if (answered) return;

  answered = true;

  const question = questions[questionIndex];
  const buttons = document.querySelectorAll(".quiz-option");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === question.answer) {
      button.classList.add("correct");
    }

    if (index === selectedIndex && selectedIndex !== question.answer) {
      button.classList.add("wrong");
    }
  });

  if (selectedIndex === question.answer) {
    quizScore++;
    document.getElementById("quizFeedback").textContent =
      "✓ " + question.explanation;
    document.getElementById("quizFeedback").style.color = "#008775";
  } else {
    document.getElementById("quizFeedback").textContent =
      "✕ " + question.explanation;
    document.getElementById("quizFeedback").style.color = "#C34C4C";
  }

  document.getElementById("quizNext").disabled = false;
}

function nextQuestion() {
  if (!answered) return;

  if (questionIndex < questions.length - 1) {
    questionIndex++;
    loadQuestion();
  } else {
    showQuizResult();
  }
}

function showQuizResult() {
  const percentage = Math.round(
    (quizScore / questions.length) * 100
  );

  document.getElementById("quizCount").textContent =
    "YOUR FINAL RESULT";

  document.getElementById("quizQuestion").textContent =
    `You scored ${quizScore} out of ${questions.length}!`;

  document.getElementById("quizOptions").innerHTML = `
    <div class="callout">
      <h2>${percentage}%</h2>
      <p>${
        percentage === 100
          ? "Excellent! You mastered the CNFET basics."
          : percentage >= 60
          ? "Great work! Revise the remaining concepts."
          : "Good attempt! Review the presentation and try again."
      }</p>
    </div>
  `;

  document.getElementById("quizFeedback").textContent =
    "Keep learning. The future is nanoscale!";

  const nextButton = document.getElementById("quizNext");
  nextButton.disabled = false;
  nextButton.textContent = "Try Again";

  nextButton.onclick = () => {
    questionIndex = 0;
    quizScore = 0;
    nextButton.onclick = nextQuestion;
    loadQuestion();
  };
}

loadQuestion();
showSlide(0);

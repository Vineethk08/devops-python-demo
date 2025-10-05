/* Pull fresh metrics every 2s and update charts */
const maxPoints = 30;
const labels = [];
const cpuData = [];
const reqData = [];
const errData = [];

const cpuCtx = document.getElementById("cpuChart").getContext("2d");
const reqCtx = document.getElementById("reqChart").getContext("2d");

const cpuChart = new Chart(cpuCtx, {
  type: "line",
  data: {
    labels,
    datasets: [
      {
        label: "CPU %",
        data: cpuData
      }
    ]
  },
  options: {
    responsive: true,
    animation: false,
    scales: {
      y: { beginAtZero: true, suggestedMax: 100 }
    }
  }
});

const reqChart = new Chart(reqCtx, {
  type: "bar",
  data: {
    labels,
    datasets: [
      { label: "Requests/min", data: reqData },
      { label: "Errors/min", data: errData }
    ]
  },
  options: {
    responsive: true,
    animation: false,
    scales: {
      y: { beginAtZero: true }
    }
  }
});

async function pullMetrics() {
  try {
    const res = await fetch("/api/metrics");
    const m = await res.json();
    const ts = new Date(m.timestamp).toLocaleTimeString();

    labels.push(ts);
    cpuData.push(m.cpu);
    reqData.push(m.requests);
    errData.push(m.errors);

    if (labels.length > maxPoints) {
      labels.shift(); cpuData.shift(); reqData.shift(); errData.shift();
    }

    cpuChart.update();
    reqChart.update();
  } catch (e) {
    console.error("metrics fetch failed", e);
  }
}

setInterval(pullMetrics, 2000);
pullMetrics();

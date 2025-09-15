// --------------------------
// Wave Chart for Stats
// --------------------------
const ctx = document.getElementById('waveChart').getContext('2d');
const logs = JSON.parse(localStorage.getItem('scanLogs')) || [];

// Prepare data
let fakeLogs = logs.map((_, i) => Math.sin(i/2) + Math.random() * 0.5); // Fake wave
let genuineLogs = logs.map((_, i) => Math.cos(i/2) + Math.random() * 0.5); // Genuine wave

// Limit data to 50 points for display
fakeLogs = fakeLogs.slice(-50);
genuineLogs = genuineLogs.slice(-50);
const labels = Array.from({length: fakeLogs.length}, (_, i) => i+1);

const waveChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: labels,
    datasets: [
      {
        label: 'Genuine',
        data: genuineLogs,
        borderColor: 'lime',
        backgroundColor: 'rgba(0,255,0,0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Fake',
        data: fakeLogs,
        borderColor: 'red',
        backgroundColor: 'rgba(255,0,0,0.1)',
        tension: 0.4,
        fill: true,
      }
    ]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false, // This makes the canvas fit container height
    scales: {
      y: {
        min: -2,
        max: 2
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      title: {
        display: true,
        text: 'Wave Analytics: Genuine (Green) vs Fake (Red)',
        color: '#fff',
        font: {size: 16}
      }
    }
  }
});

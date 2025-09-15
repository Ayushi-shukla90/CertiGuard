const logs = JSON.parse(localStorage.getItem("scanLogs")) || [];
const anomalyTable = document.getElementById("anomalyTable");
anomalyTable.innerHTML = "";

const anomalies = logs.filter(l => {
  // Example anomaly: Fake certificate or unusual dbStatus
  return l.status === "Fake" || (l.dbStatus && l.dbStatus !== "Found");
});

if(anomalies.length === 0){
  anomalyTable.innerHTML = `<tr><td colspan="5">No anomalies detected yet.</td></tr>`;
} else {
  anomalies.forEach(a => {
    const tr = document.createElement("tr");
    const score = Math.floor(Math.random() * 100); // Simulated AI anomaly score
    tr.innerHTML = `
      <td>${a.file}</td>
      <td style="color:${a.status==='Fake'?'#f44336':'#4cafef'}">${a.status}</td>
      <td>${a.user}</td>
      <td>${a.time}</td>
      <td>${score}%</td>
    `;
    anomalyTable.appendChild(tr);
  });
}

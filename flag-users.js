// Simulate suspicious user detection
const logs = JSON.parse(localStorage.getItem("scanLogs")) || [];
const userFlagTable = document.getElementById("userFlagTable");
userFlagTable.innerHTML = "";

// Aggregate scans per user
const userMap = {};
logs.forEach(l => {
  if(!userMap[l.user]) userMap[l.user] = [];
  if(l.status === "Fake") userMap[l.user].push(l.file);
});

const flaggedUsers = Object.keys(userMap).filter(u => userMap[u].length > 0);

if(flaggedUsers.length === 0){
  userFlagTable.innerHTML = `<tr><td colspan="3">No suspicious users detected yet.</td></tr>`;
} else {
  flaggedUsers.forEach(u => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${u}</td>
      <td>${userMap[u].join(", ")}</td>
      <td><button class="btn-danger" onclick="flagUser('${u}')">⚠ Flag</button></td>
    `;
    userFlagTable.appendChild(tr);
  });
}

function flagUser(username){
  alert(`User "${username}" has been flagged for admin review!`);
}


// Display deployment time
document.getElementById("deploy-time").innerText = new Date().toString();

// Display page load time
document.getElementById("page-time").innerText = new Date().toLocaleTimeString();

// Update timestamp continuously
function updateTimestamp() {
  const now = new Date();
  document.getElementById("timestamp").innerText = 
    now.toLocaleString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
}

// Initial update and set interval
updateTimestamp();
setInterval(updateTimestamp, 1000);

// Pipeline status simulation
document.getElementById("pipeline-info").innerHTML = 
  '<span style="color: green; font-weight: bold;">✓ Pipeline PASSED</span><br>' +
  '<em>All stages completed successfully</em>';
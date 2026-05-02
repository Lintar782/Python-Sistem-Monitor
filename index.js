// 1. Inisialisasi Grafik (Global)
const ctx = document.getElementById('myChart').getContext('2d');
const myChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [{
            label: 'CPU Usage (%)',
            data: [],
            borderColor: '#00ff00',
            backgroundColor: 'rgba(0, 255, 0, 0.1)',
            fill: true,
            tension: 0.4
        }]
    },
    options: {
        scales: { y: { beginAtZero: true, max: 100 } }
    }
});

// 2. Fungsi Update Grafik
function updateChart(data) {
    // Ambil 20 data terakhir saja untuk grafik agar tidak terlalu penuh
    const viewData = data.slice(-20); 
    myChart.data.labels = viewData.map(item => item.time);
    myChart.data.datasets[0].data = viewData.map(item => parseFloat(item.cpu_usage));
    myChart.update();
}

// 3. Fungsi Utama Update Dashboard
async function updateDashboard() {
    try {
        const response = await fetch("system_report.json");
        const data = await response.json();

        const terbaru = data[data.length - 1];

        // Update Kartu
        document.getElementById("current-cpu").innerText = terbaru.cpu_usage;
        document.getElementById("current-ram").innerText = terbaru.ram_usage;

        // Update Grafik
        updateChart(data);

        // Update Tabel
        const tableBody = document.getElementById("table-body");
        tableBody.innerHTML = ""; 
        data.reverse().slice(0, 10).forEach((item) => {
            tableBody.innerHTML += `<tr>
                <td>${item.time}</td>
                <td>${item.cpu_usage}</td>
                <td>${item.ram_usage}</td>
            </tr>`;
        });
    } catch (err) {
        console.log("Menunggu data awal...");
    }
}

// 4. Fungsi Manual Scan (Menembak ke Flask)
async function manualScan() {
    const btn = document.getElementById('scan-btn');
    const status = document.getElementById('status-text');
    btn.disabled = true;
    status.innerText = "Sedang memindai...";

    try {
        const response = await fetch('http://localhost:8000/scan');
        const newData = await response.json();
        
        // Setelah scan berhasil, langsung panggil updateDashboard 
        // agar tabel dan grafik ikut sinkron
        updateDashboard();
        status.innerText = "Scan Berhasil!";
    } catch (err) {
        status.innerText = "Error: Pastikan Flask (app.py) sudah dijalankan!";
    } finally {
        btn.disabled = false;
    }
}

// Jalankan interval
setInterval(updateDashboard, 5000);
updateDashboard();
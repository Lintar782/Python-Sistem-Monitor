  async function updateDashboard() {
            try {
                // 1. Ambil data dari file JSON (Fetch API)
                const response = await fetch('system_report.json');
                const data = await response.json();

                // 2. Ambil data terbaru (paling akhir di list)
                const terbaru = data[data.length - 1];

                // 3. Update tampilan Card
                document.getElementById('current-cpu').innerText = terbaru.cpu_usage;
                document.getElementById('current-ram').innerText = terbaru.ram_usage;

                // 4. Update Tabel (menampilkan 10 riwayat terbaru)
                const tableBody = document.getElementById('table-body');
                tableBody.innerHTML = ''; // Kosongkan tabel dulu

                data.reverse().slice(0, 10).forEach(item => {
                    let row = `<tr>
                        <td>${item.time}</td>
                        <td>${item.cpu_usage}</td>
                        <td>${item.ram_usage}</td>
                    </tr>`;
                    tableBody.innerHTML += row;
                });

            } catch (err) {
                console.error("Gagal mengambil data:", err);
            }
        }

        // Jalankan update setiap 5 detik
        setInterval(updateDashboard, 5000);
        updateDashboard(); // Jalankan sekali saat start
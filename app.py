from flask import Flask, jsonify
from flask_cors import CORS
import psutil
from datetime import datetime

app = Flask(__name__)
CORS(app) # Supaya JS di browser boleh akses API ini

@app.route('/scan', methods=['GET'])
def scan():
    # Logika yang sudah kamu buat sebelumnya
    report = {
        "time": datetime.now().strftime("%H:%M:%S"),
        "cpu_usage": f"{psutil.cpu_percent(interval=1)}%",
        "ram_usage": f"{psutil.virtual_memory().percent}%"
    }
    
    # (Opsional) Tetap simpan ke JSON sebagai database
    return jsonify(report)

if __name__ == '__main__':
    app.run(port=5000)
import psutil
import json
from datetime import datetime
import time

def monitor_system():

    cpu_usage = psutil.cpu_percent(interval=1)

    ram_usage = psutil.virtual_memory().percent

    time_now = datetime.now().strftime("%H:%M:%S")

    report = {
        "time": time_now,
        "cpu_usage": f"{cpu_usage}%",
        "ram_usage": f"{ram_usage}%"
    }

    return report

data = monitor_system()
print(f'System Monitor Report: {data}')

def save_report(report):
    try:
        with open('system_report.json', 'r') as f:
            historys = json.load(f)
    except:
        historys = []

    historys.append(report)

    if len(historys) > 50:
        historys = historys[-50:]
        
    with open('system_report.json', 'w') as f:
        json.dump(historys, f, indent=4)


print('Saving report to system_report.json.......')
new_report = monitor_system()
save_report(new_report)
time.sleep(2)
print('Done!')

    
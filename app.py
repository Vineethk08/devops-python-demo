from flask import Flask, jsonify, render_template
import random
import time

app = Flask(__name__)

@app.route("/")
def index():
    # Simple dashboard UI (Chart.js) is in templates/index.html
    return render_template("index.html")

@app.route("/health")
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/api/metrics")
def api_metrics():
    # Generate toy metrics so the dashboard has something to plot
    now_ms = int(time.time() * 1000)
    cpu = round(random.uniform(5.0, 95.0), 2)          # pretend CPU%
    mem = round(random.uniform(20.0, 90.0), 2)         # pretend Memory%
    req = random.randint(50, 500)                      # pretend requests/min
    err = random.randint(0, 10)                        # pretend errors/min
    return jsonify({
        "timestamp": now_ms,
        "cpu": cpu,
        "memory": mem,
        "requests": req,
        "errors": err
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)

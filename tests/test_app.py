from app import app

def test_health():
    client = app.test_client()
    resp = client.get("/health")
    assert resp.status_code == 200
    assert resp.json.get("status") == "ok"

def test_index():
    client = app.test_client()
    resp = client.get("/")
    assert resp.status_code == 200

def test_metrics():
    client = app.test_client()
    resp = client.get("/api/metrics")
    assert resp.status_code == 200
    body = resp.get_json()
    for k in ["timestamp", "cpu", "memory", "requests", "errors"]:
        assert k in body

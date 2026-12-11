"""Offline checks: no cloud credentials, provider calls or real audio."""
import pytest
from fastapi.testclient import TestClient
from starlette.websockets import WebSocketDisconnect
from live_voice_test_app import app

client = TestClient(app)

def test_lab_isolated_assets():
    assert client.get("/health").json() == {"status": "ok"}
    response = client.get("/")
    assert response.status_code == 200
    assert "Authorised adult testers only" in response.text
    assert response.headers["cache-control"] == "no-store"
    assert client.get("/classroom/live_pcm.js").status_code == 200
    assert client.get("/classroom/app.js").status_code == 404
    assert client.get("/docs").status_code == 404

def test_disabled_voice_rejects_connection(monkeypatch):
    monkeypatch.setenv("ROBO_LIVE_TEST_ENABLED", "false")
    with pytest.raises(WebSocketDisconnect) as error:
        with client.websocket_connect("/api/live-voice-test"):
            pass
    assert error.value.code == 1008

def test_wrong_origin_and_wrong_key_rejected(monkeypatch):
    for name, value in {"ROBO_LIVE_TEST_ENABLED":"true",
                        "ROBO_LIVE_TEST_SECRET":"x"*32,
                        "ROBO_LIVE_TEST_ORIGIN":"https://lab.example",
                        "ROBO_LIVE_MODEL":"synthetic-model",
                        "GOOGLE_CLOUD_PROJECT":"synthetic-project"}.items():
        monkeypatch.setenv(name, value)
    with pytest.raises(WebSocketDisconnect) as error:
        with client.websocket_connect("/api/live-voice-test", headers={"origin":"https://wrong.example"}):
            pass
    assert error.value.code == 1008
    with client.websocket_connect("/api/live-voice-test", headers={"origin":"https://lab.example"}) as ws:
        ws.send_text("wrong-key")
        with pytest.raises(WebSocketDisconnect) as error:
            ws.receive_json()
        assert error.value.code == 1008

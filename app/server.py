from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess, os, uuid

app = Flask(__name__)
CORS(app)

BOXES_EXE = r"C:\Users\31159\AppData\Local\Python\pythoncore-3.14-64\Scripts\boxes.exe"

GENERATORS = {
    "abox": "ABox",
    "universalbox": "UniversalBox",
    "paperbox": "PaperBox",
    "closedbox": "ClosedBox",
    "slidinglidbox": "SlidingLidBox",
    "roundedbox": "RoundedBox",
    "hingebox": "HingeBox",
    "displaycase": "DisplayCase",
    "electronicbox": "ElectronicsBox",
    "crate": "Crate",
    "dicebox": "DiceBox",
    "openbox": "OpenBox",
    "magazinefile": "MagazineFile"
}

@app.route("/api/generate", methods=["POST"])
def generate():
    data = request.json
    gen_id = data.get("generator", "abox")
    x = data.get("x", 80)
    y = data.get("y", 120)
    h = data.get("h", 40)

    gen_name = GENERATORS.get(gen_id, "ABox")
    filename = "output_" + uuid.uuid4().hex[:8] + ".svg"
    filepath = os.path.join(os.path.dirname(os.path.abspath(__file__)), filename)

    cmd = [BOXES_EXE, gen_name, f"--x={x}", f"--y={y}", f"--h={h}", f"--output={filepath}"]

    try:
        subprocess.run(cmd, capture_output=True, text=True, timeout=10)
        if os.path.exists(filepath):
            with open(filepath, "r", encoding="utf-8") as f:
                svg = f.read()
            os.remove(filepath)
            return jsonify({"svg": svg, "success": True})
        else:
            return jsonify({"error": "generate failed", "success": False})
    except Exception as e:
        return jsonify({"error": str(e), "success": False})

@app.route("/api/generators", methods=["GET"])
def list_gen():
    return jsonify(GENERATORS)

if __name__ == "__main__":
    app.run(port=5000, debug=True)


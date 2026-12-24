import os
import json
import math

try:
    import numpy as np
    from PIL import Image
    import tensorflow as tf
    AI_AVAILABLE = True
except ImportError:
    np = None
    Image = None
    tf = None
    AI_AVAILABLE = False

MODEL_PATH = os.path.join(os.path.dirname(__file__), "civiclink_mobilenetv2.keras")
CLASS_NAMES = ["blocked_drain", "damaged_streetlight", "garbage", "road_damage"]

model = None
embedding_model = None

if AI_AVAILABLE and os.path.exists(MODEL_PATH):
    try:
        model = tf.keras.models.load_model(MODEL_PATH)
        embedding_model = tf.keras.Model(
            inputs=model.input,
            outputs=model.layers[-3].output
        )
        print("✅ CivicLink MobileNetV2 AI Model & Embedding Extractor loaded!")
    except Exception as e:
        print(f"⚠️ Warning: Could not load AI model: {e}")
        model = None
        embedding_model = None
else:
    if not AI_AVAILABLE:
        print("ℹ️ AI dependencies not installed. Running in lightweight text-assisted mode.")
    else:
        print("⚠️ Warning: civiclink_mobilenetv2.keras not found in backend/ folder.")


def _keyword_fallback(text: str):
    t = (text or "").lower()
    if any(w in t for w in ["garbage", "trash", "waste", "rubbish", "dump", "කුණු", "කසළ", "குப்பை"]):
        return "garbage", 84.5
    if any(w in t for w in ["drain", "flood", "water", "sewer", "gutter", "කාණු", "වතුර", "ජල", "வடிகால்", "தண்ணீர்"]):
        return "blocked_drain", 82.0
    if any(w in t for w in ["light", "lamp", "bulb", "pole", "dark", "street light", "විදුලි", "ලයිට්", "විදුලිබල", "விளக்கு", "மின்"]):
        return "damaged_streetlight", 86.0
    if any(w in t for w in ["pothole", "road", "tar", "crack", "street", "වළ", "මාර්ග", "පාර", "சாலை", "பள்ளம்"]):
        return "road_damage", 85.0
    return "road_damage", 72.0


def analyze_complaint_image(image_path: str, title: str = "", description: str = ""):
    """
    Image එක classify කර category, confidence සහ visual embedding vector එක ලබා දෙයි.
    TensorFlow නැති environment (Vercel) වලදී title/description අනුව classify කරයි.
    """
    if not AI_AVAILABLE or model is None or embedding_model is None:
        cat, conf = _keyword_fallback(f"{title} {description}")
        return {
            "category": cat,
            "confidence": conf,
            "embedding_json": None
        }

    img = Image.open(image_path).convert("RGB").resize((224, 224))
    img_array = tf.keras.utils.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)

    predictions = model.predict(img_array, verbose=0)[0]
    best_idx = int(np.argmax(predictions))
    confidence = round(float(predictions[best_idx]) * 100, 2)

    embedding_vec = embedding_model.predict(img_array, verbose=0)[0]
    embedding_json = json.dumps(embedding_vec.tolist())

    return {
        "category": CLASS_NAMES[best_idx],
        "confidence": confidence,
        "embedding_json": embedding_json
    }


def calculate_gps_distance_meters(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    R = 6371000
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)

    a = math.sin(d_phi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c


def calculate_cosine_similarity(emb1_json: str, emb2_json: str) -> float:
    if not emb1_json or not emb2_json:
        return 0.0

    v1 = json.loads(emb1_json)
    v2 = json.loads(emb2_json)

    if len(v1) != len(v2) or len(v1) == 0:
        return 0.0

    dot_product = sum(a * b for a, b in zip(v1, v2))
    norm1 = math.sqrt(sum(a * a for a in v1))
    norm2 = math.sqrt(sum(b * b for b in v2))
    norm = norm1 * norm2

    if norm == 0:
        return 0.0
    return float(dot_product / norm)
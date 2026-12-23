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
        # GlobalAveragePooling2D layer එකෙන් 1280-D visual feature embedding එක ගැනීම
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
        print("ℹ️ AI dependencies (tensorflow/numpy/PIL) not installed. Running in lightweight mode.")
    else:
        print("⚠️ Warning: civiclink_mobilenetv2.keras not found in backend/ folder.")


def analyze_complaint_image(image_path: str):
    """
    Image එක classify කර category, confidence සහ visual embedding vector එක ලබා දෙයි.
    """
    if not AI_AVAILABLE or model is None or embedding_model is None:
        return {
            "category": "road_damage",
            "confidence": 0.0,
            "embedding_json": None
        }

    img = Image.open(image_path).convert("RGB").resize((224, 224))
    img_array = tf.keras.utils.img_to_array(img)
    img_array = np.expand_dims(img_array, axis=0)

    # 1. Category & Confidence Prediction
    predictions = model.predict(img_array, verbose=0)[0]
    best_idx = int(np.argmax(predictions))
    confidence = round(float(predictions[best_idx]) * 100, 2)

    # 2. Extract Visual Embedding Vector for Duplicate Detection
    embedding_vec = embedding_model.predict(img_array, verbose=0)[0]
    embedding_json = json.dumps(embedding_vec.tolist())

    return {
        "category": CLASS_NAMES[best_idx],
        "confidence": confidence,
        "embedding_json": embedding_json
    }


def calculate_gps_distance_meters(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """
    Haversine formula එකෙන් GPS locations 2ක් අතර දුර මීටර් (meters) වලින් ගණනය කරයි.
    """
    R = 6371000
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)

    a = math.sin(d_phi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c


def calculate_cosine_similarity(emb1_json: str, emb2_json: str) -> float:
    """
    Visual embeddings දෙකක් අතර Cosine Similarity (0.0 - 1.0) ගණනය කරයි.
    """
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
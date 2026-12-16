# CivicLink 2.0 – AI-Powered Urban Infrastructure Reporting System for Sri Lanka

**Course:** TICT3153 – Software Engineering (ICT Expo 5.0)  
**Developer:** E.M.K.G.T.D. Ekanayake  
**Institution:** University of Vavuniya  

## Overview
CivicLink 2.0 is a trilingual (Sinhala, Tamil, English) web platform designed to connect Sri Lankan citizens directly with local municipal authorities and field officers. Citizens can submit urban infrastructure complaints with photos and GPS coordinates, while a custom-trained **MobileNetV2** deep learning model automatically classifies the issue, extracts visual embeddings to detect duplicate reports, and routes the ticket to the relevant Sri Lankan authority (RDA, Municipal Solid Waste, Drainage & Water Works, CEB).

## Key Features
* **AI Issue Classification (MobileNetV2):** Automatically classifies uploaded photos into four categories: *Road Damage*, *Garbage*, *Blocked Drain*, and *Damaged Streetlight* with confidence scoring.
* **AI + GPS Duplicate Detection:** Combines **Haversine GPS distance** ($\le 50\text{m}$) with **1280-D MobileNetV2 feature embedding Cosine Similarity** ($\ge 0.80$) to flag duplicate reports automatically.
* **Interactive Sri Lanka GPS Mapping:** Built with **Leaflet.js** and Google Streets/Satellite layers for precise location pinning.
* **Three-Role Workflow (Citizen, Field Officer, Municipal Admin):** Citizens submit/track reports; Admins filter, assign field officers, and monitor KPIs; Officers/Admins resolve issues with mandatory photographic proof.
* **Trilingual Localization:** Instant UI switching across **සිංහල (Sinhala)**, **தமிழ் (Tamil)**, and **English**.

## Technology Stack
* **Frontend:** HTML5, Tailwind CSS, JavaScript (ES6+), Leaflet.js
* **Backend:** Python, FastAPI, Uvicorn, SQLAlchemy ORM, PyJWT, Bcrypt
* **Database:** MySQL / MariaDB (`civiclink_db`)
* **AI / Machine Learning:** TensorFlow / Keras (`civiclink_mobilenetv2.keras`), NumPy, Pillow, `icrawler` (dataset collection)

## Project Structure
```text
CivicLink/
├── backend/
│   ├── main.py
│   ├── auth.py
│   ├── complaints.py
│   ├── database.py
│   ├── models.py
│   ├── schemas.py
│   ├── rules.py
│   ├── ai_service.py
│   ├── civiclink_mobilenetv2.keras
│   └── download_images.py
├── frontend/
│   ├── index.html
│   ├── citizen.html
│   ├── admin.html
│   └── app.js
├── uploads/
├── .gitignore
├── requirements.txt
└── README.md

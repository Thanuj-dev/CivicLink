import os
from icrawler.builtin import BingImageCrawler

# D: drive එකේ dataset folder එක හදනවා
BASE_DIR = "D:/CivicLink_Dataset"

categories = {
    "road_damage": [
        "pothole on asphalt road",
        "damaged cracked road street"
    ],
    "garbage": [
        "garbage pile on street",
        "roadside trash dump waste"
    ],
    "blocked_drain": [
        "clogged street drain water",
        "blocked roadside drainage garbage"
    ],
    "damaged_streetlight": [
        "broken street light pole",
        "damaged street lamp post"
    ]
}

for category, queries in categories.items():
    save_folder = os.path.join(BASE_DIR, category)
    os.makedirs(save_folder, exist_ok=True)
    print(f"\n--- Downloading images for: {category} ---")
    
    for query in queries:
        crawler = BingImageCrawler(storage={"root_dir": save_folder})
        # එක search query එකකින් photos 80 බැගින් (මුළු 160ක් පමණ) download වේ
        crawler.crawl(keyword=query, max_num=80, file_idx_offset="auto")

print("\nAll downloads complete! Check D:/CivicLink_Dataset")
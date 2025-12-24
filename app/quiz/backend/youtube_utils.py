import os
import requests
from dotenv import load_dotenv

load_dotenv()
YOUTUBE_API_KEY = os.getenv("YOUTUBE_API")

def search_youtube(query, max_results=3):
    """
    Search YouTube for relevant videos using YouTube Data API v3.
    Returns a list of {title, url, thumbnail}.
    """
    if not YOUTUBE_API_KEY:
        print("⚠️ Missing YOUTUBE_API_KEY in environment variables.")
        return []

    url = "https://www.googleapis.com/youtube/v3/search"
    params = {
        "part": "snippet",
        "q": query,
        "type": "video",
        "maxResults": max_results,
        "key": YOUTUBE_API_KEY,
        "relevanceLanguage": "en",
        "safeSearch": "moderate"
    }

    try:
        r = requests.get(url, params=params)
        r.raise_for_status()
        data = r.json()
        items = data.get("items", [])
        results = []

        for item in items:
            vid = item["id"]["videoId"]
            snippet = item["snippet"]
            title = snippet.get("title", "Untitled Video")
            thumbnail = snippet.get("thumbnails", {}).get("medium", {}).get("url", "")

            results.append({
                "title": title,
                "url": f"https://www.youtube.com/watch?v={vid}",
                "thumbnail": thumbnail
            })

        return results

    except Exception as e:
        print("❌ YouTube API Error:", e)
        return []

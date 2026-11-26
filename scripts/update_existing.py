"""
既存データに image_url / review_average / review_count を追加するスクリプト
楽天ブックスAPIでタイトル検索して情報を取得し、Supabaseを更新する
"""

import os
import time
import requests
from supabase import create_client

RAKUTEN_APP_ID = "70e62509-14b8-4750-8f95-7cf7d8d9cd71"
RAKUTEN_ACCESS_KEY = os.environ.get("RAKUTEN_ACCESS_KEY", "pk_PCPHFwAjt3es7Q6gZfHurJeQYdGn4P72cfjRhIkNaYl")
SUPABASE_URL = os.environ.get("SUPABASE_URL", "https://zcutecgacodfjkgjkjpd.supabase.co")
SUPABASE_KEY = os.environ.get("SUPABASE_KEY", "")


HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    "Referer": "https://novel-rag.vercel.app/",
    "Origin": "https://novel-rag.vercel.app",
}


def search_rakuten(title: str) -> dict | None:
    url = "https://openapi.rakuten.co.jp/services/api/BooksBook/Search/20170404"
    params = {
        "applicationId": RAKUTEN_APP_ID,
        "accessKey": RAKUTEN_ACCESS_KEY,
        "title": title,
        "hits": 1,
        "formatVersion": 2,
    }
    for attempt in range(3):
        try:
            res = requests.get(url, params=params, headers=HEADERS, timeout=10)
            if res.status_code == 429:
                wait = 5 * (attempt + 1)
                print(f"    レート制限: {wait}秒待機...")
                time.sleep(wait)
                continue
            if res.status_code != 200:
                return None
            items = res.json().get("Items", [])
            return items[0] if items else None
        except Exception:
            return None
    return None


def main():
    supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

    total_updated = 0
    batch = 0

    while True:
        response = supabase.table("novels").select("id, title").is_("image_url", "null").limit(1000).execute()
        novels = response.data
        if not novels:
            break

        batch += 1
        print(f"\nバッチ {batch}: {len(novels)}件処理開始")

        updated = 0
        for i, novel in enumerate(novels):
            item = search_rakuten(novel["title"])
            if item:
                image_url = item.get("largeImageUrl", "") or item.get("mediumImageUrl", "")
                review_average = float(item.get("reviewAverage", 0) or 0)
                review_count = int(item.get("reviewCount", 0) or 0)
                data = {"image_url": image_url, "review_average": review_average, "review_count": review_count}
                updated += 1
            else:
                data = {"image_url": "", "review_average": 0, "review_count": 0}

            for attempt in range(3):
                try:
                    supabase.table("novels").update(data).eq("id", novel["id"]).execute()
                    break
                except Exception as e:
                    if attempt == 2:
                        print(f"    保存失敗(スキップ): {novel['id']} - {e}")
                    else:
                        time.sleep(3)

            if (i + 1) % 100 == 0:
                print(f"  {i + 1}/{len(novels)}件処理済み (更新: {updated}件)")

            time.sleep(1.2)

        total_updated += updated
        print(f"バッチ {batch} 完了: {updated}件更新")

    print(f"\n全処理完了: 合計{total_updated}件更新")


if __name__ == "__main__":
    main()

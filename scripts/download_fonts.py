import os
import urllib.request

FONTS = {
    "ScheherazadeNew-Regular.ttf": "https://github.com/google/fonts/raw/main/ofl/scheherazadenew/ScheherazadeNew-Regular.ttf",
    "ScheherazadeNew-Bold.ttf": "https://github.com/google/fonts/raw/main/ofl/scheherazadenew/ScheherazadeNew-Bold.ttf",
    "AmiriQuran-Regular.ttf": "https://github.com/google/fonts/raw/main/ofl/amiriquran/AmiriQuran-Regular.ttf",
}

def main():
    out_dir = os.path.join(os.path.dirname(__file__), "..", "fonts")
    os.makedirs(out_dir, exist_ok=True)
    for fname, url in FONTS.items():
        dest = os.path.join(out_dir, fname)
        print(f"Indiriliyor: {fname}...")
        req = urllib.request.Request(url, headers={"User-Agent": "KuranRehberiFontDownloader/1.0"})
        with urllib.request.urlopen(req, timeout=60) as resp:
            data = resp.read()
        with open(dest, "wb") as f:
            f.write(data)
        print(f"Tamam: {fname} ({len(data)/1024:.1f} KB)")

if __name__ == "__main__":
    main()

import asyncio
import json
import os
import edge_tts

VOICE = "tr-TR-AhmetNeural"
RATE = "+0%"
PITCH = "+0Hz"
CONCURRENCY = 10
FORCE_REGEN = True


async def synth_one(sem: asyncio.Semaphore, item: dict, out_dir: str):
    kno = int(item["kronolojiNo"])
    fname = f"h{kno:02d}.mp3"
    dest = os.path.join(out_dir, fname)
    if not FORCE_REGEN and os.path.exists(dest) and os.path.getsize(dest) > 4000:
        return fname

    text = item["narrationText"].strip()
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH)
                await comm.save(dest)
                return fname
            except Exception as e:
                if attempt == 2:
                    raise e
                await asyncio.sleep(1.5)


async def main():
    base_dir = os.path.dirname(__file__)
    json_path = os.path.join(base_dir, "stories_export.json")
    out_dir = os.path.join(base_dir, "..", "audio", "hikaye")
    os.makedirs(out_dir, exist_ok=True)

    with open(json_path, "r", encoding="utf-8") as f:
        stories = json.load(f)

    sem = asyncio.Semaphore(CONCURRENCY)
    tasks = [synth_one(sem, st, out_dir) for st in stories]
    results = await asyncio.gather(*tasks)

    total_bytes = sum(os.path.getsize(os.path.join(out_dir, fn)) for fn in results)
    print(f"Tamamlandi! {len(results)} dogal Turkce ses dosyasi uretildi ({total_bytes/(1024*1024):.2f} MB)")


if __name__ == "__main__":
    asyncio.run(main())

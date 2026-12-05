#!/usr/bin/env python3
"""
Assemble les pistes « Vocabulaire en voiture » : pour chaque langue et chaque thème de courses/drive.js,
un MP3 continu — mot dans la langue → 3 s de silence → traduction française → 1,5 s → mot suivant.
Une piste continue continue de jouer écran verrouillé (iPhone) et se pilote depuis l'écran verrouillé / CarPlay.

Pré-requis : les voix des mots déjà enregistrées (tools/collect_texts.py puis tools/generate_audio.py) et ffmpeg.
Usage :  python3 tools/build_drive.py
Sortie : audio/drive/<langue>/<thème>.mp3 + audio/drive/index.json (durée et début de chaque mot, pour l'affichage).
"""
import json
import re
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO = ROOT / "audio"
OUT = AUDIO / "drive"
LANGS = {"en": "en-US", "pt": "pt-PT", "es": "es-ES", "it": "it-IT"}
PAUSE_AFTER_WORD = 3.0     # le temps de chercher la traduction
PAUSE_AFTER_FR = 1.5       # respiration avant le mot suivant
LEAD = 0.5                 # petit blanc au début de chaque piste
RATE, BITRATE = "24000", "40k"


def audio_key(text: str, lang: str) -> str:
    h = 0x811C9DC5
    for b in f"{lang}|{text.strip()}".encode("utf-8"):
        h ^= b
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def speech_text(text: str) -> str:
    """Même nettoyage que speechText() dans index.html."""
    t = re.sub(r"\s*\([^)]*\)", "", text)
    t = re.sub(r"([A-Za-zÀ-ÿ]+)o/a\b", r"\1o, \1a", t)
    t = re.sub(r"([A-Za-zÀ-ÿ]+)os/as\b", r"\1os, \1as", t)
    t = re.sub(r"([A-Za-zÀ-ÿ]+)i/e\b", r"\1i, \1e", t)
    t = re.sub(r"\s+/\s+", ", ", t)
    return re.sub(r"\s+", " ", t).strip()


def mp3_for(text: str, lang: str) -> Path:
    p = AUDIO / f"{audio_key(speech_text(text), lang)}.mp3"
    if not p.exists():
        raise SystemExit(f"Voix manquante ({lang}) : {text!r} — lancez collect_texts.py puis generate_audio.py")
    return p


def duration(p: Path) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def load_drive():
    js = (ROOT / "courses" / "drive.js").read_text()
    out = subprocess.run(["node", "-e", "global.window={};" + js + ";process.stdout.write(JSON.stringify(window.DRIVE))"],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def silence(path: Path, secs: float):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", f"anullsrc=r={RATE}:cl=mono", "-t", str(secs),
                    "-ar", RATE, "-ac", "1", "-b:a", BITRATE, str(path)], check=True)


def main():
    drive = load_drive()
    idx = drive["langIndex"]
    OUT.mkdir(parents=True, exist_ok=True)
    # Durées de toutes les voix utilisées (en parallèle)
    files = set()
    for t in drive["themes"]:
        for w in t["words"]:
            files.add(mp3_for(w[0], "fr-FR"))
            for lang, i in idx.items():
                files.add(mp3_for(w[i], LANGS[lang]))
    with ThreadPoolExecutor(16) as ex:
        durs = dict(zip(files, ex.map(duration, files)))
    print(f"{len(files)} voix mesurées")

    index = {}
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        s_word, s_fr, s_lead = tmp / "s3.mp3", tmp / "s15.mp3", tmp / "s05.mp3"
        silence(s_word, PAUSE_AFTER_WORD); silence(s_fr, PAUSE_AFTER_FR); silence(s_lead, LEAD)
        d_word, d_fr, d_lead = duration(s_word), duration(s_fr), duration(s_lead)

        def build(lang, theme):
            i = idx[lang]
            parts, marks, t = [s_lead], [], d_lead
            for w in theme["words"]:
                l2, fr = mp3_for(w[i], LANGS[lang]), mp3_for(w[0], "fr-FR")
                marks.append(round(t, 2))
                parts += [l2, s_word, fr, s_fr]
                t += durs[l2] + d_word + durs[fr] + d_fr
            (OUT / lang).mkdir(exist_ok=True)
            lst = tmp / f"{lang}-{theme['id']}.txt"
            lst.write_text("".join(f"file '{p}'\n" for p in parts))
            out = OUT / lang / f"{theme['id']}.mp3"
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                            "-ar", RATE, "-ac", "1", "-b:a", BITRATE, str(out)], check=True)
            return lang, theme["id"], {"dur": round(t, 1), "marks": marks}

        jobs = [(lang, th) for lang in idx for th in drive["themes"]]
        with ThreadPoolExecutor(8) as ex:
            for lang, tid, info in ex.map(lambda a: build(*a), jobs):
                index.setdefault(lang, {})[tid] = info
    (OUT / "index.json").write_text(json.dumps(index))
    total = sum(v["dur"] for l in index.values() for v in l.values())
    print(f"{len(jobs)} pistes, {total / 60:.0f} min au total")


if __name__ == "__main__":
    main()

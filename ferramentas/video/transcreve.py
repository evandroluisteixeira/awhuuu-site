"""Transcreve um episódio com tempo de cada palavra (faster-whisper, modelo small, CPU). Uso: python3 transcreve.py AUDIO.mp3 SAIDA.json [pasta-do-modelo]"""
import sys, json
from faster_whisper import WhisperModel
m = WhisperModel(sys.argv[3] if len(sys.argv)>3 else "small", device="cpu", compute_type="int8", cpu_threads=2)
import subprocess, numpy as np
raw = subprocess.run(["ffmpeg","-v","quiet","-i",sys.argv[1],"-ac","1","-ar","16000","-f","f32le","-"],capture_output=True,check=True).stdout
audio = np.frombuffer(raw, np.float32)
segs, info = m.transcribe(audio, language="pt", word_timestamps=True, vad_filter=False)
out=[]
for s in segs:
    out.append({"ini":round(s.start,2),"fim":round(s.end,2),"texto":s.text.strip(),
                "palavras":[{"ini":round(w.start,2),"fim":round(w.end,2),"p":w.word} for w in (s.words or [])]})
    print(f"{s.start:6.1f}-{s.end:6.1f} {s.text.strip()}", flush=True)
json.dump(out, open(sys.argv[2],"w"), ensure_ascii=False, indent=1)

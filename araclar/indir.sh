#!/usr/bin/env bash
# indir.sh : araclar/indir.py için sarmalayıcı. .venv sanal ortamını kendisi kurar (sistem Python'una dokunmaz),
# yt-dlp'yi oraya yükler ve aracı çalıştırır. Hangi klasörden çağırırsanız çağırın çalışır.
#   bash araclar/indir.sh                          # soruları sorar
#   bash araclar/indir.sh "<link>" --mod altyazi   # ya da ses | video | hepsi
set -e
KOK="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ ! -x "$KOK/.venv/bin/python" ]; then
  python3 -m venv "$KOK/.venv" || { echo "Sanal ortam kurulamadı. Debian/Ubuntu'da:  sudo apt install python3-venv python3-full" >&2; exit 1; }
fi
if ! "$KOK/.venv/bin/python" -c "import yt_dlp" 2>/dev/null; then
  echo "yt-dlp kuruluyor (.venv içine)..."; "$KOK/.venv/bin/python" -m pip install -q -U yt-dlp numpy
fi
cd "$KOK"; exec "$KOK/.venv/bin/python" araclar/indir.py "$@"

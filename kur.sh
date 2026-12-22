#!/usr/bin/env bash
# kur.sh : Linux kurulum ve sağlık denetimi. Hiçbir şeyi sistem genelinde kurmaz; eksik olanı söyler ve nasıl kurulacağını yazar.
#   bash kur.sh
set -u
cd "$(dirname "$0")"
ok(){ printf '  [ok]    %s\n' "$1"; }; bad(){ printf '  [EKSIK] %s\n' "$1"; FAIL=1; }; FAIL=0

echo "1) Araçlar"
if command -v node >/dev/null; then v=$(node -p 'process.versions.node.split(".")[0]'); [ "$v" -ge 18 ] && ok "node $(node -v)" || bad "node 18+ gerekli (bulunan $(node -v)). Örn: https://github.com/nvm-sh/nvm"; else bad "node yok. Örn: sudo apt install nodejs npm  (ya da nvm)"; fi
command -v python3 >/dev/null && ok "$(python3 --version)" || bad "python3 yok. sudo apt install python3 python3-pip"
command -v ffmpeg >/dev/null && ok "ffmpeg var" || bad "ffmpeg yok. sudo apt install ffmpeg"

CH="${CHROME_PATH:-}"
for c in "$CH" /usr/bin/google-chrome /usr/bin/google-chrome-stable /usr/bin/chromium /usr/bin/chromium-browser; do [ -n "$c" ] && [ -x "$c" ] && { CH="$c"; break; }; done
[ -x "${CH:-/nonexistent}" ] && ok "Chrome: $CH" || bad "Chrome yok. Google Chrome (.deb) kurun ya da: export CHROME_PATH=/yol/chrome"

echo "2) Bağımlılıklar"
(cd engine && npm install --no-audit --no-fund >/dev/null 2>&1) && ok "npm install (engine)" || bad "npm install başarısız: cd engine && npm install"
{ [ -x .venv/bin/python ] || python3 -m venv .venv 2>/dev/null; } && .venv/bin/python -m pip install -q -r requirements.txt 2>/dev/null && ok "Python paketleri .venv içine kuruldu (numpy, yt-dlp). Kullanım: .venv/bin/python ..." || bad "sanal ortam kurulamadı: sudo apt install python3-venv python3-full  (sonra bash kur.sh)"

echo "3) GPU kodlama (NVENC)"
if command -v nvidia-smi >/dev/null; then ok "GPU: $(nvidia-smi --query-gpu=name,memory.total --format=csv,noheader | head -1)"; else printf '  [uyari] nvidia-smi yok: NVIDIA sürücüsü kurulu görünmüyor (GPU kodlama olmaz, render yine çalışır)\n'; fi
if command -v ffmpeg >/dev/null; then
  if ffmpeg -hide_banner -loglevel error -f lavfi -i color=c=black:s=1280x720:d=1 -c:v h264_nvenc -f null - 2>/dev/null; then ok "h264_nvenc çalışıyor: render'da --enc=nvenc kullanabilirsiniz"
  else printf '  [uyari] h264_nvenc çalışmadı. Render yine çalışır (CPU x264), --enc=nvenc kullanmayın. Sürücü/ffmpeg derlemesini kontrol edin.\n'; fi
fi

echo "4) Deneme çizimi"
if [ "$FAIL" = 0 ]; then
  export CHROME_PATH="$CH"
  (cd engine && timeout 120 node render.mjs kalp --stills=3,24,55 --name=kurulum_testi.jpg >/dev/null 2>&1) && ok "kontak sayfası: stories/kalp/out/kurulum_testi.jpg" || bad "çizim başarısız. Elle deneyin: cd engine && node render.mjs kalp --stills=3"
else echo "  (eksikler giderilmeden atlandı)"; fi

echo
[ "$FAIL" = 0 ] && echo "Hazır. Örnek: cd engine && CHROME_PATH=\"$CH\" node render.mjs kalp --enc=nvenc --name=kalp_yerel" || echo "Eksikleri giderip 'bash kur.sh' komutunu yeniden çalıştırın."
exit "$FAIL"

#!/usr/bin/env python3
"""indir.py : bir YouTube bağlantısından altyazı, ses ya da video indirir (yt-dlp ile, kendi bilgisayarınızda).

Kullanım:
  bash araclar/indir.sh                       # soruları sorar
  bash araclar/indir.sh <link> --mod altyazi  # yalnızca altyazı (.srt) + düz metin (.txt)
  bash araclar/indir.sh <link> --mod ses      # yalnızca ses (.mp3)
  bash araclar/indir.sh <link> --mod video    # video (.mp4, en çok 1080p)
  bash araclar/indir.sh <link> --mod hepsi    # video + altyazı + düz metin + bilgi.json

Seçenekler:
  --dil tr,en          altyazı dilleri (varsayılan tr,en). Önce kanalın kendi altyazısı, yoksa otomatik altyazı denenir.
  --klasor yol         çıktı klasörü (varsayılan: indirilenler/<video kimliği>/)
  --tarayici chrome    YouTube "giriş yap / bot değilsin" derse tarayıcınızın çerezlerini kullanır (firefox, edge, ...)

Gerekenler: yt-dlp (bash araclar/indir.sh kendisi kurar) ve ffmpeg (ses/video birleştirme ve .mp3 için).
Yalnızca izleme/inceleme hakkınız olan içerik için kullanın; YouTube hizmet şartlarına ve telif haklarına uyun.
"""
import argparse, json, pathlib, re, shutil, subprocess, sys


def yt_dlp_komutu():
    try:                                            # önce bu Python'un (sanal ortamın) güncel yt-dlp'si
        import yt_dlp  # noqa: F401
        komut = [sys.executable, '-m', 'yt_dlp']
    except ImportError:
        if not shutil.which('yt-dlp'):
            sys.exit('yt-dlp kurulu değil. En kolayı:  bash araclar/indir.sh  (sanal ortamı kendisi kurar)')
        komut = ['yt-dlp']
    if shutil.which('node'):                        # YouTube için bir JavaScript çalıştırıcı lazım; node varsa onu kullan
        komut += ['--js-runtimes', 'node']
    return komut


def kimlik(link):
    m = re.search(r'(?:v=|youtu\.be/|shorts/|embed/)([A-Za-z0-9_-]{11})', link)
    return m.group(1) if m else re.sub(r'\W+', '_', link)[-24:]


def altyazi_metne(dosya):
    """.srt / .vtt dosyasını zaman damgasız, tekrarsız düz metne çevirir (otomatik altyazılar satırları tekrarlar)."""
    satirlar, onceki = [], ''
    for ham in pathlib.Path(dosya).read_text(encoding='utf-8', errors='replace').splitlines():
        s = ham.strip()
        if not s or s == 'WEBVTT' or s.isdigit() or '-->' in s or re.match(r'^(Kind|Language|NOTE):', s):
            continue
        s = re.sub(r'<[^>]+>', '', s)          # <c> ve zaman etiketleri
        s = re.sub(r'\s+', ' ', s).strip()
        if s and s != onceki:
            satirlar.append(s); onceki = s
    # otomatik altyazıda bir satır sonrakinin başında yinelenir: ardışık, birbirini içeren satırları birleştir
    temiz = []
    for s in satirlar:
        if temiz and s.startswith(temiz[-1]):
            temiz[-1] = s
        elif temiz and temiz[-1].endswith(s):
            continue
        else:
            temiz.append(s)
    return '\n'.join(temiz) + '\n'


def calistir(komut):
    print('>', ' '.join(komut))
    return subprocess.run(komut).returncode


def main():
    ap = argparse.ArgumentParser(description='YouTube: altyazı / ses / video indirici', formatter_class=argparse.RawDescriptionHelpFormatter, epilog=__doc__)
    ap.add_argument('link', nargs='?'); ap.add_argument('--mod', choices=['altyazi', 'ses', 'video', 'hepsi'])
    ap.add_argument('--dil', default='tr,en'); ap.add_argument('--klasor'); ap.add_argument('--tarayici')
    a = ap.parse_args()
    if not a.link:
        a.link = input('YouTube bağlantısı: ').strip()
    if not a.mod:
        print('Ne indirelim?\n  1) yalnızca altyazı (metin)\n  2) yalnızca ses (.mp3)\n  3) video (.mp4)\n  4) hepsi (video + altyazı + bilgi)')
        a.mod = {'1': 'altyazi', '2': 'ses', '3': 'video', '4': 'hepsi'}.get(input('Seçim [1-4]: ').strip(), 'altyazi')
    out = pathlib.Path(a.klasor or pathlib.Path('indirilenler') / kimlik(a.link)); out.mkdir(parents=True, exist_ok=True)
    if a.mod in ('ses', 'video', 'hepsi') and not shutil.which('ffmpeg'):
        sys.exit('ffmpeg bulunamadı (sudo apt install ffmpeg).')

    temel = yt_dlp_komutu() + ['--no-playlist', '-o', str(out / '%(title).80B [%(id)s].%(ext)s')]
    if a.tarayici:
        temel += ['--cookies-from-browser', a.tarayici]
    altyazi = ['--write-subs', '--write-auto-subs', '--sub-langs', a.dil, '--sub-format', 'srt/vtt/best', '--convert-subs', 'srt']

    kod = 0
    if a.mod == 'altyazi':
        kod = calistir(temel + ['--skip-download', '--write-info-json'] + altyazi + [a.link])
    elif a.mod == 'ses':
        kod = calistir(temel + ['-x', '--audio-format', 'mp3', '--audio-quality', '0', a.link])
    elif a.mod == 'video':
        kod = calistir(temel + ['-f', 'bv*[height<=1080]+ba/b[height<=1080]/b', '--merge-output-format', 'mp4', a.link])
    else:
        kod = calistir(temel + ['-f', 'bv*[height<=1080]+ba/b[height<=1080]/b', '--merge-output-format', 'mp4', '--write-info-json'] + altyazi + [a.link])
    if kod != 0:
        if a.mod == 'altyazi' and list(out.glob('*.srt')):
            print('\nUyarı: bazı altyazılar indirilemedi (ör. 429 = YouTube hız sınırı, birkaç dakika sonra tekrar deneyin). İnenlerle devam ediliyor.')
        else:
            print('\nİndirme başarısız. YouTube giriş/bot doğrulaması istediyse şunu deneyin:  --tarayici chrome   (ya da bir süre bekleyip tekrar deneyin)')
            sys.exit(kod)

    srtler = sorted(out.glob('*.srt'))
    for s in srtler:
        t = s.with_suffix('.txt'); t.write_text(altyazi_metne(s), encoding='utf-8'); print('metin ->', t)
    if a.mod in ('altyazi', 'hepsi') and not srtler:
        print('Bu videoda istenen dillerde altyazı bulunamadı (--dil ile başka dil deneyin).')
    for j in out.glob('*.info.json'):
        d = json.loads(j.read_text(encoding='utf-8'))
        bilgi = {k: d.get(k) for k in ('title', 'channel', 'upload_date', 'duration', 'webpage_url', 'description')}
        (out / 'bilgi.json').write_text(json.dumps(bilgi, ensure_ascii=False, indent=1), encoding='utf-8'); j.unlink()
    print('\nBitti. Klasör:', out.resolve())


if __name__ == '__main__':
    main()

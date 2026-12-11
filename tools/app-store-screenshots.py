#!/usr/bin/env python3
"""Scarica in src/assets/store/<app>/ le schermate iPhone pubblicate sull'App Store italiano.

Uso, dalla radice del repo:  python3 tools/app-store-screenshots.py
Da rilanciare quando si aggiornano le schermate sullo store.
"""
import json
import re
import shutil
import urllib.request
from pathlib import Path

APPS = {
    'travelbuddy': 6836971113,
    'minitv': 6751760709,
    'racemap': 6753078610,
    'curalink': 6766103993,
    'spese-immobili': 6833086268,
}
OUT = Path(__file__).resolve().parent.parent / 'src' / 'assets' / 'store'


def get(url):
    with urllib.request.urlopen(url, timeout=30) as response:
        return response.read()


for slug, app_id in APPS.items():
    results = json.loads(get(f'https://itunes.apple.com/lookup?id={app_id}&country=it'))['results']
    urls = results[0].get('screenshotUrls', []) if results else []
    if not urls:
        print(f'{slug}: nessuna schermata, lascio quelle esistenti')
        continue
    # L'ultima parte dell'indirizzo sceglie dimensione e formato.
    images = [get(re.sub(r'/[^/]+$', '/600x1300bb.webp', url)) for url in urls]
    folder = OUT / slug
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)
    for number, data in enumerate(images, 1):
        (folder / f'{number:02}.webp').write_bytes(data)
    print(f'{slug}: {len(images)} schermate, {sum(map(len, images)) // 1024} KB')

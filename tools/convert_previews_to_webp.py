#!/usr/bin/env python3
"""Converte imagens PNG em assets/images/previews/ para WebP (qualidade 85).
Cria arquivos .webp ao lado dos originais.
Uso: python tools/convert_previews_to_webp.py
"""
import sys
from pathlib import Path
try:
    from PIL import Image
except Exception as e:
    print("Pillow não está instalado. Execute: pip install pillow", file=sys.stderr)
    raise

ROOT = Path(__file__).resolve().parents[1]
PREVIEWS = ROOT / 'assets' / 'images' / 'previews'

def convert_all(quality=85):
    if not PREVIEWS.exists():
        print(f"Pasta não encontrada: {PREVIEWS}")
        return 1
    pngs = list(PREVIEWS.glob('*.png'))
    if not pngs:
        print("Nenhuma PNG encontrada em previews.")
        return 0
    for p in pngs:
        out = p.with_suffix('.webp')
        try:
            with Image.open(p) as img:
                img.save(out, 'WEBP', quality=quality, method=6)
            print(f"Converted: {p.name} -> {out.name}")
        except Exception as e:
            print(f"Erro ao converter {p}: {e}", file=sys.stderr)
    return 0

if __name__ == '__main__':
    sys.exit(convert_all())

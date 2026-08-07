from pathlib import Path
import urllib.request
import ssl

ASSETS = Path(__file__).parent.parent / 'assets' / 'photos'
ASSETS.mkdir(parents=True, exist_ok=True)

urls = {
    'camiseta.jpg':'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
    'tenis.jpg':'https://images.unsplash.com/photo-1519741497593-0d70ab7f7314?auto=format&fit=crop&w=900&q=80',
    'smartphone.jpg':'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    'notebook.jpg':'https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=900&q=80',
    'relogio.jpg':'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    'jaqueta.jpg':'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
}

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

for name, url in urls.items():
    out = ASSETS / name
    try:
        print('Downloading', url)
        with urllib.request.urlopen(url, context=ctx, timeout=30) as resp:
            data = resp.read()
            out.write_bytes(data)
        print('Wrote', out)
    except Exception as e:
        print('FAILED', name, e)

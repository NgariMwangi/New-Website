"""Check the running public site without a browser process."""
from html.parser import HTMLParser
from urllib.request import urlopen
from urllib.error import HTTPError
from urllib.parse import urlparse

BASE = 'http://127.0.0.1:3000'
class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()
    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if tag == 'a' and data.get('href', '').startswith('/'):
            self.paths.add(data['href'].split('#')[0])

queue = {'/', '/sitemap.xml', '/robots.txt'}
checked = set()
while queue:
    path = queue.pop()
    if path in checked:
        continue
    with urlopen(BASE + path, timeout=30) as response:
        assert response.status == 200, path
        assert response.headers.get('X-Content-Type-Options') == 'nosniff', path
        body = response.read().decode()
    checked.add(path)
    if not path.endswith(('.xml', '.txt')):
        parser = Links()
        parser.feed(body)
        queue.update(parser.paths - checked)
    if path == '/':
        assert 'Engineering the' in body and 'East Africa.' in body
        assert 'application/ld+json' in body
        assert 'canonical' in body
for path in ['/products/not-real', '/services/not-real', '/projects/not-real']:
    try:
        urlopen(BASE + path, timeout=30)
        raise AssertionError(f'{path} should return 404')
    except HTTPError as error:
        assert error.code == 404
print(f'PASS: {len(checked)} internal routes/links, security headers, homepage SEO and 3 unknown-detail 404s.')

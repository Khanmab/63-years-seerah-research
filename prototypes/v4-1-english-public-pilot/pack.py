from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
from html.parser import HTMLParser
root=Path(__file__).resolve().parent
site=root/'site'
h=(site/'index.html').read_text()
for n in ['styles.css','v4.css']:
 h=h.replace(f'<link rel="stylesheet" href="{n}">','<style>\n'+(site/n).read_text()+'\n</style>')
for n in ['data.js','master-ui.js','v4-ui.js','app.js']:
 s=(site/n).read_text()
 assert '</script' not in s.lower()
 h=h.replace(f'<script src="{n}"></script>',f'<script>\n{s}\n</script>')
output=root/'Seerah-Press-English-V4.1.html'
output.write_text(h)
assert '<script src=' not in h and 'href="styles.css"' not in h
with ZipFile(root/'Seerah-Press-English-V4.1-Site.zip','w',ZIP_DEFLATED,compresslevel=9) as z:
 for p in sorted(site.iterdir()): z.write(p,p.name)
with ZipFile(root/'Seerah-Press-English-V4.1-Site.zip') as z:
 assert z.testzip() is None and set(z.namelist())=={p.name for p in site.iterdir()}
 for n in z.namelist():assert z.read(n)==(site/n).read_bytes()
class Parser(HTMLParser):
 def __init__(self):super().__init__();self.active=None;self.blocks=[]
 def handle_starttag(self,t,a):
  if t in ('script','style'):self.active=t;self.blocks.append([t,''])
 def handle_data(self,d):
  if self.active:self.blocks[-1][1]+=d
 def handle_endtag(self,t):
  if t==self.active:self.active=None
p=Parser();p.feed(output.read_text())
for n,t in [('data.js','script'),('master-ui.js','script'),('app.js','script'),('styles.css','style'),('v4.css','style'),('v4-ui.js','script')]:
 assert any(tag==t and s.strip()==(site/n).read_text().strip() for tag,s in p.blocks),n
print('PASS standalone assets exactly match site package; ZIP CRC and bytes match source.')

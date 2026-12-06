import zipfile,json,xml.etree.ElementTree as ET,re,sys
p,out=sys.argv[1],sys.argv[2]
z=zipfile.ZipFile(p);M='{http://schemas.openxmlformats.org/spreadsheetml/2006/main}'
ss=[''.join(t.text or '' for t in si.iter(M+'t')) for si in ET.fromstring(z.read('xl/sharedStrings.xml')).findall(M+'si')]
wb=ET.fromstring(z.read('xl/workbook.xml'));rels={r.get('Id'):r.get('Target') for r in ET.fromstring(z.read('xl/_rels/workbook.xml.rels'))}
def sheet(name):
  for s in wb.find(M+'sheets'):
    if s.get('name')==name:
      t=rels[s.get('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id')].lstrip('/');t=t if t.startswith('xl/') else 'xl/'+t
      rows=[]
      for row in ET.fromstring(z.read(t)).iter(M+'row'):
        d={}
        for c in row.findall(M+'c'):
          v=c.find(M+'v');col=re.match(r'[A-Z]+',c.get('r')).group()
          d[col]=ss[int(v.text)] if c.get('t')=='s' and v is not None else (v.text if v is not None else None)
        rows.append(d)
      return rows
alg={r['A']:r.get('H') for r in sheet('Справочник')[2:] if r.get('A')}
PH=[(r'смузи|суп|омлет|скрэмбл|глазунь|тост|сэндвич|брускетт|шаурм|ролл|кесадиль|тортиль|блинчик|оладь|вафл|маффин|сырник|хумус|бургер',None,None),
    (r'лосос|горбуш|судак|рыбн|кальмар|креветк|морепродукт|поке',None,'ls-box-salmon'),
    (r'говяд|ростбиф|бефстроганов|гуляш|плов|голубц',None,'ls-box-beef'),
    (r'кур|индейк|чахохбили',None,'ls-box-chicken'),
    (r'чиа|пудинг|парфе|мусс|суфле|панна|каша|крем|запеканк|груша|смузи-боул|чизкейк|кекс',None,'ls-box-chia')]
COLD=r'смузи|мусс|суфле|панна|пудинг|парфе|чизкейк|салат|поке|хумус|боул|творожный крем|лимонный творожный|протеиновый крем|батончик|сэндвич|брускетт'
def photo(n):
  l=n.lower()
  for a,b,ph in PH:
    if re.search(a,l) and (b is None or re.search(b,l)): return ph
  return None
days={}
for r in sheet('Техкарты')[2:]:
  if not r.get('D'): continue
  d=int(r['A']);line=r['B'];m=int(r['C'])-1
  ing=[]
  for part in (r['E'] or '').split(';'):
    part=part.strip()
    if not part: continue
    nm,_,q=part.partition(' — ')
    ing.append([nm.strip(),q.strip(),1 if alg.get(nm.strip()) else 0])
  a=[x.strip() for x in (r.get('G') or '').split(',') if x.strip()]
  dish={'n':r['D'],'g':round(float(r['M'] or 0)),'k':round(float(r['K'])),'p':round(float(r['H'])),'f':round(float(r['I'])),'c':round(float(r['J'])),
        'a':a,'i':ing,'ph':photo(r['D']),'cold':1 if re.search(COLD,r['D'].lower()) else 0}
  days.setdefault(d,{}).setdefault(line,[None]*5)[m]=dish
res=[days[d] for d in sorted(days)]
# Итог дня = ровно калорийность линии (1400/1800/2200): разницу от округления
# техкарт (±1–5 ккал) переносим в самое калорийное блюдо дня.
for d in res:
  for l,lst in d.items():
    diff=int(l)-sum(x['k'] for x in lst)
    max(lst,key=lambda x:x['k'])['k']+=diff
for d in res:
  for l in d: assert all(d[l]), (l)
with open(out,'w') as f:
  f.write('/* Life Standard — меню 24 дня × 3 линии × 5 приёмов. Сгенерировано из Life_Standart_24_Protein10.xlsx (лист «Техкарты»).\n   Блюдо: n — название, g — выход, г (расч.), k/p/f/c — ккал/Б/Ж/У, a — аллергены, i — [ингредиент, нетто, аллерген 0/1], ph — фото (пример), cold — подаётся холодным. */\n')
  f.write('window.LS_MENU = '+json.dumps(res,ensure_ascii=False,separators=(',',':'))+';\n')
from collections import Counter
print(len(res), Counter(x['ph'] for d in res for x in d['1800']))
same=sum(1 for d in res for m in range(5) if len({d[l][m]['n'] for l in d})>1); print('name diff across lines',same)
print([ (x['n'],x['k']) for x in res[0]['1800']])

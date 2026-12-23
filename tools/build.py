"""Turkce js/*.js + tools/en.json -> js/en/*.js   (site klasorunde: python tools/build.py)
Turkce bir metin degisince: en.json'a yeni metnin cevirisini ekle, sonra bunu calistir. Eksik ceviriler listelenir."""
import json,os,re,sys
sys.path.insert(0,os.path.dirname(__file__)); from extract import *; from jslex import strings
EN=json.load(open('tools/en.json',encoding='utf8'))
# yalnizca Ingilizcede degisen kod parcalari: (dosya, eski, yeni)
PATCH=[
 ('lab',"heapVariable:'yok'","heapVariable:'not there yet'"),
 ('pold',"on the ⟦falling¦fall⟧ edge of the ⟦start⟧ bit and","at the ⟦start⟧ bit, on its ⟦falling¦fall⟧ edge, and"),
 ('lab',"stackVariable1:'yok'","stackVariable1:'gone'"),
 ('widgets-ctrl',"v=>'%'+v)","v=>v+'%')"),
 ('widgets-ctrl',"v=>'%'+Math.round(v*100)","v=>Math.round(v*100)+'%'"),
 ('widgets-ctrl',"' units':'yok'","' units':'none'"),
 ('widgets-comm',"['bekle',","['wait',"),
 ('widgets-comm',"['kontrol',","['ctrl',"),
 ('app',".toString().replace('.',',')",".toString()"),
 ('app',"const LG=()=>EE.store.en?'en':'tr';","const LG=()=>'en';"),
 ('app',"M.querySelector('.lg').append(langs(()=>exam(id)));","M.querySelector('.lg').remove();"),
 ('app',"localeCompare(b[0],'tr')","localeCompare(b[0],'en')"),
 ('coach',"toLocaleLowerCase('tr')","toLowerCase()"),
 ('glossary',"[g.t,...g.a].forEach(a=>{const s=a.endsWith('*'),k=s?a.slice(0,-1):a;alt.push([k,s,i])})","[...(g.t==='driver'?[]:[g.t]),...g.a].flatMap(a=>/^[a-z]/.test(a)?[a,a[0].toUpperCase()+a.slice(1)]:[a]).forEach(a=>{const s=a.endsWith('*'),k=s?a.slice(0,-1):a;alt.push([k,s,i])})"),
]
# kod orneklerindeki Turkce adlar (icerik dosyalarinda, her yerde ayni karsilik)
NAMES={'hiz':'speed','ekle':'add_one','topla':'add','basinc':'pressure','basinc1':'pressure1','basinc2':'pressure2','durum':'state','hazirlik':'setup','sensoru_oku':'read_sensor','karar_ver':'decide','cikisi_ayarla':'set_output','isler':'do_jobs','ust_bit':'top_bit'}
NR=re.compile(r'\b('+'|'.join(NAMES)+r')\b')
CODE={'app','blocks','coach','engine','glossary'}
def tidy(r):
    if re.fullmatch(r'[\w.-]+',r): return r
    r=NR.sub(lambda m:NAMES[m.group()],r).replace('// besinci eleman','// fifth element').replace('// sinyal','// signal')
    if re.fullmatch(r'[\d\s,./×+−=()VAs·%]+',r): r=re.sub(r'(?<=\d),(?=\d)','.',r)
    return r
os.makedirs('js/en',exist_ok=True); miss=[]
for f in FILES:
    s,L=spans(f); o=[];k=0;name=os.path.basename(f)[:-3]
    for a,b,q,sk in L:
        t=s[a:b]; r=t
        if sk: r=''
        elif s[:a-1].endswith('id:'): pass
        elif t in EN: r=EN[t]
        elif REF.match(t): r=t.replace(' s.',' p.')
        elif wanted(t) and TR.search(t): miss.append((f,t))
        if name not in CODE: r=tidy(r)
        if r!=t and r:
            p=re.sub(r'\\.','',r,flags=re.S)
            if q!='`' and q in p: sys.exit('tirnak hatasi %s: %s'%(f,r[:80]))
        o.append(s[k:a]); o.append(r); k=b
    o.append(s[k:]); out=''.join(o)
    for n,x,y in PATCH:
        if n==name:
            if n!='lab' and out.count(x)!=1 or x not in out: sys.exit('yama tutmadi: %s %s (%d)'%(n,x[:60],out.count(x)))
            out=out.replace(x,y)
    open('js/en/'+name+'.js','w',encoding='utf8',newline='\n').write('/* otomatik uretildi: tools/build.py */\n'+out)
print(len(FILES),'dosya,',len(miss),'eksik ceviri')
for f,t in miss[:60]: print(' ',f,'|',t[:110].replace('\n','⏎'))

"""Cevrilecek metinleri dosya sirasiyla cikarir: units() -> [(dosya, metin)], skip: Ingilizce modda bos birakilanlar."""
import re,glob,sys,os
sys.path.insert(0,os.path.dirname(__file__)); from jslex import strings
TR=re.compile('[çğıöşüÇĞİÖŞÜâ]')
REF=re.compile(r'^(L\d+ s\.[\d–, ]+(; )?)+$')
EN=re.compile(r'\b(the|a|is|are|and|of|to|for|with|in|not|Write|What|Why)\b'); TW=re.compile(r'\b(ve|bir|icin|degil|ile|bu|da|de|en|var|yok|her|say|yap|oku|yaz|hali|deger|hata|sonra|Ders|Veri|Adres)\b')
FILES=[f.replace('\\','/') for f in sorted(glob.glob('js/*.js')) if not f.endswith('sizes.js')]
def spans(f):
    """(a,b,tirnak,atla) - atla: yalnizca Turkce modda gorunen soru metni"""
    s=open(f,encoding='utf8').read(); L=strings(s); out=[]; st=[]; k=0; inP=False
    for a,b,q in L:
        for c in re.sub(r'/\*.*?\*/','',s[k:a-1],flags=re.S):
            if c in '([{': st.append(c)
            elif c in ')]}' and st: st.pop()
        gap=s[k:a-1]; pre=s[max(0,a-9):a-1]; sk=bool(re.search(r'\b(qt|tt|st):$',pre))
        if f.endswith(('exam-tr.js','exam-c.js','exam.js')):
            i=s.rfind('ot:[',0,a)
            if i>=0 and ']' not in ''.join(x for x in _gaps(s,L,i,a)): sk=True
        if f.endswith('exam-tr.js') and st[-2:]==['(','['] and s.rfind('\nP(',0,a)>s.rfind('\nconst O',0,a): sk=True
        out.append((a,b,q,sk)); k=b+1
    return s,out
def _gaps(s,L,i,a):
    k=i
    for x,y,q in L:
        if x<i: continue
        if x>=a: yield s[k:a-1]; return
        yield s[k:x-1]; k=y+1
def wanted(t):
    if not re.search(r'[A-Za-zçğıöşüÇĞİÖŞÜ]{2}',t) or REF.match(t): return False
    if TR.search(t): return True
    if re.fullmatch(r'[a-z][\w.#:\-\[\]="]*|[\d.]+[a-z][\w.\-]*|var\(--\w+\)',t): return False
    if re.search(r'^\s*<[^>]*>\s*$',t) or 'color-mix' in t: return False
    if len(EN.findall(t))>=2 and not TW.search(t): return False
    return True
def units():
    seen=set(); U=[]
    for f in FILES:
        s,L=spans(f)
        for a,b,q,sk in L:
            t=s[a:b]
            if sk or t in seen or not wanted(t): continue
            seen.add(t); U.append((f,t))
    return U
if __name__=='__main__':
    U=units(); d={}
    for f,t in U: d.setdefault(f,[0,0,0]); d[f][0]+=1; d[f][1]+=len(t); d[f][2]+=not TR.search(t)
    for f in d: print(f,*d[f])
    print(sum(v[1] for v in d.values()))

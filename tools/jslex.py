"""JavaScript metinlerini (', ", `) konumlarıyla bulan küçük ayrıştırıcı."""
import re
KW={'return','typeof','case','in','of','delete','void','throw','new','else','do'}
def strings(s,i=0,end=None,stop=None):
    """(bas, son, tirnak) listesi: yalnizca en distaki metinler. stop='}' ise eslesen }'e kadar."""
    out=[];n=len(s) if end is None else end;prev='';depth=0
    while i<n:
        c=s[i]
        if c.isspace(): i+=1; continue
        if s.startswith('//',i):
            j=s.find('\n',i); i=n if j<0 else j; continue
        if s.startswith('/*',i): i=s.index('*/',i)+2; continue
        if c in '\'"':
            j=i+1
            while s[j]!=c: j+=2 if s[j]=='\\' else 1
            out.append((i+1,j,c)); i=j+1; prev='str'; continue
        if c=='`':
            j=tpl_end(s,i); out.append((i+1,j,c)); i=j+1; prev='str'; continue
        if c=='/' and (prev=='' or prev in KW or (len(prev)==1 and prev in '(,=:[!&|?{};+-*%<>~^')):
            j=i+1;cl=False
            while cl or s[j]!='/':
                if s[j]=='\\': j+=2; continue
                if s[j]=='[': cl=True
                elif s[j]==']': cl=False
                j+=1
            i=j+1
            while i<n and s[i].isalpha(): i+=1
            prev='re'; continue
        m=re.compile(r'[\w$\u0080-\uffff]+').match(s,i)
        if m: prev=m.group(); i=m.end(); continue
        if c=='{': depth+=1
        if c=='}':
            if stop and depth==0: return out,i
            depth-=1
        prev=c; i+=1
    return (out,i) if stop else out
def tpl_end(s,i):
    j=i+1
    while s[j]!='`':
        if s[j]=='\\': j+=2
        elif s.startswith('${',j): j=strings(s,j+2,stop='}')[1]+1
        else: j+=1
    return j
def parts(t):
    """Sablonu [('t',metin),('e',ifade)] parcalarina ayir."""
    r=[];i=a=0
    while i<len(t):
        if t[i]=='\\': i+=2
        elif t.startswith('${',i):
            e=strings(t,i+2,stop='}')[1]; r.append(('t',t[a:i])); r.append(('e',t[i+2:e])); i=a=e+1
        else: i+=1
    r.append(('t',t[a:])); return r
def skel(e):
    """Ifadenin metinleri bosaltilmis iskeleti."""
    o='';k=0
    for a,b,q in strings(e):
        o+=e[k:a]
        if q=='`': o+='|'.join(sorted(skel(x) for t,x in parts(e[a:b]) if t=='e'))
        k=b
    return re.sub(r'\s+','',o+e[k:])

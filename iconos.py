# Arma iconos.woff2 con los nombres que estan en iconos.txt
# Para agregar un icono: escribir su nombre en iconos.txt y correr esto
#   npm pack material-symbols@0.51.0 && tar xzf material-symbols-0.51.0.tgz
#   pip install fonttools brotli
#   python3 iconos.py
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

lista = set(open('iconos.txt').read().split())
f = TTFont('package/material-symbols-outlined.woff2')
f = instancer.instantiateVariableFont(f, {'wght': 400, 'GRAD': 0})
f.flavor = 'woff2'
f.save('iconos-todos.woff2')
f = TTFont('iconos-todos.woff2')

letras = {g: chr(c) for c, g in f.getBestCmap().items() if c < 128}
hay = set()
for lk in f['GSUB'].table.LookupList.Lookup:
    for st in lk.SubTable:
        st = st.ExtSubTable if st.LookupType == 7 else st
        if st.LookupType != 4:
            continue
        for a in list(st.ligatures):
            queda = []
            for l in st.ligatures[a]:
                n = ''.join(letras.get(g, '?') for g in [a] + l.Component)
                if n in lista:
                    hay.add(n)
                    queda.append(l)
            if queda:
                st.ligatures[a] = queda
            else:
                del st.ligatures[a]

o = subset.Options()
o.layout_features = ['*']
o.hinting = False
o.notdef_outline = True
s = subset.Subsetter(o)
s.populate(unicodes=[ord(c) for c in letras.values()])
s.subset(f)
f.flavor = 'woff2'
f.save('iconos.woff2')
print(len(hay), 'iconos. No existen:', sorted(lista - hay))

/* De la tierra para abajo: el evento de las excavaciones.
   Trabaja en la página del evento (.fosa) y en los temas con la etiqueta «Fosa».
   Lo que sale depende del número del tema y del turno, no de un dado. */
(function(){
if(window.fosaYa)return;window.fosaYa=1;
/* ---------- lo que se cambia al publicar ---------- */
var F=window.FOSA||{},
ACT=F.act||150, /* número del tema del evento (150 es la plantilla) */
IMG=F.img||'https://cdn.jsdelivr.net/gh/hwangcheonrpg/imagenes2@6f45e65226/',
CSS=F.css||'https://cdn.jsdelivr.net/gh/hwangcheonrpg/codigo@c6c66432d8/fosa.css',
METAS=[10,20,35],
AVISOS=[['Casas nuevas en Hwaro','La capataz terminó ocho casas en Hwaro. Las familias dicen que duermen bien y que el piso está tibio, también de noche.'],
['Se hundió una calle en Daldong','Cuatro casas amanecieron un metro más abajo. Las nuevas siguen en su lugar. La capataz pidió que no se acerquen a los cimientos.'],
['Los catorce hoyos están abiertos','Amanecieron abiertos. Tú dejaste tapado el tuyo. En las casas nuevas se oye respirar debajo del piso, y la capataz no está en su cobertizo.']],
/* ---------- premios: carpeta, nombre, cómo lo ganas, texto ---------- */
W=[['condecoraciones','Manos de tierra','Entrega dos piezas'],
['hazanas','Salió entera','Saca una vasija de la Capa sellada sin romperla'],
['hazanas','Tu nombre completo','Salva a tu pareja de una posesión al primer intento, o que te salve a ti'],
['hazanas','Tres hoyos','Entrega piezas de tres lugares distintos'],
['hazanas','Lo dejaste donde estaba','Gasta el último turno en volver a enterrar restos'],
['hazanas','Fiebre de tierra','Termina con 4 de dongti y dos piezas o más'],
['recuerdos','Estaca con tierra roja','Saca una estaca de la Capa sellada','La lavaste tres veces. La tierra sigue ahí.'],
['recuerdos','Espejo de bronce ciego','Ten tres síntomas y sal del hoyo','Refleja la pared que tienes detrás. A ti, no.'],
['recuerdos','Guante de lona','Cava siempre con manos y tela, cuatro turnos o más','Encontraste uno solo. Es de tu talla.'],
['recuerdos','Sello de cera partido','Rompe una vasija con la pala','Tú guardas una mitad y tu pareja guarda la otra.'],
['recuerdos','Piedra de doltap','Termina con tres piezas','La pusiste a secar hace una semana. Sigue mojada.'],
['recuerdos','Campanilla sin badajo','Que te posean durante dos mensajes y vuelvas','Suena cuando cierras el cajón.']];

/* ---------- las catorce zonas ----------
   foro, nombre, zona, suelo, peligro, textura, lo que más sale (piezas), restos que más salen, rumor, señal de cada capa */
var Z=[
[69,'Campos Nam','Hwaro','Barro de arrozal',1,0,'cu pl','', 'Los espantapájaros amanecen mirando hacia el mismo surco.',['El barro te cubre los zapatos y tarda en soltarlos.','Sale agua tibia del hoyo. Afuera hay escarcha.','La pala topa con paja trenzada. Está seca y todo el barro de alrededor está mojado.']],
[42,'Barrio Sogeum','Haemu','Arena con sal',1,1,'ca','', 'En las casas vacías hay una raya de sal en la puerta, por dentro.',['La sal te arde en los cortes de las manos.','Encuentras conchas puestas en círculo, todas boca abajo.','La arena suena hueca. Golpeas una vez y te contestan dos golpes.']],
[59,'Paseo Yesul','Noeul','Relleno de piedra',2,2,'pl','', 'A las estatuas del paseo les faltan las manos y no aparecen.',['Salen pedazos de estatua: una mano, un hombro, una oreja.','Las piedras de abajo están puestas a mano, una por una.','Todas las piedras tienen rayado el mismo nombre.']],
[50,'Pabellones Baekseol','Seori','Tierra con cal',2,3,'pl','h r', 'En el pabellón 3 hay catorce camas. Una está tibia.',['La cal te seca la garganta y te pica en los ojos.','Encuentras una pulsera de hospital con tu fecha de nacimiento.','La tierra está apretada desde abajo.']],
[68,'Invernaderos Nagwon','Hwaro','Raíces',3,4,'am','p', 'Las plantas que están cerca del hoyo crecieron un metro en una semana.',['Cortas una raíz y el hoyo se llena de un jugo espeso.','Las raíces bajan rectas y todas van al mismo punto.','Hay raíces metidas dentro de una manga.']],
[57,'Mirae Land','Noeul','Relleno de obra',3,5,'ca','', 'El túnel inundado tiene menos agua que el mes pasado.',['Sacas boletos del parque. Nunca se vendió ninguno.','El carrusel suena unos segundos. Está sin corriente.','Hay un bloque de cemento con una mano marcada por debajo.']],
[45,'Conservera Bukseong','Haemu','Óxido y escamas',3,6,'va','f', 'Un delantal tiene bordado un nombre que no está en la lista de trabajadores.',['Las escamas se te pegan a los brazos y no salen con agua.','Aparece una fila de latas enterradas en orden, sin etiqueta.','La tierra huele a pescado fresco. La fábrica cerró en 1979.']],
[33,'Observatorio Byeolbit','Hanseong','Ceniza volcánica',3,7,'es','', 'El telescopio apunta al cráter, y cada mes un poco más abajo.',['La ceniza borra tus huellas cuando levantas el pie.','El hoyo está tibio y sale un hilo de humo.','En el fondo se reflejan estrellas. El cielo está nublado.']],
[44,'Faro Hanbit','Haemu','Roca con poca tierra',3,8,'et','', 'La niña de la escalera ahora cuenta los escalones hacia abajo.',['La pala saca chispas. Debajo hay roca.','Entre las rocas hay un canal hecho con cincel.','Apoyas la mano en la roca y sientes un golpe cada doce segundos.']],
[49,'Complejo Taeyang','Seori','Tierra tibia bajo concreto',4,9,'am','t', 'La torre suelta más vapor cuando se cava cerca.',['El concreto está rajado y sale aire caliente.','La tierra está más caliente que tu mano.','La tierra sube y baja. Cada vez tarda cuatro segundos.']],
[67,'Cantera Meok','Hwaro','Piedra y agua negra',4,10,'et pl','', 'De noche se oye picar piedra y la cuadrilla se va a las seis.',['El agua negra llena el hoyo y no refleja tu cara.','Las marcas de pico en la piedra están hechas desde adentro.','Se oye picar piedra debajo de ti. Te detienes y también se detiene.']],
[48,'Estación Yonggung','Seori','Arena que se derrumba',4,1,'es cu','', 'La radio está apagada desde 1979 y repite la misma hora.',['Por cada palada que sacas caen dos al hoyo.','La arena está mojada con agua dulce. El mar está a diez metros.','La radio de la estación se enciende y dice dónde estás.']],
[43,'Calabozo Milmul','Haemu','Barro de marea',5,0,'et','h', 'La marea deja barro en celdas que siguen cerradas.',['El barro se cierra antes de la segunda palada.','Sube agua por el hoyo. Faltan horas para la marea.','Hay cadenas que bajan por el hoyo. Están tirantes.']],
[66,'Cuevas Yongam','Hwaro','Basalto y arcilla roja',5,11,'va','', 'El candado de la reja es nuevo y está cerrado por dentro.',['La arcilla roja te mancha hasta los codos.','Las columnas negras están más juntas que cuando entraste.','El suelo tiene un borde redondo de barro cocido. Estás de pie sobre una vasija.']]
],
/* ---------- piezas: nombre, si se rompe con la pala, textos ---------- */
P={
cu:['Cuerda trenzada',0,['Está trenzada al revés que las demás y tiene catorce nudos.','Sale tirante. La otra punta sigue hacia abajo y tienes que cortarla.','Lleva tiras de papel. La tinta se corrió y quedaron los bordes rojos.']],
pl:['Placa con el nombre tachado',1,['La madera se deshace en las orillas. El nombre está tachado con un hierro caliente.','Tiene un nombre tachado y debajo otro, también tachado.','Por un lado tiene el nombre tachado. Por el otro, una fecha sin año.']],
ca:['Campanilla con barro',0,['La agitas y no suena. El barro de adentro está duro.','Tiene el badajo atado con pelo.','La limpias y suena una vez. No la moviste.']],
am:['Amuleto de plomo',0,['Es una lámina doblada siete veces. La capataz la quiere así, sin abrir.','Tiene un agujero con restos de hilo rojo. Estuvo colgado de un cuello.','Está tibio y te deja la mano gris.']],
es:['Espejo ciego',1,['El bronce está pulido y no te refleja.','Refleja el hoyo, las raíces y la linterna. Tú no sales.','Estaba enterrado con el lado pulido hacia abajo.']],
et:['Estaca grabada',0,['Mide lo mismo que tu brazo y tiene marcas hasta la mitad. Tardas en arrancarla.','Sale con tierra roja pegada. El agujero que deja no tiene fondo.','Cuando la sacas, el suelo baja dos dedos.']],
va:['Vasija con cera negra',1,['Está boca abajo y la cera sigue entera. Adentro se mueve un líquido.','Tiene marcas de manos en el barro, todas por dentro.','Está fría. La cera tiene la huella de un pulgar.']]},
/* ---------- restos: tipo, nombre, texto ---------- */
H=[
['h','Una costilla','Tiene un corte limpio a la mitad.'],
['h','Falanges','Cuentas nueve. Las cuentas otra vez y son diez.'],
['h','Un fémur','Es más largo que tu pierna.'],
['h','Tres vértebras','Están unidas con alambre.'],
['h','Un pedazo de cráneo','Es solo la parte de arriba. Tiene un agujero de clavo.'],
['h','Los huesos de una mano','Están cerrados alrededor de un puñado de sal.'],
['p','Un mechón de pelo','Está enredado en una raíz y mide más de un metro.'],
['p','Una trenza','Sigue atada con cinta roja. Tiras y hay más.'],
['r','Un abrigo','Lleva enterrado desde 1979 y está mojado por dentro.'],
['r','Un par de zapatos','Están con la punta hacia abajo y tienen los calcetines adentro.'],
['f','Frascos rotos','El vidrio tiene sangre oscura pegada en el fondo.'],
['f','Un frasco entero','Adentro hay un hilo rojo con nudos. Son tantos como los años que tienes.'],
['t','Tierra tibia','Late bajo la pala. Dejas de cavar y sigue.'],
['t','Barro con una mano marcada','Tiene los cinco dedos. Pones tu mano encima y calza.']],
/* ---------- síntomas ---------- */
S=[
['Zumbido','Un zumbido te tapa los oídos. Ves hablar a tu pareja y no la escuchas.'],
['Dolor de cabeza','Te duele detrás de un ojo. Cuando miras el hoyo duele más.'],
['Falta de aire','Respiras y no te alcanza. La garganta te sabe a tierra.'],
['Tobillos','La tierra se aprieta alrededor de tus tobillos. Tiras y aprieta más.'],
['Debajo de la ropa','Sientes patas que te caminan por la espalda. Te revisas y no hay bichos.'],
['Manos dormidas','Dejas de sentir los dedos. Te cortaste hace rato y te das cuenta ahora.'],
['Fiebre','Te sube la fiebre en un minuto. El barro de tus manos se seca y se parte.'],
['Mareo','El hoyo se ve más hondo de lo que es. Te asomas y pierdes el equilibrio.'],
['Dedos','Ves dedos entre las raíces. Los cuentas y uno se dobla.'],
['Una voz','Oyes a tu pareja pedir ayuda desde el fondo. Está detrás de ti.'],
['Escalones','El hoyo tiene escalones. Tu pareja dice que no los ve.'],
['Sospecha','Te convences de que tu pareja guardó una pieza y no te lo dijo. Le miras los bolsillos.'],
['Tu nombre','Tu nombre está escrito en la tierra. Lo borras con la bota y vuelve a aparecer.'],
['La linterna','La linterna alumbra hacia abajo aunque la apuntes a otro lado.']],
/* ---------- lo que solo ve tu pareja ---------- */
V=[
'Tu pareja dejó de cavar hace un rato. Su sombra sigue.',
'Tu pareja tiene tierra en la espalda, con forma de mano.',
'Tu pareja lleva varios minutos sin parpadear.',
'La cuerda que sujetas tira hacia abajo. Tu pareja está quieta.',
'Tu pareja te habla desde el hoyo y no mueve los labios.',
'Hay dos linternas encendidas en el hoyo. Bajaron con una.',
'La sombra de tu pareja no tiene la forma de su cuerpo.',
'Tu pareja tararea mientras cava. Le preguntas y dice que está en silencio.'],
/* ---------- turnos en que no sale nada ---------- */
VACIO=[
'Sale tierra, piedras y una raíz gruesa.',
'Cavas un buen rato y el hoyo solo se hace más ancho.',
'Das con una piedra grande y tienes que cavar por el lado.',
'Sacas un pedazo de plástico. No sirve.',
'Una pared del hoyo se cae y pierdes lo que avanzaste.',
'Hay lombrices y barro. Te ensucias hasta los codos.',
'La tierra está dura. En todo el turno avanzas un palmo.',
'Encuentras una lata oxidada. Está vacía.',
'Entra agua al hoyo y la sacas con un balde.',
'Crees que diste con madera. Es una raíz.',
'Te sale una ampolla en la mano y tienes que parar un rato.',
'Salen conchas rotas y arena.'],
/* ---------- posesiones: cómo se rompe, qué te pasa ---------- */
O=[
['nombre','Cuentas una infancia en esta isla, antes de 1953. Dices que te llamas de otra manera.'],
['nombre','Contestas con otra voz. Tu pareja te pregunta quién eres y te quedas pensando.'],
['nombre','Hablas de una boda en la que no estuviste. Llamas a tu pareja por un nombre que no conoces.'],
['cuerda','Quieres bajar. Cavas con las manos y te metes en el hoyo hasta la cintura.'],
['cuerda','Te sientas en el fondo del hoyo y te echas tierra sobre las piernas.'],
['cuerda','Le pides a tu pareja que baje contigo. Das un paso hacia el fondo con cada palabra.'],
['tela','Abrazas la pieza y no dejas que la toquen. La miras sin parpadear.'],
['tela','Quieres volver a enterrar la pieza. No dejas de mirarla.'],
['tela','Le hablas a la pieza en voz baja y esperas a que conteste.']],
VIA={nombre:['Decir su nombre completo','Tu pareja escuchó su nombre completo y volvió.'],cuerda:['Tirar de la cuerda','Sacaste a tu pareja del hoyo de un tirón y volvió.'],tela:['Tapar la pieza con tela','Tu pareja dejó de ver la pieza, soltó los brazos y volvió.']},
CAPA=['Tierra removida','Suelo húmedo','Capa sellada'],
TOPE=10,LONA=3,
/* de cada 100 veces que cavas en cada capa: pieza, restos, síntoma. La posesión solo sale en la capa 3. En lo que falta para 100 no sale nada */
SALE=[[5,22,18],[12,20,20],[15,15,20]];
function posee(c,p){return c===2?4+p*2:0}

/* un número fijo para cada tema y turno: borrar y publicar otra vez da lo mismo */
function suerte(t){var h=2166136261;for(var k=0;k<t.length;k++){h^=t.charCodeAt(k);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return h>>>0}
function vale(p){return(p.c>1?200:100)/(p.r?2:1)}
/* juega el tema entero. ts: [{u:0 o 1, a:acción, m:método}] */
function juega(id,z,ts){
  var E={capa:0,d:0,lona:[],pos:null,fin:'',sal:[0,0],cae:-1,t:[],hue:null,si:0,pri:0,dos:[0,0],solo:[1,1],cavo:[0,0],nombres:{},ult:0},
  peli=z[4],fav=z[6].split(' '),favr=z[7].split(' ');
  function dado(k,n,q){return suerte(id+'#'+z[0]+'#'+k+'#'+q)%n}
  function de(l,k,q){var n=dado(k,l.length,q),x=0;while(E.nombres[q+l[(n+x)%l.length]]&&x<l.length)x++;var y=l[(n+x)%l.length];E.nombres[q+y]=1;return y}
  function que(k,q){ /* qué sale en esta capa */
    var s=SALE[E.capa],n=dado(k,100,q),i=0;
    if(q==='a'&&k>7&&!E.lona.length)return'pieza'; /* quien aguanta ocho turnos sin nada, encuentra una */
    return['pieza','restos','sintoma','posesion'].filter(function(x,j){var d=i;i+=j>2?posee(E.capa,peli):s[j]+(j?0:E.capa&&peli>3?4:0);return n>=d&&n<i})[0]||'nada'}
  function pieza(k,q,pala){
    var op=E.capa===0?['cu','pl','ca','am']:E.capa===1?['cu','cu','pl','pl','ca','ca','am','am','es','et']:['es','es','et','et','va','am','pl','cu'];
    fav.forEach(function(f){if(op.indexOf(f)>-1)op=op.concat([f,f])});
    var t=op[dado(k,op.length,q+'p')],r=pala&&P[t][1];
    return{t:t,c:E.capa,r:!!r,x:de(P[t][2],k,'x')}}
  function restos(k,q){var l=H.filter(function(h){return favr[0]&&favr.indexOf(h[0])>-1});return de(l.length&&dado(k,2,q+'f')?l:H,k,'h')}
  function guarda(p,o){if(E.lona.length>=LONA){o.llena=1;return}E.lona.push(p)}
  ts.slice(0,TOPE).some(function(t,i){
    var k=i+1,o={k:k,u:t.u,a:t.a,m:t.m,sale:[],d0:E.d},sube=0;E.ult=k;E.t.push(o);
    if(E.pos){ /* hay una posesión en curso */
      var q=E.pos;
      if(t.u===q.u){o.a='tomado';o.pos=q.x[1]}
      else{
        q.n++;o.a='soltar';var v=VIA[t.m]?t.m:'';o.m=v;
        if(v===q.x[0]||q.n>1){o.libre=q.x[0];if(q.n===1)E.pri=1;else{E.dos[q.u]=1;sube=1}E.pos=null}
        else o.nolibre=1}
    }else if(t.a==='tapar'&&k>1){E.fin='sale';o.fin=1}
    else if(t.a==='enterrar'&&E.hue){o.entierra=E.hue;E.hue=null;if(E.d)E.d--;if(k===TOPE)E.honra=1}
    else{
      o.a=t.a==='bajar'&&E.capa<2?'bajar':'cavar';
      if(o.a==='bajar'){E.capa++;o.senal=z[9][E.capa]}else if(k===1)o.senal=z[9][0];
      if(o.m==='sal'&&E.sal[0]+E.sal[1]>1)o.m='manos',o.sinsal=1;
      o.m=o.m==='pala'||o.m==='sal'?o.m:'manos';
      if(o.m==='sal')E.sal[t.u]++;
      E.cavo[t.u]++;if(o.m!=='manos')E.solo[t.u]=0;
      var s=que(k,'a'),l=[s],ix=0;
      if(o.m==='pala'){var b=que(k,'b');if(b==='pieza'&&dado(k,2,'c'))b='nada';if(b==='pieza'||b==='restos'){l.push(b);if(s==='nada')l[0]=''}}
      l.forEach(function(w,j){var q='ab'[j];if(!w)return;
        if(w==='nada')return o.sale.push({q:'nada',x:de(VACIO,k,'n')});
        if(w==='pieza'){var p=pieza(k,q,o.m==='pala');guarda(p,o);o.sale.push({q:'pieza',p:p})}
        else if(w==='restos'){var h=restos(k,q);E.hue=h;o.sale.push({q:'restos',h:h});if(o.m==='manos'&&E.capa)sube=1}
        else if(w==='sintoma'){E.si++;o.sale.push({q:'sintoma',s:de(S,k,'s')});o.ve=de(V,k,'v');if(o.m!=='sal')sube=1}
        else{var p2=pieza(k,q+'z',o.m==='pala');guarda(p2,o);o.sale.push({q:'pieza',p:p2});E.pos={u:t.u,x:de(O,k,'o'),n:0};sube=1;o.sale.push({q:'posesion',x:E.pos.x})}});
      if(E.capa===2&&!sube&&o.m!=='sal'&&dado(k,100,'m')<peli*9)sube=o.mueve=1;
    }
    if(E.cae===t.u&&!o.fin&&o.a!=='soltar'&&o.a!=='tomado'){o.alu=de(S,k,'s');E.cae=-1}
    if(o.m==='sal'&&(o.a==='cavar'||o.a==='bajar'))E.cae=1-t.u;
    if(sube)E.d++;
    o.d=E.d;o.capa=E.capa;o.n=E.lona.length;
    if(E.d>=5){E.fin='cierra';E.pierde=E.lona.length?1:0;
      /* se queda con lo que más vale */
      E.lona=E.lona.slice().sort(function(a,b){return vale(b)-vale(a)}).slice(0,E.lona.length-E.pierde);o.cierra=1}
    else if(!E.fin&&k===TOPE)E.fin='tope';
    return!!E.fin});
  E.wones=E.lona.reduce(function(a,p){return a+vale(p)},0);
  return E}
/* premios del tema para el jugador u (0 o 1) */
function premios(E,u){var g=[],l=E.lona;if(!E.fin)return g;
  if(l.some(function(p){return p.t==='va'&&p.c>1&&!p.r}))g.push('Salió entera');
  if(E.pri)g.push('Tu nombre completo');
  if(E.honra)g.push('Lo dejaste donde estaba');
  if(E.d===4&&l.length>1)g.push('Fiebre de tierra');
  if(l.some(function(p){return p.t==='et'&&p.c>1}))g.push('Estaca con tierra roja');
  if(E.si>2&&E.fin!=='cierra')g.push('Espejo de bronce ciego');
  if(E.cavo[u]>3&&E.solo[u])g.push('Guante de lona');
  if(E.t.some(function(o){return o.sale.some(function(s){return s.p&&s.p.t==='va'&&s.p.r})}))g.push('Sello de cera partido');
  if(l.length>=LONA)g.push('Piedra de doltap');
  if(E.dos[u]&&E.fin!=='cierra')g.push('Campanilla sin badajo');
  return g}


/* ---------- ayudantes ---------- */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},
ETQ=/^\/t\d+(p\d+)?-((18|libre|privado|grupal|autoconclusivo|flashback|informativo|munecas)-)*fosa-/,
tag=F.tema||ETQ.test(location.pathname)&&/\[[^\]]*Fosa/.test(document.title||'[Fosa'),
ACC={cavar:'Cavar aquí',bajar:'Bajar',enterrar:'Volver a enterrar',tapar:'Tapar e irte'},MET={pala:'Pala',manos:'Manos y tela',sal:'Sal y talismán'},
/* la ayuda que sale debajo de cada botón */
AYU={cavar:'Sigues cavando a la misma profundidad.',bajar:'Cavas más hondo: es más fácil encontrar piezas, y también más peligroso. Después no puedes volver a subir.',enterrar:'Devuelves los últimos restos que salieron y el dongti baja 1.',tapar:'Se termina el tema y te llevas las piezas.',pala:'Buscas dos veces en el mismo turno, pero lo delicado se rompe.',manos:'Buscas una vez y no rompes nada. Si tocas restos, el dongti sube 1.',sal:'En este turno el dongti no sube, salvo si te poseen. En el mensaje que sigue, tu pareja ve cosas que no están.',nombre:'Sirve si habla de otra vida.',cuerda:'Sirve si quiere bajar más.',tela:'Sirve si no suelta la pieza.'},
RES={h:['Huesos','Costillas, un fémur o una mano cerrada.'],p:['Pelo','Un mechón largo o una trenza.'],r:['Ropa','Un abrigo o un par de zapatos, mojados.'],f:['Frascos','Con sangre pegada o con un hilo rojo adentro.'],t:['Tierra','Tierra que late o barro con una mano marcada.']},
/* dónde sale cada pieza */
DON={cu:'Sale en todas las capas.',pl:'Sale en todas las capas.',ca:'Sale en la capa 1 y en la 2.',am:'Sale en todas las capas.',es:'Sale en la capa 2 y en la 3.',et:'Sale en la capa 2 y en la 3.',va:'Solo sale en la capa 3.'},
IC={sondeo:'a',excavar:'b',reglas:'c',registro:'d',premios:'e',c1:'f',c2:'g',c3:'h',cavar:'i',bajar:'j',enterrar:'k',tapar:'l',pala:'m',manos:'n',sal:'o',nombre:'p',cuerda:'q',tela:'r',pieza:'s',restos:'t',sintoma:'u',posesion:'v',ve:'w',dongti:'x',marca:'y',pareja:'z',solo:'A',turno:'B',tope:'C',no:'D',muerte:'E',editar:'F',entrega:'G',otro:'H',wones:'I',suelo:'J',peligro:'K',rumor:'L',lugar:'M',aviso:'N',doltap:'O',notocar:'P',activas:'Q',espera:'R',lona:'S',nada:'T'};
if(tag)window.mokN=1; /* apaga búsquedas, cazas y hallazgos: lo lee el módulo de las apariciones */
if(CSS!=='no'){if(document.readyState==='loading')document.write('<link rel="stylesheet" href="'+CSS+'">');else document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="'+CSS+'">')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function llano(x){return(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function mismo(a,b){a=llano(a);return!!a&&a===llano(b)}
/* lo que se encuentra lleva su dibujo; lo demás, su ícono */
function ic(n){var d=P[n]?llano(P[n][0]).replace(/ /g,'-'):RES[n]&&llano(RES[n][0]);return d?'<img class="fo-ob" src="'+IMG+'fosa/'+d+'.webp" alt="">':'<i data-i="'+IC[n]+'"></i>'}
function fila(i,t,p,c){return'<div class="fo-f '+(c||'')+'">'+ic(i)+'<b>'+t+'</b>'+p+'</div>'}
/* una cosa encontrada, con su dibujo grande */
function cosa(t,l,n,p){return'<div class="fo-f ob">'+ic(t)+'<small>'+l+'</small><b>'+n+'</b><p>'+p+'</p></div>'}
function medida(d,l){for(var s='',i=0;i<LONA;i++)s+='<s'+(l[i]?' title="'+esc(dijo(l[i]))+'">'+ic(l[i].t):'>')+'</s>';return'<div class="fo-gt"><b class="h">Dongti '+d+' de 5</b>'+marcas(d,5)+'<b class="h">Piezas guardadas, '+l.length+' de '+LONA+'</b><div class="fo-ln">'+s+'</div></div>'}
/* la tarjeta de un turno */
function ficha(k,ca,n,a,h,d,l){return caja('<div class="fo-tn"><b class="h">Turno</b><s class="fo-nu">'+k+'</s>'+ic('c'+(ca+1))+'<b class="h">'+CAPA[ca]+'</b></div><div><h4>'+esc(n)+'<small>'+a+'</small></h4>'+h+'</div>'+medida(d,l),'tu')}
/* las otras páginas de un tema: desde qué mensaje empieza cada una */
function paginas(id,d,aqui){var p=aqui,u=aqui,l=[];$$('a[href*="/t'+id+'p"]',d).forEach(function(a){var n=+(a.getAttribute('href').match(/\/t\d+p(\d+)/)||[0,0])[1];if(n){p=p?Math.min(p,n):n;u=Math.max(u,n)}});for(var s=0;p&&s<=u;s+=p)if(s!==aqui)l.push(s);return l}
function trae(id,s,f){fetch('/t'+id+(s?'p'+s:'')+'-').then(function(r){return r.text()}).then(function(t){f(new DOMParser().parseFromString(t,'text/html'))}).catch(function(){f(null)})}
function caja(h,c){var t=document.createElement('div');t.className='fo-t '+(c||'');t.innerHTML=h;return t}
function numero(u){return+((u||'').match(/\/t(\d+)/)||[0,0])[1]}
function nombres(s){var p=(s||'').split('+');return[(p[0]||'').trim(),(p[1]||'').trim()]}
function zona(x){return Z.filter(function(z){return mismo(z[1],x)})[0]}
function marcas(n,t){for(var s='<s class="fo-pe">',i=1;i<=t;i++)s+='<i'+(i<=n?' class="on"':'')+'></i>';return s+'</s>'}
function cuantas(n){return n+(n===1?' pieza':' piezas')}
function fin(t){return/es|am/.test(t)?'o':'a'}
function dijo(p){return P[p.t][0]+(p.c>1?' sellad'+fin(p.t):'')+(p.r?' rot'+fin(p.t):'')}
function junta(l){var o=[],c={};l.forEach(function(x){if(!c[x])o.push(x);c[x]=(c[x]||0)+1});return o.map(function(x){return c[x]>1?x+' x'+c[x]:x}).join(', ')}
/* lee «Estaca grabada sellada, Cuerda trenzada x2» */
function piezas(s){var l=[];(s||'').split(',').forEach(function(x){var n=+(x.trim().match(/ x(\d+)$/)||[0,1])[1],k=llano(x),t=Object.keys(P).filter(function(t){return k.indexOf(llano(P[t][0]))>-1})[0];while(t&&n-->0&&l.length<LONA)l.push({t:t,c:/ sellad[oa]\b/.test(k)?2:1,r:/ rot[oa]\b/.test(k)})});return l}
function suma(l){return l.reduce(function(a,p){return a+vale(p)},0)}
function foto(w){return IMG+w[0]+'/'+llano(w[1]).replace(/ /g,'-')+'.webp'}
function premio(x,q){var w=W.filter(function(w){return mismo(w[1],x.replace(/\(.*/,''))})[0];return w?'<span'+(q?' data-g="'+q+'"':'')+'><img src="'+foto(w)+'" alt="">'+esc(x)+'</span>':''}
function editor(){var a=$('#quickreply textarea[name=message]')||$('form textarea[name=message]'),i;if(!a)return null;try{i=jQuery(a).sceditor('instance')}catch(e){}return{a:a,lee:function(){return i&&i.val?i.val():a.value},pon:function(t){if(i&&i.val)i.val(t);else a.value=t}}}
function copia(t,av){var no=function(){av.textContent='No se pudo copiar. Selecciona el código y cópialo a mano.'};if(!navigator.clipboard)return no();navigator.clipboard.writeText(t).then(function(){av.textContent='Copiado. Pégalo en tu respuesta.'},no)}
function escribe(t,av){var e=editor();if(!e)return copia(t,av);e.pon(t);(e.a.closest('section,form')||e.a).scrollIntoView({behavior:'smooth',block:'center'});av.textContent='Ya está escrito en tu respuesta, más abajo. Envíalo sin cambiar nada.'}
function guarda(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch(e){return''}}
function prende(l,b){l.forEach(function(x){x.classList.toggle('on',x===b)})}

/* ================= EL TEMA ================= */
/* la elección de un mensaje; también la saca del texto */
function lee(a){var re=/TURNO\s*\|\s*(cavar|bajar|enterrar|tapar|soltar)\s*(?:\|\s*(pala|manos|sal|nombre|cuerda|tela)?)?/i,w=document.createTreeWalker($('.content',a)||a,NodeFilter.SHOW_TEXT),r=null,n;
  while(n=w.nextNode())if(re.test(n.nodeValue)&&!n.parentNode.closest('blockquote')){r=n.nodeValue.match(re);n.nodeValue=n.nodeValue.replace(re,'')}
  return{a:r?r[1].toLowerCase():'cavar',m:r&&r[2]?r[2].toLowerCase():'manos'}}
function tema(){
  /* si el tema tiene más de una página, primero se leen las otras */
  var id=F.tema||numero(location.pathname),aqui=+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1],l=paginas(id,document,aqui),v={};v[aqui]=$$('article.ep');
  (function otra(){if(!l.length)return turnos(id,Object.keys(v).map(Number).sort(function(a,b){return a-b}).reduce(function(a,s){return a.concat(v[s])},[]),v[aqui][0]);
    var s=l.shift();trae(id,s,function(d){if(d)v[s]=$$('article.ep',d);setTimeout(otra,l.length?800:0)})})()}
function turnos(id,arts,prim){
  var fo=F.foro||+((($('script[type="application/ld+json"]')||{}).textContent||'').match(/\/f\d+-/g)||['']).pop().replace(/\D/g,''),z=Z.filter(function(x){return x[0]===fo})[0],
  ud=window._userdata||{},yo=+ud.user_id||0,ge=[],ts=[],ar=[],ult=-1,ed=0;
  if(!arts[0])return;
  function antes(x,a){a.parentNode.insertBefore(x,a)}
  function despues(x,a){a.parentNode.insertBefore(x,a.nextSibling)}
  if(!z)return antes(caja(fila('lugar','Este lugar no es del evento','Solo se puede cavar en los catorce lugares de la Mesa de Sondeo. Pide que muevan tu tema a uno de ellos.')),prim);
  arts.forEach(function(a){var e=$('.ep-nom a[href^="/u"]',a),u=e&&+(e.getAttribute('href').match(/\d+/)||[])[0],x=lee(a),k=ge.map(function(g){return g.u}).indexOf(u);
    if(!u)return;if(k<0&&ge.length>1)return ar.push([a,-1]);
    if(k<0){ge.push({u:u,n:e.textContent.trim()});k=ge.length-1}
    if(k===ult||ts.length>=TOPE)return ar.push([a,0]);
    ult=k;if(/Última edición por/.test(a.textContent))ed++;
    ts.push(ts.length?{u:k,a:x.a,m:x.m}:{u:k,a:'cavar',m:'manos'});ar.push([a,ts.length])});
  var E=juega(id,z,ts),soy=ge.map(function(g){return g.u}).indexOf(yo),N=[ge[0]?ge[0].n:'',ge[1]?ge[1].n:'Tu pareja'],lo=[],ultima=arts[arts.length-1];
  ar.forEach(function(q){var o=q[1]&&E.t[q[1]-1],h='',x=function(i,t,p,c){h+=fila(i,t,p,c)};
    if(q[1]<0)despues(caja(fila('no','Este mensaje no cuenta','En este tema solo juegan '+esc(N[0])+' y '+esc(N[1])+'. Si falta tu turno porque otra persona publicó antes que tú, pide al staff que borre ese mensaje.')),q[0]);
    if(!q[1]&&!E.fin&&ts.length<TOPE)despues(caja(fila('turno','Este mensaje no cuenta como turno','Publicaste dos veces seguidas. Ahora le toca a tu pareja.')),q[0]);
    if(!o)return;
    if(o.senal)x('c'+(o.capa+1),CAPA[o.capa],o.senal);
    o.sale.forEach(function(s){
      if(s.q==='pieza'){if(lo.length<LONA)lo.push(s.p);h+=cosa(s.p.t,'Encontraste una pieza',P[s.p.t][0]+(s.p.r?', rot'+fin(s.p.t):''),s.p.x+(s.p.r?' Se rompió con la pala.':'')+' <em>Vale '+vale(s.p)+' wones.</em>')}
      else if(s.q==='restos')h+=cosa(s.h[0],'Encontraste restos, no se venden',s.h[1],s.h[2]+(o.m==='manos'&&o.capa?' <em>Los tocaste con las manos: el dongti sube 1.</em>':''));
      else if(s.q==='nada')x('nada','No encontraste nada',s.x);
      else if(s.q==='sintoma')x('sintoma',s.s[0],s.s[1]+(o.m==='sal'?' <em>Por la sal, el dongti no sube.</em>':' <em>El dongti sube 1.</em>'));
      else x('posesion','Te poseyeron',s.x[1]+' <em>El dongti sube 1. En el mensaje que sigue, tu pareja te tiene que salvar.</em>','g')});
    if(o.llena)x('lona','Ya no caben más piezas','La última se queda en el hoyo.');
    if(o.mueve)x('peligro','La tierra se movió','Se cerró un poco alrededor de ti. <em>El dongti sube 1.</em>');
    if(o.a==='tomado')x('posesion','Te siguen poseyendo',o.pos,'g');
    if(o.a==='soltar'){var v=VIA[o.libre||o.m];x(o.libre||(v?o.m:'espera'),v?v[0]:'No elegiste cómo salvarle',o.libre?v[1]+(o.d>o.d0?' <em>Costó dos intentos: el dongti sube 1.</em>':' Lo lograste al primer intento.'):'No funcionó. Tu pareja sigue así un mensaje más.','g')}
    if(o.entierra)x('enterrar','Volviste a enterrar','Devolviste esto: '+o.entierra[1].toLowerCase()+'. '+(o.d<o.d0?'<em>El dongti baja 1.</em>':'El dongti ya estaba en 0.'));
    if(o.alu)x('sal',o.alu[0],o.alu[1]+' Lo ves por la sal que usó tu pareja. El dongti no sube.');
    if(o.sinsal)x('sal','Se acabó la sal','Ya se usó dos veces. Este turno fue con manos y tela.');
    if(o.cierra){lo=E.lona;x('dongti','La tierra se cerró','El dongti llegó a 5 y se acabó el tema. '+(E.pierde?'Pierdes una pieza, y tú':'Tú')+' y tu pareja bajan 10 % de Cordura.','g')}
    if(o.fin)x('tapar','Tapaste el hoyo','Se terminó el tema. Te llevas '+cuantas(lo.length)+'.');
    if(o.ve&&soy>-1)x('ve',soy===o.u?'Tu pareja leyó un detalle':'Solo lo lees tú',soy===o.u?'Le salió en su pantalla. Pregúntale en el rol qué vio.':o.ve+' Decide si se lo cuentas.','g');
    despues(ultima=ficha(o.k,o.capa,N[o.u],o.a==='soltar'?'Salva a su pareja':ACC[o.a]?ACC[o.a]+(MET[o.m]&&(o.a==='cavar'||o.a==='bajar')?', '+MET[o.m].toLowerCase():''):'',h,o.d,lo.slice()),q[0])});
  antes(caja('<div class="fo-su2" style="--k:'+z[5]+'"></div><div><h3>'+z[1]+'</h3>'+z[2]+', peligro '+z[4]+' de 5. '+z[3]+'.<br>'+(E.fin?'La excavación terminó.':'Turno '+E.ult+' de '+TOPE+'. '+(E.pos?'Poseyeron a '+esc(N[E.pos.u])+'.':'Si cavas tú, tu pareja sujeta la cuerda.'))+'</div>'+medida(E.d,E.lona),'tu ca'),prim);
  if(E.fin)return final();
  /* la caja para elegir, encima de la respuesta rápida */
  var e=editor(),mio=soy<0?1:soy,A='cavar',M='manos',c,s=!!E.pos;
  if(!yo||!e||soy<0&&ge.length>1)return;
  if(ult===mio)c=caja(fila('espera','Le toca a tu pareja','Espera a que publique. Después te toca a ti.'));
  else if(s&&E.pos.u===mio)c=caja(fila('posesion','Te poseyeron',E.pos.x[1]+' Escríbelo en tu rol. En este turno no eliges nada: tu pareja tiene que salvarte.'));
  else{
    var bo=function(g,l,on){return'<div class="fo-ch" data-g="'+g+'">'+l.map(function(o){return'<button type="button" data-v="'+o[0]+'"'+(o[0]===on?' class="on"':'')+'>'+ic(o[0])+o[1]+'</button>'}).join('')+'</div>'},quedan=TOPE-ts.length;
    if(s){A='soltar';M='nombre'}
    c=caja('<div><h3>'+(s?'Salva a tu pareja':'Tu turno')+'</h3>'+(soy<0?'<em>Este turno es para la pareja de '+esc(N[0])+'. Si no eres tú, no publiques en este tema.</em><br>':'')+(s?'A tu pareja le pasa esto: «'+E.pos.x[1]+'» Elige una de estas tres formas y escríbela en tu rol.':(quedan===1?'Es el último turno. ':'Quedan '+quedan+' turnos. ')+'Primero elige, después escribe tu rol y envíalo.')+(s?bo('m',Object.keys(VIA).map(function(k){return[k,VIA[k][0]]}),M):bo('a',Object.keys(ACC).filter(function(k){return(k!=='bajar'||E.capa<2)&&(k!=='enterrar'||E.hue)}).map(function(k){return[k,k==='bajar'?'Bajar a '+CAPA[E.capa+1]:ACC[k]]}),A)+bo('m',Object.keys(MET).filter(function(k){return k!=='sal'||E.sal[0]+E.sal[1]<2}).map(function(k){return[k,MET[k]]}),M))+'<p class="fo-ay"></p><p class="fo-ms2"></p></div>');
    var ayuda=function(){$('.fo-ay',c).textContent=AYU[A]?AYU[A]+(/enterrar|tapar/.test(A)?'':' '+AYU[M]):AYU[M]};ayuda();
    var pon=function(){e.pon(e.lee().replace(/\s*TURNO \|[^\n\[<]*\s*$/,'')+'\n\nTURNO | '+A+(/enterrar|tapar/.test(A)?'':' | '+M));$('.fo-ms2',c).textContent='Listo: tu elección ya está al final de tu respuesta. Escribe tu rol encima de esa línea.'};
    $$('button',c).forEach(function(b){b.onclick=function(){prende($$('button',b.parentNode),b);if(b.parentNode.dataset.g==='m')M=b.dataset.v;else{A=b.dataset.v;$('[data-g=m]',c).hidden=/enterrar|tapar/.test(A)}ayuda();pon()}});
    if(e.a.form)e.a.form.addEventListener('submit',function(){if(!/TURNO \|/.test(e.lee()))pon()},true)}
  antes(c,e.a.closest('#quickreply')||e.a.closest('form'));
  function final(){
    var g=[premios(E,0),premios(E,1)],l=E.lona,los=function(a,b,n){return a.filter(function(x){return b.indexOf(x)<0}).map(function(x){return x+' ('+n+')'})},
    todos=g[0].filter(function(x){return g[1].indexOf(x)>-1}).concat(los(g[0],g[1],N[0]),los(g[1],g[0],N[1])),
    lin='ENTREGA | '+N[0]+' + '+N[1]+' | '+z[1]+' | '+location.origin+location.pathname.replace(/^(\/t\d+-).*/,'$1')+' | '+junta(l.map(dijo))+' | '+(todos.join(', ')||'sin premios'),
    t=caja(ic('entrega')+'<div><h3>'+(l.length?'Cobras '+E.wones+' wones':'No sacaste piezas')+'</h3>'+(l.length?junta(l.map(dijo))+'. Tu pareja cobra lo mismo.':'Esta vez no cobras: la capataz solo paga por piezas.')+'<div class="fo-gn">'+(soy>-1?g[soy]:todos).map(function(x){return premio(x)}).join('')+'</div>'+(l.length?'<div class="fo-bo"><a class="fo-b" href="/t'+ACT+'-">Llevar las piezas a la capataz</a><button type="button" class="fo-b s">Copiar la entrega</button></div><p class="fo-ms2">Toca el botón rojo y envía lo que sale escrito. Lo hace uno solo de los dos.</p>':'')+(+ud.user_level>0?'<small>Solo lo ve el staff: '+(ed?ed+' mensajes editados, revisa si cambiaron su turno.':'ningún mensaje editado.')+(E.fin==='cierra'?' Falta bajar 10 % de Cordura a los dos.':'')+'</small>':'')+'</div>','fi');
    despues(t,ultima);if(!l.length)return;
    $('a.fo-b',t).onclick=function(){guarda('fosa-e',lin)};$('button',t).onclick=function(){copia(lin,$('.fo-ms2',t))}}
}

/* ================= LA PÁGINA DEL EVENTO ================= */
function linea(d){var p=d.textContent.replace(/\s+/g,' ').trim().split('|').map(function(x){return x.trim()}),a=$('a[href]',d);return/^(PAREJA|SOLO|UNIDOS|ENTREGA)$/.test(p[0])&&p[1]?{q:p[0],p:p,u:a?a.href:p[3]||''}:null}
function lineas(c){return c.innerHTML.split(/<br\s*\/?>|<\/(?:div|p)>/i).map(function(h){var d=document.createElement('div');d.innerHTML=h;return d})}
/* lee las respuestas de este tema, de a una página y con pausa. Las páginas llenas se guardan diez minutos;
   la última se lee siempre, porque le siguen llegando mensajes, y el staff las lee todas */
function libro(){var k='fosa-r'+ACT,jefe=+(window._userdata||{}).user_level>0,g={},pg=[],aqui=+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1];try{g=JSON.parse(guarda(k)||'{}')}catch(e){}
  function mira(d,s){var l=[];$$('article.ep',d).forEach(function(p){var c=$('.content',p);if(c&&!$('.fosa',p))lineas(c).forEach(function(x){if(x=linea(x)){x.k=p.id;l.push(x)}})});
    var ll=0;paginas(ACT,d,s).forEach(function(n){if(pg.indexOf(n)<0)pg.push(n);if(n>s)ll=1});g[s]={t:Date.now(),l:l,ll:ll};guarda(k,JSON.stringify(g))}
  mira(document,aqui);
  return{todas:function(f){var v={};Object.keys(g).map(Number).sort(function(a,b){return a-b}).forEach(function(s){if(s===aqui||pg.indexOf(s)>-1)g[s].l.forEach(function(r){if(!v[r.k+r.q]){v[r.k+r.q]=1;f(r)}})})},
  sigue:function(f){var vi={};vi[aqui]=1;
    (function otra(){var n=pg.filter(function(s){return!vi[s]&&(jefe||!g[s]||!g[s].ll||Date.now()-g[s].t>6e5)}).sort(function(a,b){return a-b})[0];if(n===undefined)return;vi[n]=1;trae(ACT,n,function(d){if(d&&$('article.ep',d))mira(d,n);f();setTimeout(otra,1500)})})()}}}
function pagina(c){
  var ud=window._userdata||{},jefe=+ud.user_level>0,zi=8,ca=0,me='manos',zl=$('.fo-zl',c),ct=$('.fo-ct',c),mr=$('.fo-mr',c),
  AVI=['Hay poco peligro, pero aquí casi no salen piezas.','Salen algunas piezas. Si tocas restos, te enfermas más.','Es donde salen más piezas, y valen el doble. Aquí te pueden poseer.'];
  /* Mesa de Sondeo */
  zl.innerHTML=Z.map(function(z,i){return'<button type="button" data-v="'+i+'"><b>'+z[1]+'</b><small>'+z[2]+'</small>'+marcas(z[4],5)+'</button>'}).join('');
  ct.innerHTML=CAPA.map(function(n,i){return'<button type="button" data-v="'+i+'"><span>'+ic('c'+(i+1))+(i+1)+'. '+n+'</span></button>'}).join('')+'<i></i>';
  mr.innerHTML='<div></div><div class="fo-ch">'+Object.keys(MET).map(function(k){return'<button type="button" data-v="'+k+'">'+ic(k)+MET[k]+'</button>'}).join('')+'</div><p></p><div class="fo-bo"><button type="button" class="fo-b">Inscribirme en este lugar</button><a class="fo-b s">Rolea aquí</a></div>';
  function mesa(){var z=Z[zi],s=SALE[ca],pi=s[0]+(ca&&z[4]>3?4:0),po=posee(ca,z[4]),B=[['pieza','Piezas',pi],['restos','Restos',s[1]],['sintoma','Síntomas',s[2]],['posesion','Posesión',po],['nada','Nada',100-pi-s[1]-s[2]-po]].filter(function(b){return b[2]});
    c.style.setProperty('--k',z[5]);ct.style.setProperty('--c',ca);
    prende($$('button',zl),$('[data-v="'+zi+'"]',zl));prende($$('button',ct),$('[data-v="'+ca+'"]',ct));prende($$('.fo-ch button',mr),$('[data-v='+me+']',mr));
    mr.firstChild.innerHTML='<h4>'+z[1]+marcas(z[4],5)+'</h4><div class="fo-g2">'+fila('suelo','Suelo',z[3])+fila(z[6].split(' ')[0],'Sale más',z[6].split(' ').map(function(t){return P[t][0]}).join(', '))+'</div>'+fila('rumor','Rumor',z[8])+fila('c'+(ca+1),CAPA[ca],z[9][ca]+' '+AVI[ca],'g')+'<div class="fo-ba">'+B.map(function(b){return'<div style="flex:'+b[2]+'" class="'+b[0]+'">'+ic(b[0])+'<s>'+b[2]+' %</s>'+b[1]+'</div>'}).join('')+'</div>';
    $('p',mr).textContent=AYU[me];$('a',mr).href='/f'+z[0]+'-'+llano(z[1]).replace(/ /g,'-');$('.fo-zn',c).textContent=z[1]+', '+z[2];codigo()}
  $$('button',zl).forEach(function(b){b.onclick=function(){zi=+b.dataset.v;mesa()}});
  $$('button',ct).forEach(function(b){b.onclick=function(){ca=+b.dataset.v;mesa()}});
  $$('.fo-ch button',mr).forEach(function(b){b.onclick=function(){me=b.dataset.v;mesa()}});
  /* lo que se puede encontrar, y un turno de ejemplo */
  $('.fo-co',c).innerHTML=Object.keys(P).map(function(t){return'<li>'+ic(t)+'<div><b>'+P[t][0]+'</b>'+DON[t]+(P[t][1]?' <em>Con la pala se rompe.</em>':'')+'</div></li>'}).join('')+$('.fo-co',c).innerHTML;
  $('.fo-rs',c).innerHTML=Object.keys(RES).map(function(t){return'<li>'+ic(t)+'<div><b>'+RES[t][0]+'</b>'+RES[t][1]+'</div></li>'}).join('');
  $('.fo-ej',c).appendChild(ficha(6,1,'Kim Da Hye','Cavar aquí, pala',cosa('ca','Encontraste una pieza',P.ca[0],P.ca[2][0]+' <em>Vale 100 wones.</em>')+cosa('h','Encontraste restos, no se venden',H[0][1],H[0][2]),1,[{t:'ca'}]));
  /* premios */
  $('.fo-pr',c).innerHTML=W.map(function(w){return'<li><img src="'+foto(w)+'" alt="" width="80" height="80"><div><small>'+{c:'Condecoración',h:'Hazaña',r:'Recuerdo'}[w[0][0]]+'</small><b>'+w[1]+'</b>'+w[2]+(w[3]?'<em>'+w[3]+'</em>':'')+'</div></li>'}).join('');
  /* inscripción y entrega: un solo formulario */
  var f=$('.fo-in',c),q='PAREJA',av=$('.fo-ms2',f),R={par:[],solo:[]};
  function v(n){return $('[name='+n+']',f).value.replace(/[|+]/g,' ').trim()}
  function codigo(){var z=Z[zi][1],t=q==='SOLO'?'SOLO | '+(v('a')||'Tu personaje')+' | '+z:q+' | '+(v('a')||'Tu personaje')+' + '+(v('b')||'Tu pareja')+' | '+z+' | '+(v('u')||'enlace del tema')+(q==='ENTREGA'?' | '+(v('p')||'piezas'):'');$('.fo-cd',f).textContent=t;av.textContent='';return t}
  function falta(){var u=v('u');if(!v('a'))return'Falta el nombre de tu personaje.';
    if(q==='SOLO')return R.solo.some(function(y){return mismo(y.p[1],v('a'))})?'Ya estás en la lista de espera.':'';
    if(!v('b')||mismo(v('a'),v('b')))return'Falta el nombre de tu pareja.';
    if(!numero(u)||u.indexOf('//'+location.host+'/')<0)return'Falta el enlace de tu tema. Ábrelo, copia la dirección completa y pégala aquí.';
    if(q==='ENTREGA')return piezas(v('p')).length?'':'Faltan las piezas. Cópialas de la última tarjeta de tu tema.';
    if(!ETQ.test(u.replace(/^https?:\/\/[^\/]+/,'')))return'Ese enlace no tiene la etiqueta «Fosa». Edita el primer mensaje de tu tema, márcala y copia el enlace otra vez.';
    return R.par.some(function(y){return numero(y.u)===numero(u)})?'Ese tema ya está inscrito.':''}
  function modo(b){q=b.dataset.v;prende($$('.fo-ch button',f),b);$$('[data-q]',f).forEach(function(x){x.hidden=x.dataset.q.indexOf(q)<0});codigo()}
  $$('.fo-ch button',f).forEach(function(b){b.onclick=function(){modo(b)}});
  $$('input',f).forEach(function(i){i.oninput=codigo});
  $$('[data-h]',f).forEach(function(b){b.onclick=function(){var t=codigo(),x=falta();if(x)av.textContent=x;else(b.dataset.h==='pon'?escribe:copia)(t,av)}});
  $('button.fo-b',mr).onclick=function(){f.scrollIntoView({behavior:'smooth',block:'center'})};
  if(+ud.user_id>0)$('[name=a]',f).value=ud.username||'';
  modo($('.fo-ch button',f));mesa();
  /* entrega que viene de un tema */
  var lleva=guarda('fosa-e');
  if(/^ENTREGA \| /.test(lleva)){var w=caja(fila('entrega','Tu entrega ya está lista. Toca el botón rojo y envíala',esc(lleva.split(' | ')[4]))+'<div class="fo-bo"><button type="button" class="fo-b">Escribir la entrega</button><button type="button" class="fo-b s">Descartar</button></div><p class="fo-ms2"></p>','ll');
    $$('button',w)[0].onclick=function(){escribe(lleva,$('.fo-ms2',w));guarda('fosa-e','')};$$('button',w)[1].onclick=function(){w.remove();guarda('fosa-e','')};f.parentNode.parentNode.insertBefore(w,f.parentNode)}
  /* las respuestas se convierten en tarjetas */
  function tarjeta(d){var x=nombres(d.p[1]),z=zona(d.p[2]),y=esc(x[0])+(x[1]?' y '+esc(x[1]):''),h='',i;
    if(d.q==='SOLO'){i='solo';h='Esperas pareja para ir a '+esc(d.p[2]||'cualquier lugar')+'. En una semana, la administración te dice aquí con quién vas.'}
    else if(!x[1])return null;
    else if(d.q==='UNIDOS'){i='cuerda';h='Ya tienes pareja. Elige un lugar con ella, abre el tema ahí con la etiqueta «Fosa» e inscríbelo aquí.'}
    else if(!z)return null;
    else if(d.q==='PAREJA'){i='pareja';h='Tema inscrito en '+z[1]+', '+z[2]+'. Peligro '+z[4]+' de 5.'}
    else{var l=piezas(d.p[4]);i='entrega';h='Entregaste '+cuantas(l.length)+' de '+z[1]+': '+esc(junta(l.map(dijo)))+'. Cobras '+suma(l)+' wones, y tu pareja lo mismo.<br><em>«'+(l.length<2?'Esto sirve para una esquina.':l.length<3?'Con esto levanto un muro. No preguntes cuál.':'Hoy no se me mueve ninguna casa.')+'»</em><div class="fo-gn" data-e="'+esc(d.k||'')+'">'+(d.p[5]||'').split(',').filter(function(x){return!/manos de|tres hoyos/i.test(x)}).map(function(x){return premio(x.trim())}).join('')+'</div>'}
    return caja(ic(i)+'<div><h4>'+y+'</h4>'+h+'</div>'+(numero(d.u)?'<a class="fo-b" href="'+esc(d.u)+'">Ver el tema</a>':''),'re')}
  var L=libro();
  $$('article.ep').forEach(function(p){var k=$('.content',p),hay=0;if(!k||$('.fosa',p))return;var rol=0,l=lineas(k).map(function(d){var x=linea(d),t;if(x){x.k=p.id;t=tarjeta(x)}if(t)hay=1;else if(d.textContent.trim()||$('img',d))rol=1;return t||d});if(!hay)return;if(!rol)p.classList.add('fo-u');k.innerHTML='';l.forEach(function(d){if(d.className||d.textContent.trim()||$('img',d))k.appendChild(d)})});
  /* registro */
  var une=[];
  function registro(){
    var par=[],solo=[],uni=[],ent=[],tot=0,por={};
    L.todas(function(x){var n=nombres(x.p[1]),otro=function(y){return!nombres(y.p[1]).some(function(w){return mismo(w,n[0])||mismo(w,n[1])})},igual=function(y){return numero(y.u)===numero(x.u)};
      solo=solo.filter(otro);if(x.q==='SOLO')return solo.push(x);if(!n[1])return;
      if(x.q==='UNIDOS')return uni=uni.filter(otro).concat(x);
      if(!zona(x.p[2])||!numero(x.u))return;
      if(x.q==='PAREJA'){uni=uni.filter(otro);par=par.filter(function(y){return!igual(y)}).concat(x);return}
      if(ent.some(igual))return;ent.push(x);x.l=piezas(x.p[4]);tot+=x.l.length;
      /* la condecoración y Tres hoyos dependen de todas tus entregas */
      n.forEach(function(w){var q=por[llano(w)]=por[llano(w)]||{n:0,z:{}},a=q.n,b=Object.keys(q.z).length;q.n+=x.l.length;if(x.l.length)q.z[x.p[2]]=1;
        [a<2&&q.n>1&&'Manos de tierra',b<3&&Object.keys(q.z).length>2&&'Tres hoyos'].forEach(function(y){if(y)$$('.fo-gn[data-e="'+x.k+'"]').forEach(function(g){var id=llano(y+w);if(!$('[data-g="'+id+'"]',g))g.insertAdjacentHTML('afterbegin',premio(y+' ('+w+')',id))})})})});
    R={par:par,solo:solo};var hay=par.length+solo.length+uni.length+ent.length,tem=par.concat(ent.filter(function(x){return!par.some(function(y){return numero(y.u)===numero(x.u)})}));
    $$('.au',c).forEach(function(x){x.remove()});$$('.ej',c).forEach(function(x){x.hidden=!!hay});
    function pon(s,l,f,no){if(hay)$(s,c).insertAdjacentHTML('afterbegin',l.map(f).join('')||(no?'<li class="au">'+no+'</li>':''))}
    function y2(x){return esc(nombres(x.p[1]).join(' y '))}
    pon('.fo-ac',tem.reverse(),function(x){var e=ent.filter(function(y){return numero(y.u)===numero(x.u)})[0];return'<li class="au"><b>'+y2(x)+'</b><span>'+esc(x.p[2])+'</span><em'+(e?' class="on">Entregó '+cuantas(e.l.length):'>Cavando')+'</em><a class="fo-b s" href="'+esc(x.u)+'">Ver el tema</a></li>'},'Todavía no hay temas inscritos.');
    pon('.fo-sl',solo,function(x){return'<li class="au" data-n="'+esc(x.p[1])+'"><b>'+esc(x.p[1])+'</b><span>'+(x.p[2]&&!/cualquier/i.test(x.p[2])?'Quiere ir a '+esc(x.p[2]):'Va a cualquier lugar')+'</span></li>'},'Ahora no hay personajes esperando.');
    $('.fo-un',c).hidden=!uni.length;pon('.fo-un ul',uni,function(x){return'<li class="au"><b>'+y2(x)+'</b></li>'},'');
    $$('.fo-ca h4 s',c).forEach(function(x,i){x.textContent=[tem,solo][i].length});
    $('.fo-pi .fo-nu',c).textContent=tot;c.style.setProperty('--lleva',tot?Math.min(1,.1+tot/METAS[2]):0);
    $('.fo-av',c).innerHTML=METAS.map(function(m,i){var si=tot>=m;return'<li'+(si?' class="on"':'')+'>'+ic('aviso')+'<b>'+(si||jefe?AVISOS[i][0]:'Aviso para la isla')+'</b>'+(si||jefe?AVISOS[i][1]:'Se publica al juntar '+m+' piezas.')+(jefe?'<button type="button" class="fo-b s">Copiar aviso de las '+m+'</button><small class="fo-ms2"></small>':'')+'</li>'}).join('');
    $$('.fo-av button',c).forEach(function(b,i){b.onclick=function(){copia(AVISOS[i].join('\n\n'),b.nextSibling)}});
    if(!jefe)return;
    var st=$('.fo-st',c);une=[];st.innerHTML='<b class="h">Solo para el staff</b><small>Toca dos nombres de la lista y después el botón. Se escribe un mensaje que los une: envíalo. Para borrar una inscripción, borra su respuesta.</small><button type="button" class="fo-b">Unir a estos dos</button><small class="fo-ms2"></small>';
    $$('.fo-sl [data-n]',c).forEach(function(l){l.onclick=function(){var i=une.indexOf(l);if(i>-1)une.splice(i,1);else une=une.slice(-1).concat(l);$$('.fo-sl li',c).forEach(function(x){x.classList.toggle('on',une.indexOf(x)>-1)})}});
    $('button',st).onclick=function(){if(une.length<2)$('.fo-ms2',st).textContent='Primero toca dos nombres de la lista.';else escribe('UNIDOS | '+une[0].dataset.n+' + '+une[1].dataset.n,$('.fo-ms2',st))}}
  registro();if(ACT)L.sigue(registro)}

function empieza(){var c=$('.fosa');if(c){ACT=F.act||numero(location.pathname);guarda('fosa-n',ACT);pagina(c)}
  else if(/^\/t\d+p\d+-.*de-la-tierra-para-abajo/.test(location.pathname))trae(numero(location.pathname),0,function(t){
    /* desde la página 2 se trae el primer mensaje */
    var a=t&&$('.fosa',t),b=$('article.ep');a=a&&a.closest('article.ep');if(a&&b){b.parentNode.insertBefore(document.adoptNode(a),b);empieza()}});
  else if(tag){ACT=F.act||+guarda('fosa-n')||ACT;tema()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();

/* Bingo para los muertos.
   Trabaja en el tema del evento: la página (.bng), el cartón de cada jugador y las tandas del staff.
   Todo se lee de las respuestas: CARTÓN | quiero jugar, TANDA | 7 22 41 | CANTO, BOMBO | 4 12 27 */
(function(){
if(window.bingoYa)return;window.bingoYa=1;
/* ---------- lo que se puede cambiar ---------- */
var O=window.BINGO||{},
IMG=O.img||'https://cdn.jsdelivr.net/gh/hwangcheonrpg/imagenes2@21f4b9fb45/',
CSS=O.css||document.currentScript.src.replace('bingo.js','bingo.css'), /* la hoja va al lado de este archivo */
POR=10, /* bolas por tanda */
MIN=50, /* palabras por mensaje */
/* noches: nombre, qué se canta, qué hay que completar, wones, cómo está la sala */
N=[['Primera noche','línea o esquinas','Una línea, una diagonal o las cuatro esquinas',500,'Hace frío. Se oye girar el bombo y las fichas golpean la mesa.'],
['Segunda noche','equis','La equis',1000,'El maestro Yeom apagó la mitad de las velas.'],
['Tercera noche','cartón lleno','Todo el cartón',3000,'Cerraron la puerta con llave. Los muertos dejaron sus cartones y miran el tuyo.']],
/* bolas rojas: quién es y qué te hace */
ROJA={4:['El niño del pozo','Te agarra la mano. La suya está mojada.'],
14:['La costurera','Te cose la manga a la mesa.'],
24:['El pescador','Se sienta a tu lado y te moja la silla.'],
34:['El soldado','Se duerme con la cabeza en tu hombro.'],
44:['El de tu cara','Tiene tu misma cara y tu misma ropa.'],
54:['La cocinera','Te sirve la comida del altar y espera a que comas.'],
64:['El fotógrafo','Te saca la foto para tu funeral.'],
74:['La anciana','Pone tus zapatos mirando a la puerta.']},
YEOM=['Salieron diez. Mira bien tu cartón.','Marca con calma. Tenemos toda la noche.','Si tienes la jugada, cántala fuerte.','No cantes si no la tienes. Los muertos también cuentan.','Ya salieron. No me pidas que las repita.','Cuenta tus marcas antes de hablar.','Quedan pocas en el bombo.','Estas son las últimas.'],
/* premios: carpeta, nombre, cómo lo ganas, texto */
W=[['condecoraciones','Nombre tachado','Juega cinco tandas o más, y que una sea la última'],
['hazanas','Cuatro esquinas','Gana la primera noche con las cuatro esquinas'],
['hazanas','Cuatro a tu lado','Marca cuatro bolas rojas o más'],
['hazanas','La figura completa','Gana la segunda noche con la equis'],
['hazanas','La última vela','Gana la tercera noche con el cartón lleno'],
['hazanas','Deuda pagada','Canta en falso y juega también la última tanda'],
['recuerdos','Bola número 4','Marca el 4 en tu cartón','Está tibia. Las demás estaban frías.'],
['recuerdos','Ficha de piedra','Ten una mano fría','Te la prestó el muerto de al lado.'],
['recuerdos','Zapato de paja','Gana cualquiera de las tres noches','Estaba en la puerta. Falta el otro.'],
['recuerdos','Tampón rojo','Juega todas las tandas','Ya no tiene tinta, pero te sigue manchando los dedos.'],
['recuerdos','Tu foto de funeral','Llega a la última tanda sin ganar ninguna noche','Sales con los ojos cerrados.'],
['recuerdos','Alambre del bombo','Canta en falso','Se te enganchó en la manga.']],
PAGA={condecoraciones:2000,hazanas:1000,recuerdos:0},
IC={silla:'a',carton:'b',bombo:'c',bolas:'d',marca:'e',rol:'f',canta:'g',h:'h',v:'i',d:'j',e:'k',x:'l',l:'m',n1:'n',n2:'o',n3:'p',muertos:'q',b4:'r',b14:'s',b24:'t',b34:'u',b44:'v',b54:'w',b64:'x',b74:'y',fria:'z',falso:'A',hora:'B',palabras:'C',empate:'D',falta:'E',fijo:'F',buscar:'G',alma:'H',editar:'I',uno:'J',suave:'K',reglas:'L',registro:'M',gana:'N',premios:'O',wones:'P',staff:'Q',copia:'R',velorio:'S',mesa:'T',entrada:'U',tablero:'V',fin:'W',ojo:'X',quitar:'Y',espera:'Z'};

/* ---------- el cartón y las jugadas ---------- */
/* el número del mensaje de inscripción decide el cartón: no se elige, no se repite y no cambia al editar */
function carton(p){
  var s=p*2654435761>>>0,c=[],f,k,l;
  function r(n){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return Math.floor(((t^t>>>14)>>>0)/4294967296*n)}
  for(k=0;k<5;k++){l=[];for(f=1;f<16;f++)l.push(k*15+f);for(f=0;f<5;f++)c[f*5+k]=l.splice(r(l.length),1)[0]}
  c[12]=0;return c}
var J5=[0,1,2,3,4],H=J5.map(function(f){return J5.map(function(k){return f*5+k})}),VE=J5.map(function(k){return J5.map(function(f){return f*5+k})}),
DI=[[0,6,12,18,24],[4,8,12,16,20]],ES=[0,4,20,24],X=DI[0].concat(DI[1]),TO=H.concat.apply([],H);
function tiene(m,l){return l.every(function(i){return m>>i&1})}
function gana(m,e){return e===0?H.concat(VE,DI,[ES]).some(function(l){return tiene(m,l)}):tiene(m,e===1?X:TO)}
function cuantos(b){for(var n=0;b;b&=b-1)n++;return n}
function rojas(j){return carton(j.p).filter(function(n,i){return n%10===4&&j.m>>i&1}).length}

/* ---------- la partida ----------
   t: tandas que salieron, e: noche (0 a 2), b: bolas de cada tanda, j: jugadores por cuenta
   jugador: p cartón, n nombre, m casillas marcadas, tan tandas jugadas, g noches ganadas (8 = con esquinas), f cantos en falso, de tanda hasta la que no canta, fr manos frías */
function nueva(){return{t:0,e:0,fin:0,b:[],j:{},o:[],h:0}}
function salidas(S){return[].concat.apply([],S.b)}
function ganadores(S,e){return S.o.filter(function(u){return S.j[u].g>>e&1}).map(function(u){return S.j[u]})}
function aplica(S,x){
  var j=S.j[x.u],r={q:x.q};S.h=x.id;
  if(x.q==='CARTÓN'){
    if(j){r.ya=1;r.j=copiaJ(j);return r}
    if(S.t){r.tarde=1;return r}
    S.j[x.u]={p:x.id,n:x.n,m:4096,tan:0,g:0,f:0,de:0,fr:0};S.o.push(x.u);r.j=copiaJ(S.j[x.u]);return r}
  if(x.q==='QUITAR'){j=S.j[x.a];if(!j)return r;var i=carton(j.p).indexOf(+x.b);if(i>-1)j.m&=~(1<<i);r.j=copiaJ(j);r.num=+x.b;return r}
  if(x.q==='BOMBO'){
    if(S.fin)return r;
    r.gan=ganadores(S,S.e).map(function(y){return y.n});
    if(x.cierre){S.fin=1;r.cierre=1;return r}
    var ya=salidas(S);r.num=x.num.filter(function(n,i,l){return n>0&&n<76&&ya.indexOf(n)<0&&l.indexOf(n)===i});
    if(S.t&&r.gan.length&&S.e<2){S.e++;r.pasa=1}
    S.b.push(r.num);S.t++;r.t=S.t;r.e=S.e;return r}
  /* TANDA */
  if(!j||!S.t||S.fin)return j?(r.j=copiaJ(j),r):r;
  var c=carton(j.p),todas=salidas(S),bit=1<<S.t-1,ult=S.b[S.t-1],prim=!(j.tan&bit);r.mal=[];r.ro=[];r.t=S.t;r.e=S.e;
  x.num.forEach(function(n){var i=c.indexOf(n);if(i<0||todas.indexOf(n)<0)return r.mal.push(n);if(n%10===4&&!(j.m>>i&1))r.ro.push(n);j.m|=1<<i});
  j.tan|=bit;
  if(ult.length>=POR&&ult.filter(function(n){return c.indexOf(n)>-1}).length<2){if(prim)j.fr++;r.fr=j.fr}
  if(x.canto){
    if(j.g>>S.e&1)r.c='ya';
    else if(j.de>=S.t)r.c='deuda';
    else if(gana(j.m,S.e)){j.g|=1<<S.e;if(S.e===0&&tiene(j.m,ES))j.g|=8;r.c='bien'}
    else{j.f++;j.de=S.t+1;r.c='mal'}}
  r.j=copiaJ(j);return r}
function copiaJ(j){var o={};for(var k in j)o[k]=j[k];return o}
function premios(S,j){var g=[],u=S.t&&j.tan>>S.t-1&1,c=carton(j.p),i=c.indexOf(4);
  if(u&&cuantos(j.tan)>4)g.push(0);if(j.g&8)g.push(1);if(rojas(j)>3)g.push(2);if(j.g&2)g.push(3);if(j.g&4)g.push(4);if(j.f&&u)g.push(5);
  if(i>-1&&j.m>>i&1)g.push(6);if(j.fr)g.push(7);if(j.g)g.push(8);if(cuantos(j.tan)===S.t)g.push(9);if(u&&!j.g)g.push(10);if(j.f)g.push(11);return g}
function wones(S,j){return premios(S,j).reduce(function(a,i){return a+PAGA[W[i][0]]},0)+N.reduce(function(a,n,i){return a+(j.g>>i&1?n[3]:0)},0)}
/* la partida guardada dentro de cada mensaje del bombo, para no tener que leer el tema entero */
function guardada(S){return'PARTIDA | '+[S.h,S.e,S.b.map(function(l){return l.join(' ')}).join(' + ')||'-',S.o.map(function(u){var j=S.j[u];return[u,j.p,j.m,j.tan,j.g,j.f,j.de,j.fr,j.n.replace(/[,|]/g,' ')].join('-')}).join(', ')||'-'].join(' | ')}
function abre(p){var S=nueva();S.h=+p[1];S.e=+p[2];if(p[3]!=='-')S.b=p[3].split('+').map(function(l){return l.trim().split(/\s+/).map(Number)});S.t=S.b.length;
  if(p[4]!=='-')p[4].split(', ').forEach(function(l){var d=l.split('-'),u=d[0];S.j[u]={p:+d[1],m:+d[2],tan:+d[3],g:+d[4],f:+d[5],de:+d[6],fr:+d[7],n:d.slice(8).join('-')};S.o.push(u)});return S}

/* ---------- ayudantes ---------- */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},
ACT=O.act||+(location.pathname.match(/^\/t(\d+)/)||[0,0])[1],AQUI=O.pag||+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1],
ud=O.yo||window._userdata||{},yo=String(ud.user_id>0?ud.user_id:''),jefe=+ud.user_level===1;
if(CSS!=='no'){if(document.readyState==='loading')document.write('<link rel="stylesheet" href="'+CSS+'">');else document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="'+CSS+'">')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function ic(n){return'<i data-i="'+IC[n]+'"></i>'}
function fila(i,t,p,c){return'<div class="bng-f '+(c||'')+'">'+ic(i)+'<div><b>'+t+'</b>'+(p||'')+'</div></div>'}
function bola(n,c){return'<span class="bng-b'+(n%10===4?' r':'')+(c?' '+c:'')+'">'+n+'</span>'}
function miles(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' wones'}
function junta(l){return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' y '+l[l.length-1]}
function foto(w){return IMG+w[0]+'/'+w[1].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ /g,'-')+'.webp'}
/* dibuja un cartón; m: casillas marcadas; bot: se puede tocar; pon: casillas que se iluminan */
function dibuja(c,m,w,pie,bot,nuevas){
  return'<div class="bng-c" style="--w:'+w+'px"><div class="bng-bi"><b>B</b><b>I</b><b>N</b><b>G</b><b>O</b></div><div class="bng-cu">'+c.map(function(n,i){var on=i===12||m>>i&1,k=(i===12?'z':'')+(on&&i!==12?' on':'')+(n%10===4&&n?' r':'')+(nuevas&&nuevas.indexOf(n)>-1?' nu':'');
    return bot&&n?'<button type="button" class="'+k+'" data-n="'+n+'" aria-pressed="'+!!on+'">'+n+'</button>':'<s class="'+k+'">'+(n||'')+'</s>'}).join('')+'</div>'+(pie?'<small>'+pie+'</small>':'')+'</div>'}
function caja(h,c){var t=document.createElement('div');t.className='bng-t '+(c||'');t.innerHTML=h;return t}
function editor(){var a=$('#quickreply textarea[name=message]')||$('form textarea[name=message]'),i;if(!a)return null;try{i=jQuery(a).sceditor('instance')}catch(e){}return{a:a,lee:function(){return i&&i.val?i.val():a.value},pon:function(t){if(i&&i.val)i.val(t);else a.value=t}}}
function sitio(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';localStorage.setItem(k,v)}catch(e){return''}}
function copia(t,av){var no=function(){av.textContent='No se pudo copiar. Selecciónalo y cópialo a mano.'};if(!navigator.clipboard)return no();navigator.clipboard.writeText(t).then(function(){av.textContent='Copiado. Pégalo al final de tu rol.'},no)}
function prende(l,b){l.forEach(function(x){x.classList.toggle('on',x===b)})}

/* ---------- leer las respuestas ---------- */
var LIN=/^\s*(CART[OÓ]N|TANDA|BOMBO|PARTIDA|QUITAR)\s*\|(.*)$/i;
function numero(a){return+(a.id||'').replace(/\D/g,'')}
function lee(a,borra){
  var e=$('.ep-nom a[href^="/u"]',a),id=numero(a),z=$('.content',a),x=null,p,n,l=[];
  if(!e||!id||!z||$('.bng',a))return null;
  var w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);while(n=w.nextNode())if(!n.parentNode.closest('blockquote,code'))l.push(n);
  l.forEach(function(n){var antes=n.nodeValue.split('\n'),queda=antes.filter(function(f){
    var t=f.replace(/\s+/g,' ').match(LIN);if(!t)return 1;
    var q=t[1].toUpperCase().replace('CARTON','CARTÓN'),d=t[2].split('|').map(function(s){return s.trim()});
    if(/BOMBO|PARTIDA|QUITAR/.test(q)&&!a.classList.contains('group-1')||q==='CARTÓN'&&!/quiero jugar/i.test(d[0]))return 1;
    if(q==='PARTIDA')p=[q].concat(d);
    else if(!x){x={q:q,id:id,u:(e.getAttribute('href').match(/\d+/)||[''])[0],n:e.textContent.trim(),ed:/Última edición por/i.test(a.textContent)?1:0};
      if(q==='QUITAR'){x.a=d[0];x.b=d[1]}else{x.num=(d[0].match(/\d+/g)||[]).map(Number);x.canto=/canto|l[ií]nea|equis|lleno|bingo/i.test(d[1]||'')?1:0;x.cierre=/CIERRE/i.test(d[0])?1:0}}
    return 0});
    if(borra&&queda.length<antes.length){if(queda.join('').trim())n.nodeValue=queda.join('\n');else{var b=n.nextSibling;if(b&&b.nodeName==='BR')b.remove();n.remove()}}});
  if(x&&x.q==='BOMBO'&&p)x.p=p;return x}
/* guarda lo leído de cada página. Una página llena ya no cambia; la última se vuelve a leer */
var KEY='bingo'+ACT,G={},paso=AQUI,ult=AQUI;
try{G=JSON.parse(sitio(KEY)||'{}')}catch(e){}
function mcd(a,b){return b?mcd(b,a%b):a}
function mira(d,s,borra){var l=[],ids=[1e9];
  $$('article.ep',d).forEach(function(a){var i=numero(a),x=lee(a,borra);if(i)ids.push(i);if(x)l.push(x)});
  $$('a[href*="/t'+ACT+'p"]',d).forEach(function(a){var n=+(a.getAttribute('href').match(/\/t\d+p(\d+)/)||[0,0])[1];if(n){ult=Math.max(ult,n);paso=mcd(paso,n)}});
  G[s]={t:Date.now(),l:l,a:Math.min.apply(null,ids),ll:s<ult};sitio(KEY,JSON.stringify(G))}
function trae(n,ya){var g=G[n];
  if(!ya&&(n===AQUI||g&&Date.now()-g.t<(g.ll?432e5:12e4)))return Promise.resolve();
  return fetch('/t'+ACT+(n?'p'+n:'')+'-').then(function(r){return r.text()}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');if(!$('article.ep',d))throw 0;mira(d,n);return new Promise(function(si){setTimeout(si,900)})})}
/* junta los mensajes de la página «hasta» y de las anteriores, hasta hallar una partida guardada antes del mensaje «tope» */
function junto(hasta,tope){var s=hasta,l=[];
  function base(){for(var i=l.length;i--;)if(l[i].p&&l[i].id<tope&&(s===0||G[s].a<=+l[i].p[1]))return i;return-1}
  return(function otra(){return trae(s).then(function(){l=G[s].l.concat(l).sort(function(a,b){return a.id-b.id});
    if(base()<0&&s>0&&paso){s=Math.max(0,s-paso);return otra()}
    return{l:l,i:base()}})})()}
/* juega desde ahí y devuelve la partida y lo que pasó en cada mensaje */
function juega(m){var S=nueva(),R={},l=m.l;if(m.i>-1){S=abre(l[m.i].p);l=l.filter(function(x,i){return x.id>S.h||i===m.i})}
  l.forEach(function(x){R[x.id]=aplica(S,x);R[x.id].x=x});return{S:S,R:R}}

/* ---------- lo que sale debajo de cada respuesta ---------- */
function tarjeta(r){var x=r.x,j=r.j,h='',c=j&&carton(j.p),ed=jefe&&x.ed?'<small>Solo lo ve el staff: este mensaje está editado.</small>':'';
  if(x.q==='BOMBO'){
    if(r.cierre)return caja(ic('fin')+'<div><h4>Se terminó el bingo</h4>Ya es el tercer día. El maestro Yeom abre la puerta y tacha los nombres del libro.'+(r.gan.length?' Ganaron la tercera noche: '+esc(junta(r.gan))+'.':'')+' Mira tus premios en tu cartón, al final de la página.</div>','bo');
    if(!r.num)return null;
    var ro=r.num.filter(function(n){return ROJA[n]});
    return caja('<div class="bng-ti"><h4>Tanda '+r.t+'</h4><b class="h">'+N[r.e][0]+'</b></div><div class="bng-ba">'+r.num.map(function(n){return bola(n)}).join('')+'</div>'+
      '<div class="bng-g3">'+fila('n'+(r.e+1),r.pasa?'Empieza la '+N[r.e][0].toLowerCase():'Se busca: '+N[r.e][2].toLowerCase(),(r.pasa?'Ganaron la noche anterior: '+esc(junta(r.gan))+'. Ahora se busca esto: '+N[r.e][2].toLowerCase()+'. ':'')+N[r.e][4])+
      fila('canta','Dice el maestro Yeom','«'+YEOM[Math.min(r.t-1,YEOM.length-1)]+'»')+
      fila('muertos',ro.length?'Bolas rojas: '+junta(ro):'No salió ninguna bola roja',ro.length?'Si tienes una en tu cartón, '+(ro.length>1?'esos muertos se sientan':'ese muerto se sienta')+' a tu lado.':'Esta vez los muertos se quedan en su silla.')+'</div>','bo')}
  if(x.q==='QUITAR')return j?caja(ic('quitar')+'<div><h4>'+esc(j.n)+'</h4>El número '+r.num+' ya no cuenta. Márcalo otra vez y escribe en tu rol lo que te hace el muerto.</div>','re'):null;
  if(x.q==='CARTÓN'){
    if(r.tarde)return caja(ic('hora')+'<div><h4>Llegaste tarde</h4>Ya salió la primera bola y no se reparten más cartones.</div>','re');
    return caja(dibuja(c,4096,34,'Cartón '+j.p)+'<div>'+fila('silla',r.ya?'Ya tenías cartón':'Ya tienes cartón','Es el número '+j.p+' y es tuyo las tres noches. Cuando salgan las bolas, baja hasta el final de la página y marca tus números.')+ed+'</div>','ju')}
  if(!j)return caja(ic('entrada')+'<div><h4>Todavía no tienes cartón</h4>Este mensaje no cuenta. Primero tienes que pedir tu cartón.</div>','re');
  if(!r.t)return null;
  var bu=x.num.filter(function(n){return r.mal.indexOf(n)<0});
  h+=fila('marca',bu.length?'Marcaste '+junta(bu):'No marcaste números','Llevas '+(cuantos(j.m)-1)+' de 24.');
  r.ro.forEach(function(n){h+=fila('b'+n,n+'. '+ROJA[n][0],ROJA[n][1])});
  if(r.mal.length)h+=fila('ojo','No cuenta: '+junta(r.mal),r.mal.length>1?'Esos números no han salido o no están en tu cartón.':'Ese número no ha salido o no está en tu cartón.');
  if(r.fr)h+=fila('fria','Mano fría',r.fr>1?'Es la segunda vez. Un muerto te pide cambiar de silla con él.':'Te salió un número o ninguno. Los muertos de tu mesa dejan de jugar y te miran.');
  if(r.c==='bien')h+=fila('gana','¡Ganaste la '+N[r.e][0].toLowerCase()+'!','La jugada está completa. Cobras '+miles(N[r.e][3])+'.','g');
  if(r.c==='mal')h+=fila('falso','Canto en falso','No tienes la jugada completa. Recibes una Marca de Deuda y no puedes cantar en la tanda que sigue.','g');
  if(r.c==='deuda')h+=fila('falso','Tienes una Marca de Deuda','Este canto no cuenta. Espera a que pase la tanda '+j.de+'.','g');
  if(r.c==='ya')h+=fila('gana','Ya ganaste esta noche','No tienes que cantar otra vez.');
  return caja(dibuja(c,j.m,34,'Cartón '+j.p,0,bu)+'<div><h4>Tanda '+r.t+'</h4>'+h+ed+'</div>','ju')}
function respuestas(R){$$('article.ep').forEach(function(a){var r=R[numero(a)],z=$('.content',a),t;if(!r||!z||$('.bng-t',z)||!(t=tarjeta(r)))return;
  if(/BOMBO|QUITAR/.test(r.x.q)&&!z.textContent.trim()&&!$('img',z)){a.classList.add('bng-u');z.textContent=''}
  z.appendChild(t)})}

/* ---------- la página del evento ---------- */
var LET='BINGO',SE={h:['Línea de lado','Los cinco números de una fila, de izquierda a derecha.',H],v:['Línea hacia abajo','Los cinco números de una columna, de arriba abajo.',VE],d:['Diagonal','Cinco casillas de una esquina a la otra. Pasa por el centro.',DI],e:['Cuatro esquinas','Solo los cuatro números de las puntas.',[ES]],x:['Equis','Las dos diagonales juntas. Son ocho números y el centro.',[X]],l:['Cartón lleno','Los 24 números de tu cartón.',[TO]]};
function pagina(c){
  /* mini cartón de jugadas */
  var nu=Math.floor(Math.random()*9e4)+1e3,q='h',v=0,vi=$('.bng-vi',c);
  function visor(){var s=SE[q],l=s[2][v%s[2].length],m=l.reduce(function(a,i){return a|1<<i},4096);$('.bng-ve',vi).innerHTML=dibuja(carton(nu),m,46,'Cartón de ejemplo');$('.bng-di',vi).innerHTML=fila(q,s[0],s[1]+(s[2].length>1?' Toca el botón otra vez para ver otra.':''),'g');prende($$('[data-q]',vi),$('[data-q='+q+']',vi))}
  $$('[data-q]',vi).forEach(function(b){b.onclick=function(){v=q===b.dataset.q?v+1:0;q=b.dataset.q;visor()}});
  $('.bng-ot',vi).onclick=function(){nu=Math.floor(Math.random()*9e4)+1e3;visor()};visor();
  $('.bng-pr',c).innerHTML=W.map(function(w){return'<li><img src="'+foto(w)+'" alt="" width="80" height="80"><div><small>'+{c:'Condecoración, 2.000 wones',h:'Hazaña, 1.000 wones',r:'Recuerdo'}[w[0][0]]+'</small><b>'+w[1]+'</b>'+w[2]+(w[3]?'<em>'+w[3]+'</em>':'')+'</div></li>'}).join('');
  $$('.bng-cd',c).forEach(function(b){b.onclick=function(){copia(b.dataset.t,$('.bng-av',b.closest('.bng-pa')))}});
  $$('.bng-ir',c).forEach(function(b){b.onclick=function(){var m=$('.bng-me');if(m)m.scrollIntoView({behavior:'smooth',block:'start'})}})}
/* tablero, noches y registro: se vuelven a dibujar cada vez que se lee la partida */
function pinta(S){var c=$('.bng');if(!c)return;
  /* la lista data-salidas solo se usa si el staff la llena a mano */
  var man=($('.bng-tb',c).dataset.salidas||'').match(/\d+/g),T=S.b.slice();if(man)T=[man.map(Number)];
  var fu=[].concat.apply([],T),ul=T[T.length-1]||[];
  $('.bng-tb',c).innerHTML=J5.map(function(f){for(var h='<b>'+LET[f]+'</b>',i=1;i<16;i++){var n=f*15+i,s=fu.indexOf(n)>-1;h+='<s class="'+(s?'on':'')+(n%10===4?' r':'')+(ul.indexOf(n)>-1?' ul':'')+'">'+n+'</s>'}return h}).join('');
  $('.bng-ul',c).innerHTML=ul.length?ul.map(function(n){return bola(n)}).join(''):'<p>Todavía no sale ninguna bola.</p>';
  $('.bng-cta',c).textContent=ul.length?'Tanda '+T.length+'. Salieron '+fu.length+' de 75.':'El bombo está lleno: quedan 75 bolas.';
  $('.bng-no',c).innerHTML=N.map(function(n,i){var g=ganadores(S,i).map(function(j){return j.n}),pa=S.fin||i<S.e,ya=S.t&&!S.fin&&i===S.e;
    return'<li class="'+(ya?'on':'')+'">'+ic('n'+(i+1))+'<div><b>'+n[0]+'</b>'+n[2]+'<small>'+(pa||g.length?(g.length?'Ganó: '+esc(junta(g)):'No hubo ganador'):ya?'Se juega ahora':'Todavía no empieza')+'</small></div></li>'}).join('');
  var hay=S.o.length;$$('.ej',c).forEach(function(x){x.hidden=!!hay});$$('.au',c).forEach(function(x){x.remove()});
  if(hay){$('.bng-ju',c).insertAdjacentHTML('beforeend',S.o.map(function(u){var j=S.j[u],de=j.de>=S.t&&S.t&&!S.fin;
      return'<li class="au"><b>'+esc(j.n)+'</b><span>Cartón '+j.p+'</span><span>'+cuantos(j.tan)+(cuantos(j.tan)===1?' tanda':' tandas')+', '+(cuantos(j.m)-1)+' marcas</span><em'+(de?' class="on">Marca de Deuda':'>'+(S.fin?'Terminó':'Jugando'))+'</em><button type="button" class="bng-bo s" data-u="'+u+'">Ver su cartón</button>'+(S.fin?'<p>'+ic('premios')+(premios(S,j).map(function(i){return W[i][1]}).join(', ')||'Sin premios')+'. Cobra '+miles(wones(S,j))+'.</p>':'')+'</li>'}).join(''));
    $('.bng-ga',c).insertAdjacentHTML('beforeend',N.map(function(n,i){var g=ganadores(S,i);return'<li class="au">'+ic('n'+(i+1))+'<div><b>'+n[0]+'</b>'+(g.length?g.map(function(j){return esc(j.n)+(i===0&&j.g&8?' (cuatro esquinas)':'')}).join(', '):'Todavía no hay ganador')+'</div></li>'}).join(''))}
  $('.bng-cj',c).textContent=S.o.length;
  $$('.bng-ju [data-u]',c).forEach(function(b){b.onclick=function(){var li=b.parentNode,d=$('.bng-c',li),j=S.j[b.dataset.u];if(d)d.remove();else li.insertAdjacentHTML('beforeend',dibuja(carton(j.p),j.m,34,'Cartón '+j.p));b.textContent=d?'Ver su cartón':'Cerrar'}})}

/* ---------- tu mesa: el cartón que se toca, encima de la respuesta ---------- */
function mesa(S){
  var e=editor(),qr=e&&(e.a.closest('#quickreply')||e.a.closest('form')),viejo=$('.bng-me');if(!e||!yo)return;
  var j=S.j[yo],b=caja('','bng-me'),el=[],canta=0,h='',listo=0;
  if(!S.t&&!j)h='<div class="bng-me1">'+dibuja([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],4096,40,'Tu cartón va aquí')+'<div><h3>'+ic('silla')+'Siéntate a la mesa</h3><ul class="bng-pz"><li><b>Toca el botón rojo</b>Así pides tu cartón.</li><li><b>Escribe tu rol aquí abajo</b>Cuenta cómo llega tu personaje a la funeraria. 50 palabras o más.</li><li><b>Envía tu respuesta</b>Tu cartón sale solo, debajo de tu mensaje.</li></ul><button type="button" class="bng-bo" data-a="pide">Pedir mi cartón</button><p class="bng-av"></p></div></div>';
  else if(!j)h=fila('hora',S.fin?'El bingo terminó':'Ya no se reparten cartones',S.fin?'Arriba están los ganadores y los premios.':'Salió la primera bola y la mesa está llena. Puedes mirar la partida.');
  else if(S.fin){var p=premios(S,j);h='<div class="bng-me1">'+dibuja(carton(j.p),j.m,40,'Cartón '+j.p)+'<div><h3>'+ic('premios')+'Tus premios</h3>'+(p.length?'<div class="bng-gn">'+p.map(function(i){return'<span><img src="'+foto(W[i])+'" alt="" width="56" height="56">'+W[i][1]+'</span>'}).join('')+'</div>':'')+'<p>Cobras <b>'+miles(wones(S,j))+'</b>. No tienes que pedir nada: el staff revisa y te lo entrega.</p></div></div>'}
  else if(!S.t)h='<div class="bng-me1">'+dibuja(carton(j.p),4096,40,'Cartón '+j.p)+'<div><h3>'+ic('espera')+'Espera las bolas</h3><p>Este es tu cartón. Todavía no tienes que hacer nada. Vuelve cuando salga la primera tanda.</p></div></div>';
  else{
    var c=carton(j.p),ul=S.b[S.t-1],an=[].concat.apply([],S.b.slice(0,-1)).sort(function(a,z){return a-z}),deuda=j.de>=S.t,gano=j.g>>S.e&1,fr=ul.length>=POR&&ul.filter(function(n){return c.indexOf(n)>-1}).length<2,
    ro=ul.filter(function(n){return ROJA[n]&&c.indexOf(n)>-1&&!(j.m>>c.indexOf(n)&1)});listo=1;
    h='<div class="bng-me1">'+dibuja(c,j.m,52,'Cartón '+j.p,1)+'<div><h3>'+ic('mesa')+'Tu cartón, tanda '+S.t+'</h3>'+
    '<ul class="bng-pz"><li><b>Mira qué bolas salieron</b><div class="bng-ba">'+ul.map(function(n){return bola(n)}).join('')+'</div>'+(an.length?'<small>Antes salieron: '+an.join(', ')+'</small>':'')+'</li>'+
    '<li><b>Toca esos números en tu cartón</b>Si te equivocas, tócalo otra vez.</li>'+
    '<li><b>¿Completaste la jugada?</b>'+(gano?'Ya ganaste esta noche. No tienes que cantar.':deuda?'Tienes una Marca de Deuda. Puedes cantar después de la tanda '+j.de+'.':'Se busca: '+N[S.e][2].toLowerCase()+'. Cuenta bien antes de cantar. <button type="button" class="bng-bo s" data-a="canta" aria-pressed="false">'+ic('canta')+'Cantar '+N[S.e][1]+'</button>')+'</li>'+
    '<li><b>Escribe tu rol aquí abajo y envíalo</b>50 palabras o más. Tus números se escriben solos.</li></ul>'+
    ro.map(function(n){return fila('b'+n,'Te salió el '+n+': '+ROJA[n][0].toLowerCase(),ROJA[n][1]+' Escríbelo en tu rol o el '+n+' no te cuenta.','g')}).join('')+
    (fr?fila('fria','Tienes la mano fría',(j.fr&&!(j.tan>>S.t-1&1)?'Es la segunda vez. Un muerto te pide cambiar de silla con él.':'Te salió un número o ninguno. Los muertos de tu mesa dejan de jugar y te miran.')+' Escríbelo en tu rol.','g'):'')+
    '<p class="bng-av"></p></div></div>'}
  if(jefe){var fin3=S.e===2&&ganadores(S,2).length,qu=75-salidas(S).length,gn=ganadores(S,S.e).map(function(y){return y.n}),cierra=fin3||!qu;
    h+='<div class="bng-st"><b class="h">'+ic('staff')+'Solo para el staff</b>'+(S.fin?'<p>El bingo está cerrado. En el registro sale qué le toca a cada jugador.</p>':'<p>'+(!S.o.length?'Todavía no hay jugadores.':cierra?(fin3?'Ya hay ganador de la tercera noche: '+esc(junta(gn))+'. Espera al próximo miércoles o sábado, por si otra persona también canta, y cierra.':'Ya salieron todas las bolas. Espera a que canten y cierra.'):gn.length?'Ya cantaron '+N[S.e][1]+': '+esc(junta(gn))+'. Cuando gires el bombo, empieza la noche que sigue.':S.t?'Hoy tocan '+Math.min(POR,qu)+' bolas. Quedan '+qu+'.':'Hay '+S.o.length+(S.o.length===1?' jugador':' jugadores')+'. Cuando salga la primera bola, ya no entra nadie más.')+' El botón escribe el mensaje: envíalo sin cambiarle nada.</p><button type="button" class="bng-bo" data-a="gira"'+(S.o.length?'':' disabled')+'>'+(cierra?'Cerrar el bingo':'Girar el bombo')+'</button>'+(S.t&&!S.fin?'<p>¿Una persona marcó una bola roja y no la escribió en su rol? Toca su nombre, escribe el número y quítaselo.</p><div class="bng-ch">'+S.o.map(function(u){return'<button type="button" data-v="'+u+'">'+esc(S.j[u].n)+'</button>'}).join('')+'</div><div class="bng-qu"><input type="text" inputmode="numeric" maxlength="2" placeholder="Número" aria-label="Número"><button type="button" class="bng-bo s" data-a="quita">Quitar</button></div>':''))+'<p class="bng-as"></p></div>'}
  b.innerHTML=h;if(viejo)viejo.replaceWith(b);else qr.parentNode.insertBefore(b,qr);
  var av=$('.bng-av',b),as=$('.bng-as',b);
  function sin(){return e.lee().replace(/\s*(CARTÓN|TANDA|BOMBO|PARTIDA|QUITAR) \|[^\n\[<]*/g,'').replace(/\s+$/,'')}
  function pon(l){var t=sin();e.pon((t?t+'\n\n':'')+l)}
  function linea(){return listo?'TANDA | '+(el.length?el.slice().sort(function(a,z){return a-z}).join(' '):'ninguno')+(canta?' | CANTO':''):''}
  $$('.bng-cu button',b).forEach(function(k){var n=+k.dataset.n;k.onclick=function(){if(j.m>>c.indexOf(n)&1)return;var i=el.indexOf(n);if(i>-1)el.splice(i,1);else el.push(n);k.classList.toggle('on',i<0);k.setAttribute('aria-pressed',i<0);av.textContent=el.length?'Marcas ahora: '+junta(el)+'.':''}});
  $$('.bng-ch button',b).forEach(function(k){k.onclick=function(){prende($$('.bng-ch button',b),k)}});
  $$('[data-a]',b).forEach(function(k){k.onclick=function(){var a=k.dataset.a;
    if(a==='canta'){canta=!canta;k.classList.toggle('s',!canta);k.setAttribute('aria-pressed',canta);k.lastChild.nodeValue=canta?'Vas a cantar '+N[S.e][1]:'Cantar '+N[S.e][1];av.textContent=canta?'Si la jugada no está completa, recibes una Marca de Deuda.':''}
    if(a==='pide'){pon('CARTÓN | quiero jugar');listo=0;b.pide=1;av.textContent='Listo. Ahora escribe tu rol encima de esa línea y envíalo.'}
    if(a==='quita'){var o=$('.bng-ch .on',b),u=o&&o.dataset.v,n=+$('.bng-qu input',b).value;if(!o)return as.textContent='Primero toca un nombre.';if(carton(S.j[u].p).indexOf(n)<0)return as.textContent='Ese número no está en su cartón.';pon('QUITAR | '+u+' | '+n);as.textContent='Listo. Envía la respuesta.'}
    if(a==='gira'){k.disabled=true;as.textContent='Leyendo los últimos mensajes...';global(1).then(function(S){k.disabled=false;
      var ya=salidas(S),l=[],i,cierra=S.e===2&&ganadores(S,2).length||ya.length>74;for(i=1;i<76;i++)if(ya.indexOf(i)<0)l.push(i);
      for(var num=[];l.length&&num.length<POR;){var z=new Uint32Array(1);crypto.getRandomValues(z);num.push(l.splice(z[0]%l.length,1)[0])}
      pon('BOMBO | '+(cierra?'CIERRE':num.join(' '))+'\n'+guardada(S));as.textContent=(cierra?'Listo.':'Salieron: '+num.join(', ')+'.')+' Baja y envía la respuesta.'},function(){k.disabled=false;as.textContent='No se pudo leer el tema. Espera un momento y toca otra vez.'})}}});
  if(e.a.form&&!e.a.form.bng){e.a.form.bng=1;e.a.form.addEventListener('submit',function(ev){(window.bngManda||function(){})(ev)},true)}
  window.bngManda=function(ev){var t=e.lee();if(/(BOMBO|QUITAR) \|/.test(t))return;var ya=/CARTÓN \|/.test(t);if(!listo&&!ya)return;
    if(ev.submitter&&ev.submitter.name==='preview')return;
    var n=(sin().replace(/\[[^\]]*\]|<[^>]*>/g,' ').match(/\S+/g)||[]).length;
    if(n<MIN){ev.preventDefault();ev.stopImmediatePropagation();av.textContent='Te faltan '+(MIN-n)+' palabras. Llevas '+n+' de '+MIN+'.';b.scrollIntoView({behavior:'smooth',block:'end'});return}
    if(listo)pon(linea())}}

/* ---------- todo junto ---------- */
/* la partida de ahora: se lee desde la última página hacia atrás */
function global(ya){return(function otra(n){return trae(n,ya).then(function(){ya=0;return ult>n?otra(ult):junto(ult,1e9)})})(ult).then(function(m){return recuerda(juega(m).S)})}
function recuerda(S){sitio(KEY+'s',JSON.stringify(S));return S}
function empieza(){
  var c=$('.bng'),S;if(!c&&!/bingo-para-los-muertos/.test(location.pathname)&&!O.act)return;
  mira(document,AQUI,1);if(c)pagina(c);
  try{S=JSON.parse(sitio(KEY+'s'))}catch(e){}
  S=S||nueva();pinta(S);
  junto(AQUI,G[AQUI].a).then(function(m){var x=juega(m);respuestas(x.R);return AQUI===ult?recuerda(x.S):global()}).then(function(S){pinta(S);mesa(S)}).catch(function(){mesa(S)})}
if(O.prueba)window.bingoP={carton:carton,aplica:aplica,nueva:nueva,guardada:guardada,abre:abre,premios:premios,wones:wones,gana:gana,W:W,juega:juega,salidas:salidas,ganadores:ganadores};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();

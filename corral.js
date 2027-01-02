/* Acércate, no hace nada: la guardería de animales del Barrio Sutbul.
   Solo trabaja en el tema del evento: la página (.grd35), el turno de cada cuidador y las fichas de las respuestas.
   Todo se lee de los mensajes. Cada turno es una sola línea de texto:
   CORRAL | abrir | Bulgae | Carboncito
   CORRAL | cuidar | Bulgae | canasto 1 | ataque a Conny | contener */
(function(){
if(window.corralYa)return;window.corralYa=1;
/* ---------- lo que se puede cambiar ---------- */
var O=window.CORRAL||{},
IMG=O.img||'https://cdn.jsdelivr.net/gh/hwangcheonrpg/imagenes2@377b5d1a48/',
CSS=O.css||document.currentScript.src.replace('corral.js','corral.css'), /* la hoja va al lado de este archivo */
LLENO=35, /* animalitos para llenar una guardería */
TOPE=3,   /* turnos al día por personaje */
MIN=50,   /* palabras por mensaje */
SUBE=[0,2,5], /* trucos para que lleguen 1, 2 y 3 crías por turno */
QUIETO=40, /* si un cuidador no publica en los últimos 40 turnos del tema, el Oráculo deja de elegirlo */
/* qué tan seguido sale cada suceso */
PESO={ataque:46,robo:12,visita:12,compania:10,imitacion:8,talismanes:7,perdida:8,frio:6,trueque:7,tranquila:5,voz:4},
PAGA={condecoraciones:2000,hazanas:1000,recuerdos:0};

/* ---------- las especies ----------
   clave, nombre, ícono, qué es, cuento, qué come (ícono y texto), carácter, cuidado,
   trucos [nombre, qué hace], vínculo de menos a más, cómo ataca */
var E=[
['bulgae','Bulgae','e0','Perro de fuego','Viene del Reino de la Oscuridad. Su rey lo manda a robar la luna y siempre vuelve con las patas quemadas.','c0','Carbones tibios','Juguetón. Persigue cualquier luz.','Si se altera, chamusca al que tiene al lado.',
 [['Dar la pata','Te deja una huella de hollín en la mano.'],['Prender el farol','Le sopla a la mecha y se prende.'],['Traerte la luna','Trae un balde con agua. La luna está adentro, aunque esté nublado.']],
 ['Se queda al fondo del corral y quema la paja.','Come de tu mano y te deja los dedos con ceniza.','Se acuesta en tus pies y te seca los zapatos.','Te sigue a tu casa. En la mañana hay huellas quemadas junto a tu cama.'],
 'Le tiró brasas encima y le chamuscó el lomo.'],
['samjokgu','Samjokgu','e1','Perro de tres patas','En los cuentos, es el único perro que reconoce a un zorro disfrazado de persona.','c1','Arroz frío de funeral','Callado. Mira las esquinas vacías.','No suelta a quien persigue.',
 [['Sentarse y mirar','Mira una esquina vacía hasta que tú también la miras.'],['Buscar','Encuentra a la persona que le nombras, aunque esté muerta.'],['Cuidar la puerta','No deja entrar a quien no tiene sombra.']],
 ['Te mira fijo y no pestañea.','Camina a tu lado sin hacer ruido.','Duerme mirando tu puerta.','Se sienta entre tú y la esquina vacía. No se mueve en toda la noche.'],
 'Lo tiró al suelo de una embestida y se le quedó parado encima.'],
['bulgasari','Bulgasari','e2','Cría que come hierro','Un monje lo hizo con granos de arroz. Se comió las agujas de la casa y empezó a crecer.','c2','Clavos y bisagras oxidadas','Terco y pesado. Se duerme donde estorba.','Si le falta hierro, desarma la reja del vecino.',
 [['Devolver el clavo','Te deja en la mano el clavo que se iba a tragar.'],['Hacerse la roca','Se queda quieto y no lo mueves ni con una carreta.'],['Cerrar la reja','Dobla los barrotes con el lomo hasta que no pasa nada.']],
 ['Te da la espalda. Le suena metal en la panza.','Te huele los bolsillos buscando llaves.','Apoya la cabeza en tus rodillas y te deja la marca.','Se comió los clavos de tu ventana. Ahora duerme ahí para taparla.'],
 'Le cayó encima y le rasguñó el costado con los clavos del lomo.'],
['imugi','Imugi','e3','Serpiente de pozo','Tiene que vivir mil años en el agua para convertirse en dragón. Este lleva tres.','c3','Agua de pozo','Frío y orgulloso. Odia secarse.','Se enrosca en lo primero que pasa cerca.',
 [['Enroscarse en tu brazo','Se enrosca en tu antebrazo y te cuenta el pulso.'],['Llover','Levanta la cabeza y llueve solo dentro de tu patio.'],['Subir el pozo','Sube el agua del pozo. Arriba flotan cosas que se cayeron hace años.']],
 ['No sale de la tinaja. Solo ves burbujas.','Saca la cabeza del agua cuando dices su nombre.','Se duerme enroscado en tu brazo. Está helado.','Amanece en tu tina, y el pozo queda a una hora de tu casa.'],
 'Se le enroscó en el cuerpo y lo dejó helado.'],
['samjoko','Samjoko','e4','Cuervo de tres patas','Vivía en el sol. Se cayó y desde entonces junta cosas que brillan.','c4','Mijo e incienso','Curioso y ladrón. Imita lo que escucha.','Araña con las tres patas a la vez.',
 [['Traer una moneda','Trae una moneda fría que encontró en una sombra.'],['Imitar la campana','Suena como la campana de un funeral. Los vecinos salen a mirar.'],['Decir un nombre','Dice el nombre de una persona viva. Tápale la cabeza antes de que lo repita.']],
 ['Se sube a la reja y no baja si lo miras.','Baja a comer cuando te das vuelta.','Te regala monedas, botones y un anillo que no es tuyo.','Grita tu nombre cuando estás en peligro. Todavía no se equivoca.'],
 'Le tiró hollín caliente y le arañó la espalda.'],
['yeou','Yeou','e5','Zorro de cola partida','Le falta mucho para tener nueve colas. Tiene dos y ya sabe mentir.','c5','Fruta robada de un altar','Mentiroso. Finge que duerme para espiarte.','Te deja sin poder mover tu propia sombra.',
 [['Hacerse el muerto','Deja de respirar. Se levanta cuando dejas de mirarlo.'],['Copiar tu cara','Se pone tu cara un rato. Le faltan las cejas.'],['Atender la puerta','Contesta con tu voz cuando no quieres abrir.']],
 ['Finge que duerme. Tiene los ojos abiertos.','Te roba la comida y te deja la mitad.','Duerme con las dos colas sobre tu mano.','Llora con tu voz cuando te vas.'],
 'Le pegó con las dos colas y lo dejó tieso, pegado a su sombra.'],
['sapsali','Sapsali','e6','Perro que espanta maldiciones','El pelo le tapa los ojos para que no veas lo que él ve.','c6','Papilla de frijol rojo','Tranquilo. Calma a los demás.','Cuando se asusta, patea el suelo y bota lo que tiene cerca.',
 [['Dormir a los demás','Se echa y todos los animalitos se duermen a su lado.'],['Avisar','Golpea el suelo tres veces cuando hay una maldición cerca.'],['Mostrar los ojos','Se corre el pelo de la cara. Solo tú puedes mirarlo.']],
 ['Tiembla debajo del pelo y no se acerca.','Deja que le saques las hojas del pelo.','Te empuja la mano para que lo sigas peinando.','Se echa encima de ti cuando hay una maldición cerca. No se quita hasta que se va.'],
 'Se asustó, pateó el suelo y lo lanzó contra la reja.'],
['jangsan','Jangsanbeom','e7','Cría de niebla','Es la especie secreta. Tiene el pelo blanco, vive en la niebla y llama a las personas con voces que conocen.','c7','Voces. Léele en voz alta','Solitario. Habla cuando no lo ves.','Si te llama desde afuera, no salgas.',
 [['Decir tu nombre','Te llama con la voz de tu mamá.'],['Quedarse en la niebla','Se queda donde lo dejas, aunque no lo veas.'],['Devolver la voz','Deja de usar una voz cuando se lo pides.']],
 ['Escuchas tu nombre afuera. Son las tres de la mañana.','Te habla con la voz de un vecino.','Aprende a decir «buenas noches».','Te avisa cuando la voz que te llama no es la suya.'],
 'Le gritó al oído con la voz de su cuidador y lo dejó temblando.']],
VIN=[['Desconfiado','v0'],['Dócil','v1'],['Apegado','v2'],['Devoto','v3']],
NIV=[['A prueba','n1'],['De confianza','n2'],['De la casa','n3']],
ANOM=['El agua de los bebederos está negra.','Todos los animalitos miran la misma pared.','Hay huellas de pies mojados que entran al patio y no salen.','No hay luna, pero el patio está iluminado.','Se escucha a la señora Ok Bun llamándolos a comer.'],
SUC=['ataque','robo','visita','compania','imitacion','talismanes','perdida','frio','trueque','tranquila','voz'],
ROT={ataque:'ataque a',robo:'robo a',visita:'visita de',compania:'compañía con',imitacion:'imitación de',talismanes:'talismán caído',perdida:'cría perdida',frio:'frío de umbral',trueque:'trueque con',tranquila:'noche tranquila',voz:'voz de'},
/* premios: carpeta, nombre, cómo lo ganas, texto */
W=[['condecoraciones','Huella tibia','Llega a 20 animalitos y enseña 5 trucos','Saliste adelante con tu guardería. La marca del medio no se enfría.'],
['hazanas','Treinta y cinco platos','Llena tu guardería con 35 animalitos, o ten la más llena cuando cierre el evento','Ya no te quedan platos. Todos comieron.'],
['hazanas','Solo te hace caso a ti','Enséñale los tres trucos a una especie y llega a Devoto con ella','Silbas una vez y viene corriendo. A los demás ni los mira.'],
['hazanas','Volvió a dormir contigo','Cura a un animalito que otro atacó, llega a Devoto con él y enséñale dos trucos','Le quedó una cicatriz. Duerme con ese lado apoyado en ti.'],
['hazanas','El patio sigue en pie','Pasa por cinco líos (ataques, robos o talismanes caídos) y llega a 20 animalitos sin heridos','La reja quedó torcida, pero cierra. Adentro están todos.'],
['hazanas','Uno de cada uno','Junta un Bulgae, un Samjokgu, un Bulgasari, un Imugi, un Samjoko, un Yeou y un Sapsali','Cada uno te dejó una cosa suya. Las llevas en la misma soga.'],
['recuerdos','Canasto vacío','Juega tres turnos','Ahí llegó tu primera cría. Todavía está tibio.'],
['recuerdos','Correa de cáñamo','Enseña tres trucos','De noche tira sola hacia la reja.'],
['recuerdos','Cuenco rasguñado','Da de comer cinco veces','Los rasguños también están por dentro.'],
['recuerdos','Campanilla abollada','Recibe una visita o una noche de compañía','Suena cuando uno de los tuyos se acerca.'],
['recuerdos','Placa de tres patas','Llega a Apegado con tu Samjokgu o tu Samjoko','Si la tocas, la madera está caliente.'],
['recuerdos','Guante chamuscado','Cura a un animalito','Es de la mano izquierda. Tuviste que botar el otro.']];

/* ---------- ayudantes ---------- */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},
ACT=O.act||+(location.pathname.match(/^\/t(\d+)/)||[0,0])[1],AQUI=O.pag||+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1],
ud=O.yo||window._userdata||{},yo=String(ud.user_id>0?ud.user_id:''),jefe=+ud.user_level===1;
if(CSS!=='no'){if(document.readyState==='loading')document.write('<link rel="stylesheet" href="'+CSS+'">');else document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="'+CSS+'">')}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function plano(s){return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
function ic(n){return'<i data-i="'+n+'"></i>'}
function fila(i,t,p,c){return'<div class="grd35-f '+(c||'')+'">'+ic(i)+'<div><b>'+t+'</b>'+(p||'')+'</div></div>'}
function cria(e,t){return'<img src="'+IMG+'corral/'+E[e][0]+'.webp" alt="'+E[e][1]+'" width="'+t+'" height="'+t+'">'}
function foto(w){return IMG+w[0]+'/'+plano(w[1]).replace(/ /g,'-')+'.webp'}
function miles(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' wones'}
function suma(l){return l.reduce(function(a,b){return a+b},0)}
function n1(n,a,b){return n+' '+(n===1?a:b)}
function crias(n){return n1(n,'cría','crías')}
function hoy(){return+new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\D/g,'')}
function sitio(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return''}
function cifra(s){return encodeURIComponent(s).replace(/[^A-Za-z0-9%]/g,function(c){return'%'+c.charCodeAt(0).toString(16)}).replace(/%/g,'_')}
function descifra(s){try{return decodeURIComponent(s.replace(/_/g,'%'))}catch(x){return s}}
function barra(n,c){return'<span class="grd35-ba '+(c||'')+'" style="--n:'+n+'" title="'+n+' de '+LLENO+'"></span>'}
function copia(t,av,ok){function no(){var x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();try{document.execCommand('copy')}catch(e){}x.remove();av.textContent=ok}if(!navigator.clipboard)return no();navigator.clipboard.writeText(t).then(function(){av.textContent=ok},no)}

/* ---------- una guardería ----------
   p mensaje de apertura, k turnos, c animalitos por especie, v vínculo, t trucos, h especie enferma o herida (0 si no hay), hq 1 ataque 2 frío, hu quién la hirió,
   r crías de menos en el próximo turno, pr no la atacan hasta ese turno, cu curaciones, ca especies curadas de un ataque, ch líos, al veces que dio de comer, vi visitas,
   lt último suceso, ut su último turno en el tema, pg y pm página y mensaje, dia y dm turnos de hoy, tr último truco */
var C=['p','k','c','v','t','h','hq','hu','r','pr','cu','ca','ch','al','vi','lt','ut','pg','pm','dia','dm','tr'];
function nueva(){return{h:0,t:0,u:'',fin:0,aq:0,ai:0,au:'',j:{},o:[]}}
function jug(x){return{n:x.n,f:x.f||'',p:x.id,k:0,c:[0,0,0,0,0,0,0,0],v:[0,0,0,0,0,0,0,0],t:[0,0,0,0,0,0,0,0],h:0,hq:0,hu:0,r:0,pr:0,cu:0,ca:0,ch:0,al:0,vi:0,lt:0,ut:0,pg:0,pm:0,dia:0,dm:0,tr:0}}
function total(j){return suma(j.c)}
function trucos(j){return suma(j.t)}
function nivel(j){var t=trucos(j);return t<SUBE[1]?1:t<SUBE[2]?2:3}
function tiene(j){return j.c.map(function(n,i){return n?i:-1}).filter(function(i){return i>-1})}
function guarda(S){return'grd35-s-'+[S.h,S.t,S.u||0,S.fin,S.aq,S.ai,S.au||0].join('-')+S.o.map(function(u){var j=S.j[u];return' grd35-u-'+u+'-'+C.map(function(k){return Array.isArray(j[k])?j[k].map(function(n){return n.toString(36)}).join('.'):(+j[k]).toString(36)}).join('-')+'-'+cifra(j.n)+'-'+cifra(j.f)}).join('')}
function abre(s){var S=nueva();s.split(/\s+/).forEach(function(x){
  if(x.indexOf('grd35-s-')===0){var d=x.slice(8).split('-');S.h=+d[0];S.t=+d[1];S.u=d[2]==='0'?'':d[2];S.fin=+d[3];S.aq=+d[4];S.ai=+d[5];S.au=d[6]==='0'?'':d[6]}
  if(x.indexOf('grd35-u-')===0){var q=x.slice(8).split('-'),j={};C.forEach(function(k,i){var v=q[i+1];j[k]=/^[cvt]$/.test(k)?v.split('.').map(function(n){return parseInt(n,36)||0}):parseInt(v,36)||0});j.n=descifra(q[C.length+1]||'');j.f=descifra(q[C.length+2]||'');S.j[q[0]]=j;S.o.push(q[0])}});return S}
function copiaS(S){return JSON.parse(JSON.stringify(S))}
/* azar fijo: depende del mensaje con que abriste tu guardería y de tu número de turno. Tocar otra vez no lo cambia */
function dado(j,sal){var s=(j.p*2654435761^(j.k+1)*40503^sal*97911)>>>0;return function(n){s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return Math.floor(((t^t>>>14)>>>0)/4294967296*n)}}
/* los tres canastos de este turno: dos abiertos y uno tapado, donde puede venir la especie secreta */
function canastos(j){var r=dado(j,1),a=r(7),b=(a+1+r(6))%7;return[a,b,r(100)<26?7:r(7)]}

/* ---------- el Oráculo del Corral ----------
   elige el suceso y a otro cuidador que de verdad está jugando en el tema */
function activos(S,u){return S.o.filter(function(x){return x!==u&&S.t-S.j[x].ut<=QUIETO})}
function puede(S,u,e,s,x){var j=S.j[u],y=x&&S.j[x],cabe=total(j)<LLENO;
  if(s==='ataque')return!!y&&!y.h&&y.k>=y.pr&&total(y)>1&&total(y)<LLENO&&!j.h;
  if(s==='robo')return!!y&&!y.r&&total(y)<LLENO;
  if(s==='visita')return!!y&&total(y)>3&&total(y)<LLENO&&cabe;
  if(s==='compania')return!!y;
  if(s==='imitacion')return!!y&&trucos(j)>0&&cabe;
  if(s==='talismanes')return!S.aq;
  if(s==='perdida')return cabe;
  if(s==='frio')return total(j)>1&&!j.h;
  if(s==='trueque')return!!y&&j.c[e]>1&&y.c.some(function(n,i){return n>1&&i!==e&&i<7&&!(y.h===i+1)});
  if(s==='voz')return!!y&&!j.c[7]&&cabe;
  return true}
function sortea(S,u,e,curo){var j=S.j[u],r=dado(j,2),ot=activos(S,u),l=[],i,s,x;
  SUC.forEach(function(s){for(i=0;i<PESO[s];i++)l.push(s)});
  for(i=0;i<24;i++){s=l[r(l.length)];x=ot.length?ot[r(ot.length)]:'';
    if(SUC.indexOf(s)+1===j.lt||curo&&/ataque|frio/.test(s))continue;
    if(/talismanes|perdida|frio|tranquila/.test(s))x='';
    if(puede(S,u,e,s,x))return{s:s,x:x}}
  return{s:'tranquila',x:''}}
function pon(j,e,n){n=Math.max(-j.c[e],Math.min(n,LLENO-total(j)));j.c[e]+=n;if(!j.c[e]){j.v[e]=0;if(j.h===e+1)j.h=j.hq=0}return n}
function quiere(j,e,n){j.v[e]=Math.max(0,Math.min(3,j.v[e]+n))}
/* qué hace cada suceso en las dos guarderías */
function pasa(S,u,e,o,dec){var j=S.j[u],y=o.x&&S.j[o.x],r=dado(j,3),z,l,q={s:o.s,x:o.x,y:y?y.n:'',e:e,d:''};
  if(y){l=tiene(y);if(o.s==='trueque')l=l.filter(function(i){return y.c[i]>1&&i!==e&&i<7&&y.h!==i+1});z=q.z=l[r(l.length)]}
  j.lt=SUC.indexOf(o.s)+1;
  if(o.s==='ataque'){q.d=dec==='compensar'&&total(j)>1?'compensar':'contener';y.h=z+1;y.hq=1;y.hu=+u;j.ch++;if(q.d==='compensar'){pon(j,e,-1);pon(y,e,1)}else quiere(j,e,-1)}
  if(o.s==='robo'){quiere(j,e,1);y.r=1;j.ch++}
  if(o.s==='visita'){q.d=dec==='quedar'?'quedar':'devolver';j.vi++;if(q.d==='quedar'){pon(y,z,-1);pon(j,z,1)}else{quiere(j,e,1);quiere(y,z,1)}}
  if(o.s==='compania'){quiere(j,e,1);quiere(y,z,1);j.vi++;y.vi++}
  if(o.s==='imitacion'){q.t=j.tr;pon(j,e,1);pon(y,z,1)}
  if(o.s==='talismanes'){S.ai=q.n=r(ANOM.length);S.aq=3;S.au=u;quiere(j,e,-1);j.ch++}
  if(o.s==='perdida'){q.z=r(7);q.n=pon(j,q.z,r(10)<3?2:1)}
  if(o.s==='frio'){j.h=e+1;j.hq=2}
  if(o.s==='trueque'){pon(j,e,-1);pon(y,z,-1);pon(j,z,1);pon(y,e,1)}
  if(o.s==='tranquila')quiere(j,e,1);
  if(o.s==='voz')pon(j,7,1);
  return q}

/* ---------- un mensaje ---------- */
function aplica(S,x){var j=S.j[x.u],r={q:x.q,x:x};S.h=Math.max(S.h,x.id);
  if(x.q==='cierre'){S.fin=1;return r}
  if(x.q==='ajuste'){S.o.forEach(function(u){if(plano(S.j[u].n)===plano(x.a)){r.m=pon(S.j[u],x.e,x.m);r.e=x.e;r.j=copiaS(S.j[u])}});return r}
  if(x.q==='abrir'){
    if(j){r.ya=1;return r}
    j=S.j[x.u]=jug(x);S.o.push(x.u);j.c[x.e]=1;S.t++;j.ut=S.t;S.u=x.u;j.pg=x.pg;j.pm=x.id;j.dia=x.dia;j.dm=1;r.e=x.e;r.j=copiaS(j);return r}
  if(!j){r.sin=1;return r}
  if(S.fin||total(j)>=LLENO){r.lleno=1;r.j=copiaS(j);return r}
  var e=j.c[x.e]?x.e:tiene(j)[0],q=x.q,cs=canastos(j),n,o;
  if(j.h){q='curar';e=j.h-1}else if(q==='curar')q='cuidar';
  if(q==='ensenar'&&(j.t[e]>2||j.t[e]>=j.v[e])){r.nt=1;q='cuidar'}
  r.q=q;r.e=e;r.v0=j.v[e];
  if(q==='cuidar'){quiere(j,e,1);j.al++}
  if(q==='ensenar'){j.t[e]++;j.tr=e*3+j.t[e]}
  if(q==='curar'){if(j.hq===1)j.ca|=1<<e;r.hq=j.hq;r.hu=S.j[j.hu]?S.j[j.hu].n:'';j.h=j.hq=j.hu=0;j.cu++;quiere(j,e,1);j.pr=j.k+2}
  /* llegan las crías del canasto */
  n=q==='curar'?1:nivel(j);if(j.r){n=Math.max(0,n-1);j.r=0;r.rob=1}
  if(S.aq&&S.au!==x.u){S.aq--;n++;r.an=S.ai}
  r.b=x.b;r.z=cs[x.b-1];r.n=pon(j,r.z,n);
  /* y el suceso. Si la línea trae uno escrito y todavía puede pasar, vale ese */
  o=sortea(S,x.u,e,q==='curar');
  if(x.s&&(x.s!==o.s||x.a)){var t='',amano;S.o.forEach(function(u){if(u!==x.u&&x.a&&plano(S.j[u].n)===plano(x.a))t=u});
    if(x.a&&!t&&(amano=aMano(x.a))){t='0';amano.ut=S.t;S.j[t]=amano}
    else if(x.s!==o.s)r.ojo=1;
    if(puede(S,x.u,e,x.s,t)&&(t||!/^(ataque|robo|visita|compania|imitacion|trueque|voz)$/.test(x.s)))o={s:x.s,x:t}}
  r.o=pasa(S,x.u,e,o,x.d);delete S.j['0'];
  j.k++;S.t++;j.ut=S.t;S.u=x.u;j.pg=x.pg;j.pm=x.id;j.dm=x.dia&&x.dia===j.dia?j.dm+1:1;j.dia=x.dia||j.dia;
  r.j=copiaS(j);return r}
function premios(S,j){var n=total(j),t=trucos(j),g=[],max=Math.max.apply(null,S.o.map(function(u){return total(S.j[u])}).concat(1));
  function dev(f){return j.v.some(function(v,i){return v>2&&f(i)})}
  if(n>=20&&t>=5)g.push(0);if(n>=LLENO||S.fin&&n===max)g.push(1);if(dev(function(i){return j.t[i]>2}))g.push(2);if(dev(function(i){return j.ca>>i&1&&j.t[i]>1}))g.push(3);
  if(j.ch>4&&n>=20&&!j.h)g.push(4);if(j.c.slice(0,7).every(Boolean))g.push(5);
  if(j.k>2)g.push(6);if(t>2)g.push(7);if(j.al>4)g.push(8);if(j.vi)g.push(9);if(j.c[1]&&j.v[1]>1||j.c[4]&&j.v[4]>1)g.push(10);if(j.cu)g.push(11);return g}

/* ---------- lo que se cuenta de cada suceso ---------- */
function cuenta(q,otro){var a=E[q.e],A='tu '+a[1],z=q.z>-1?E[q.z]:null,Z=z?'el '+z[1]+' de '+esc(q.y):'',N=esc(q.y),M=A.charAt(0).toUpperCase()+A.slice(1);
  switch(q.s){
  case'ataque':return{i:'s0',t:M+' atacó al '+z[1]+' de '+N,p:a[11],c:['El '+z[1]+' de '+N+' queda herido. '+N+' tiene que curarlo en su próximo turno.',q.d==='compensar'?'Le regalas a '+N+' una cría de '+a[1]+'.':'Lo encierras solo. Baja 1 nivel el vínculo de '+A+'.'],w:'Escribe cómo los separas y qué le dices a '+N+'.'};
  case'robo':return{i:'s1',t:M+' le robó la comida a '+N,p:'Metió la pata por la reja y se llevó el plato entero.',c:['Sube 1 nivel el vínculo de '+A+'.','A '+N+' le llega 1 cría menos en su próximo turno.'],w:'Escribe dónde escondió la comida y si la devuelves.'};
  case'visita':return{i:'s2',t:'El '+z[1]+' de '+N+' durmió en tu corral',p:'Cuentas a tus animalitos y hay uno de más, acostado en la paja.',c:[q.d==='quedar'?'Te lo quedas. Ganas 1 cría y '+N+' la pierde.':'Lo devuelves. Sube 1 nivel el vínculo de '+A+' y el de ese '+z[1]+'.'],w:'Escribe cómo lo encuentras y qué haces con él.'};
  case'compania':return{i:'s3',t:M+' y el '+z[1]+' de '+N+' se acompañaron',p:'Pasaron la noche pegados a la reja, uno a cada lado, sin hacer ruido.',c:['Sube 1 nivel el vínculo de los dos.'],w:'Escribe qué estaban mirando.'};
  case'imitacion':var t=q.t?E[Math.floor((q.t-1)/3)][9][(q.t-1)%3][0]:'';return{i:'s4',t:'El '+z[1]+' de '+N+' copió tu truco «'+t+'»',p:'Le salió mal. Se apagaron las luces de los dos corrales y quedó todo con ceniza.',c:['Con el ruido aparecen dos crías perdidas: una para ti y otra para '+N+'.'],w:'Escribe cómo prendes la luz y qué ves primero.'};
  case'talismanes':return{i:'s5',t:'Se despegó un talismán de tu reja',p:ANOM[q.n],c:[M+' se asusta. Baja 1 nivel su vínculo.','Los próximos 3 cuidadores que publiquen reciben 1 cría de más, pero tienen que contar en su rol lo que pasa en el patio.'],w:'Escribe cómo pegas el talismán otra vez.'};
  case'perdida':return{i:'s6',t:'Encontraste '+(q.n>1?'dos crías perdidas':'una cría perdida'),p:'Estaba'+(q.n>1?'n':'')+' en la zanja, detrás del muro, con la pata amarrada a una piedra.',c:['Ganas '+q.n+' '+z[1]+'.'],w:'Escribe cómo '+(q.n>1?'las':'la')+' sueltas.'};
  case'frio':return{i:'s7',t:M+' amaneció frío',p:'No se mueve y no quiere comer. Es frío de umbral: les da a las crías que extrañan el lugar de donde vienen.',c:['Queda enfermo. En tu próximo turno tienes que curarlo.'],w:'Escribe cómo lo abrigas.'};
  case'trueque':return{i:'s8',t:'Dos animalitos se cambiaron de corral',p:'Uno de los tuyos amaneció donde '+N+', y el '+z[1]+' de '+N+' amaneció contigo.',c:['Pierdes 1 '+a[1]+' y ganas 1 '+z[1]+'. A '+N+' le pasa al revés.'],w:'Escribe por dónde crees que pasaron.'};
  case'voz':return{i:'s10',t:N+' te llama desde el pozo',p:'Es su voz, pero '+N+' está a tu lado. En el fondo hay una cría blanca de pelo largo.',c:['Ganas 1 Jangsanbeom, la especie secreta.'],w:'Escribe cómo lo sacas del pozo.'};
  default:return{i:'s9',t:'Esta noche no pasó nada',p:M+' se durmió encima de tus pies y no te pudiste mover.',c:['Sube 1 nivel el vínculo de '+A+'.'],w:'Escribe qué hiciste mientras dormía.'}}}
function accion(r){var e=E[r.e],s='';
  if(r.q==='cuidar')return['a1','Le diste de comer a tu '+e[1],e[6]+'. '+(r.j.v[r.e]>r.v0||r.v0<3?'':'Ya no puede quererte más.')];
  if(r.q==='ensenar'){var t=e[9][Math.floor((r.tr||r.j.tr)-1)%3];return['a2','Le enseñaste a tu '+e[1]+': '+t[0].toLowerCase(),t[1]]}
  return['a3','Curaste a tu '+e[1],r.hq===2?'Lo abrigaste toda la noche y volvió a comer.':'Le limpiaste la ceniza y le vendaste la herida'+(r.hu?' que le hizo el animalito de '+esc(r.hu):'')+'.']}
function linea(x){return'CORRAL | '+(x.q==='abrir'?'abrir | '+E[x.e][1]+(x.f?' | '+x.f:''):(x.q==='ensenar'?'enseñar':x.q)+' | '+E[x.e][1]+' | canasto '+x.b+(x.s?' | '+ROT[x.s]+(x.a?' '+x.a:'')+(x.d?' | '+(x.d==='quedar'?'quedártelo':x.d):''):''))}

/* ---------- leer las respuestas ---------- */
var LIN=/^\s*CORRAL\s*\|(.*)$/i;
function numero(a){return+(a.id||'').replace(/\D/g,'')}
function especie(s){s=plano(s||'');for(var i=0;i<8;i++)if(s.indexOf(E[i][0])===0||s===plano(E[i][1]))return i;return-1}
function entiende(t,staff){var d=t.split('|').map(function(s){return s.trim()}),q=plano(d[0]),x={},i,s;
  if(q==='cierre')return staff?{q:q}:null;
  if(q==='ajuste'){x={q:q,a:d[1],e:especie(d[2]),m:parseInt((d[3]||'').replace(/\s/g,''),10)||0};return staff&&x.e>-1?x:null}
  if(!/^(abrir|cuidar|ensenar|curar)$/.test(q))return null;
  x={q:q,e:especie(d[1])};if(x.e<0)return null;
  if(q==='abrir'){if(x.e>6)return null;x.f=(d[2]||'').slice(0,24);return x}
  x.b=Math.min(3,Math.max(1,+(d[2]||'').replace(/\D/g,'')||1));
  if(d[3]){s=plano(d[3]);for(i=0;i<SUC.length;i++){var k=plano(ROT[SUC[i]]),c=k.split(' ')[0];if(s.indexOf(c)===0){x.s=SUC[i];x.a=s.indexOf(k)===0&&/ (a|de|con)$/.test(k)?d[3].trim().slice(k.length).trim():'';break}}}
  x.d=/^quedar/.test(plano(d[4]||''))?'quedar':/^compensar|^devolver|^contener/.test(plano(d[4]||''))?plano(d[4]):'';
  return x}
function lee(a,borra,pg){var e=$('.ep-nom a[href^="/u"]',a),id=numero(a),z=$('.content',a),x=null,n,l=[];
  if(!e||!id||!z||$('.grd35',a))return null;
  var caja=$('.grd35-m',z),w=document.createTreeWalker(z,NodeFilter.SHOW_TEXT);while(n=w.nextNode())if(!n.parentNode.closest('blockquote,code'))l.push(n);
  l.forEach(function(n){var antes=n.nodeValue.split('\n'),queda=antes.filter(function(f){var t=f.replace(/\s+/g,' ').match(LIN),y=t&&entiende(t[1],a.classList.contains('group-1'));if(!y)return 1;
      if(!x){x=y;x.id=id;x.u=(e.getAttribute('href').match(/\d+/)||[''])[0];x.n=e.textContent.trim();x.pg=pg;x.ed=/Última edición por/i.test(a.textContent)?1:0;x.dia=0}return 0});
    if(borra&&queda.length<antes.length){if(queda.join('').trim())n.nodeValue=queda.join('\n');else{var b=n.nextSibling;if(b&&b.nodeName==='BR')b.remove();n.nodeValue=''}}});
  if(x&&caja){var k=caja.getAttribute('class')||'',d=k.match(/grd35-d-(\d+)/);if(d)x.dia=+d[1];if(/grd35-s-/.test(k))x.p=k}
  if(borra&&caja)caja.remove();
  return x}
/* guarda lo leído de cada página. Una página llena ya no cambia; la última se vuelve a leer */
var KEY='corral'+ACT,G={},paso=AQUI,ult=AQUI;
try{G=JSON.parse(sitio(KEY)||'{}')}catch(e){}
function mcd(a,b){return b?mcd(b,a%b):a}
function mira(d,s,borra){var l=[],ids=[1e9];
  $$('article.ep',d).forEach(function(a){var i=numero(a),x=lee(a,borra,s);if(i&&(!s||!$('.grd35',a)))ids.push(i);if(x)l.push(x)});
  $$('a[href*="/t'+ACT+'p"]',d).forEach(function(a){var n=+(a.getAttribute('href').match(/\/t\d+p(\d+)/)||[0,0])[1];if(n){ult=Math.max(ult,n);paso=mcd(paso,n)}});
  G[s]={t:Date.now(),l:l,a:Math.min.apply(null,ids),ll:s<ult};sitio(KEY,JSON.stringify(G))}
function pide(u,o){return fetch(u,o).then(function(r){return r.text()}).then(function(t){return new DOMParser().parseFromString(t,'text/html')})}
function trae(n,ya){var g=G[n];
  if(!ya&&(n===AQUI&&g||g&&Date.now()-g.t<(g.ll?432e5:12e4)))return Promise.resolve();
  return pide('/t'+ACT+(n?'p'+n:'')+'-').then(function(d){if(!$('article.ep',d))throw 0;mira(d,n);return new Promise(function(si){setTimeout(si,700)})})}
/* junta los mensajes de la página «hasta» y de las anteriores, hasta hallar una cuenta guardada antes del mensaje «tope» */
function junto(hasta,tope){var s=hasta,l=[];
  function base(){for(var i=l.length;i--;)if(l[i].p&&l[i].id<tope){var h=+(l[i].p.match(/grd35-s-(\d+)/)||[0,0])[1];if(s===0||G[s].a<=h)return i}return-1}
  return(function otra(){return trae(s).then(function(){l=G[s].l.concat(l).sort(function(a,b){return a.id-b.id});
    if(base()<0&&s>0&&paso){s=Math.max(0,s-paso);return otra()}
    return{l:l,i:base()}})})()}
function juega(m){var S=nueva(),R={},l=m.l;if(m.i>-1){S=abre(l[m.i].p);var h=S.h;l=l.filter(function(x){return x.id>h})}
  l.forEach(function(x){R[x.id]=aplica(S,x)});return{S:S,R:R}}
function global(ya){return(function otra(n){return trae(n,ya).then(function(){return ult>n?otra(ult):junto(ult,1e9)})})(ult).then(function(m){return recuerda(juega(m).S)})}
function recuerda(S){sitio(KEY+'s',JSON.stringify(S));return S}

/* ---------- la ficha que sale debajo de cada respuesta ---------- */
function caja(h,c){var t=document.createElement('div');t.className='grd35-t '+(c||'');t.innerHTML=h;return t}
function estado(S,j){return j.h?'<em class="mal">'+ic(j.hq===1?'her':'s7')+(j.hq===1?'Herido':'Enfermo')+'</em>':'<em>'+ic('sano')+'Sano</em>'}
function tarjeta(r){var x=r.x,j=r.j,av='';
  if(r.q==='cierre')return caja(ic('guarderias')+'<div><h4>La guardería cerró</h4>Ya no llegan más crías. En el registro de arriba está lo que ganó cada cuidador. El staff lo entrega a mano.</div>','uno');
  if(r.q==='ajuste')return j?caja(ic('staff')+'<div><h4>Cambio del staff</h4>'+esc(j.n)+': '+(r.m>0?'+':'')+r.m+' '+E[r.e][1]+'. Ahora tiene '+total(j)+' de '+LLENO+'.</div>','uno'):null;
  if(r.ya)return caja(ic('guarderias')+'<div><h4>Ya tienes una guardería</h4>Esta línea no cuenta. Sigue con la que abriste primero.</div>','uno');
  if(r.sin)return caja(ic('guarderias')+'<div><h4>Todavía no tienes guardería</h4>Este turno no cuenta. Primero ábrela en el Oráculo del Corral.</div>','uno');
  if(r.lleno)return caja(ic('guarderias')+'<div><h4>Este turno ya no suma</h4>'+(total(j)>=LLENO?'Tu guardería está llena.':'El evento ya cerró.')+' Puedes seguir roleando aquí.</div>','uno');
  if(x.ed)av+='<small>'+ic('editar')+'Este mensaje fue editado.</small>';
  if(r.ojo&&jefe)av+='<small>'+ic('staff')+'Solo lo ves tú: el suceso escrito no es el que tocaba en este turno. Puede ser que otra persona publicara al mismo tiempo.</small>';
  if(r.q==='abrir')return caja(cria(r.e,132)+'<div><h4>Abriste tu guardería</h4>'+fila('canasto','Tu primera cría es un '+E[r.e][1]+(j.f?': '+esc(j.f):''),E[r.e][10][0])+fila(E[r.e][5],'Qué come',E[r.e][6]+'.')+av+'</div><div class="grd35-tl"><b>1</b><span>de '+LLENO+'</span>'+barra(1)+'</div>');
  var a=accion(r),q=cuenta(r.o),h=fila(a[0],a[1],a[2]);
  if(r.nt)h+=fila('v0','Todavía no aprende','Ese truco pide más vínculo. Este turno le diste de comer.');
  h+=fila('canasto',r.n?(r.n>1?'Llegaron ':'Llegó ')+r.n+' '+E[r.z][1]+(r.b===3?' en el canasto tapado':''):'El canasto llegó vacío',(r.rob?'Una cría se fue: te habían robado la comida. ':'')+(r.an>-1?'Una llegó asustada: '+ANOM[r.an].charAt(0).toLowerCase()+ANOM[r.an].slice(1):''));
  return caja(cria(r.e,132)+'<div><h4>Turno '+j.k+'</h4>'+h+'<div class="grd35-su">'+ic(q.i)+'<div><b>'+q.t+'</b>'+q.p+'<p>'+q.c.join(' ')+'</p></div></div>'+av+'</div><div class="grd35-tl"><b>'+total(j)+'</b><span>de '+LLENO+'</span>'+barra(total(j))+'<span>'+n1(trucos(j),'truco','trucos')+'</span>'+(total(j)>=LLENO?'<em>Guardería llena</em>':j.h?'<em class="mal">'+(j.hq===1?'Herido':'Enfermo')+': '+E[j.h-1][1]+'</em>':'')+'</div>')}
function respuestas(R){$$('article.ep').forEach(function(a){var r=R[numero(a)],z=$('.content',a),t;if(!r||!z||$('.grd35-t',z)||!(t=tarjeta(r)))return;z.appendChild(t)})}

/* ---------- la página del evento ---------- */
var P,S0=nueva(),sel={q:'',e:-1,b:0,d:'',o:0},ver=0,todos=0,txt=0;
function prende(l,f){l.forEach(function(x){var on=f(x);x.classList.toggle('on',on);if(x.tagName==='BUTTON')x.setAttribute('aria-pressed',on)})}
function abreP(k,baja){if(P.classList.contains('todo')){$('.grd35-p[data-p="'+k+'"]',P).scrollIntoView({behavior:'smooth',block:'start'});return}
  prende($$('.grd35-nv [data-p]',P),function(b){return b.dataset.p===k});$$('.grd35-p',P).forEach(function(p){p.classList.toggle('on',p.dataset.p===k)});sitio('corral-p',k);if(baja)$('.grd35-nv',P).scrollIntoView({behavior:'smooth',block:'start'})}
function bestia(i){var e=E[i];ver=i;prende($$('.grd35-be button',P),function(b){return+b.dataset.e===i});
  $('.grd35-fi',P).innerHTML='<div class="grd35-fa">'+cria(i,236)+'<h4>'+e[1]+'</h4><b>'+e[3]+'</b></div><div class="grd35-fd"><p class="grd35-cu">'+e[4]+'</p><div class="grd35-g3">'+fila(e[5],'Come',e[6]+'.')+fila('caracter','Carácter',e[7])+fila('ojo','Ten cuidado',e[8])+'</div><div class="grd35-tv"><div><h5>'+ic('a2')+'Trucos</h5><ol>'+e[9].map(function(t){return'<li><b>'+t[0]+'</b>'+t[1]+'</li>'}).join('')+'</ol></div><div><h5>'+ic('vinculo')+'Vínculo</h5><ul>'+e[10].map(function(t,k){return'<li>'+ic(VIN[k][1])+'<div><b>'+VIN[k][0]+'</b>'+t+'</div></li>'}).join('')+'</ul></div></div></div>'}
function pagina(){
  $$('.grd35-nv [data-p]',P).forEach(function(b){b.onclick=function(){abreP(b.dataset.p)}});
  $$('[data-ir]',P).forEach(function(b){b.onclick=function(){abreP(b.dataset.ir,1)}});
  var t=$('.grd35-vt',P);function todo(on){P.classList.toggle('todo',on);t.lastChild.nodeValue=on?'Ver por partes':'Ver todo junto';sitio('corral-t',on?'1':null)}
  t.onclick=function(){todo(!P.classList.contains('todo'))};if(sitio('corral-t'))todo(true);
  var k=sitio('corral-p');if(k&&$('.grd35-p[data-p="'+k+'"]',P))abreP(k);
  $('.grd35-be',P).innerHTML=E.map(function(e,i){return'<button type="button" data-e="'+i+'">'+cria(i,76)+'<b>'+ic(e[2])+e[1]+'</b></button>'}).join('');
  $$('.grd35-be button',P).forEach(function(b){b.onclick=function(){bestia(+b.dataset.e)}});bestia(0);
  $('.grd35-pr',P).innerHTML=W.map(function(w,i){return'<li data-w="'+i+'"><img src="'+foto(w)+'" alt="" width="80" height="80"><div><small>'+ic({c:'condecoracion',h:'hazana',r:'recuerdo'}[w[0][0]])+{c:'Condecoración, 2.000 wones',h:'Hazaña, 1.000 wones',r:'Recuerdo'}[w[0][0]]+'</small><b>'+w[1]+'</b><p>'+w[2]+'.</p><em>'+w[3]+'</em></div></li>'}).join('');
  $$('.grd35-cd',P).forEach(function(b){b.onclick=function(){copia($('code',b.parentNode).textContent,$('.grd35-av',b.closest('.grd35-p')),'Copiado. Pégalo al final de tu rol.')}});
  if(!jefe)$$('.grd35-st',P).forEach(function(x){x.remove()})}

/* el registro: las filas de los cuidadores se dibujan aquí y el Oráculo las lee de la lista */
function guarderias(S){var ul=$('.grd35-gu',P),l=S.o.slice().sort(function(a,b){return(b===yo)-(a===yo)||total(S.j[b])-total(S.j[a])||trucos(S.j[b])-trucos(S.j[a])});
  $$('.au',ul).forEach(function(x){x.remove()});$$('[data-ejemplo]',ul).forEach(function(x){x.hidden=S.o.length>1});
  $$('[data-cuidador]:not(.au)',ul).forEach(function(li){if($('.grd35-ba',li))return;var n=+li.dataset.animales||1,e=Math.max(0,especie(li.dataset.criatura)),g=plano(li.dataset.estado||'sano')!=='sano';
    li.innerHTML='<div class="n"><b>'+esc(li.dataset.cuidador)+'</b><small>'+(li.hasAttribute('data-ejemplo')?'Ejemplo':'Anotado por el staff')+'</small></div><div class="p">'+barra(n)+'<b>'+n+'</b><small>de '+LLENO+'</small></div><div class="e"><span title="'+E[e][1]+'">'+cria(e,34)+n+'</span></div><div class="d"><span>'+ic('a2')+n1(+li.dataset.trucos||0,'truco','trucos')+'</span><em'+(g?' class="mal">'+ic('her'):'>'+ic('sano'))+esc(li.dataset.estado||'Sano')+'</em></div>'+(li.dataset.link?'<a href="'+esc(li.dataset.link)+'">Ir a su turno</a>':'<i></i>')});
  ul.insertAdjacentHTML('afterbegin',l.map(function(u){var j=S.j[u],n=total(j),g=premios(S,j);
    return'<li class="au'+(u===yo?' yo':'')+'" data-cuidador="'+esc(j.n)+'" data-u="'+u+'" data-criatura="'+tiene(j).map(function(i){return E[i][1]}).join(', ')+'"><div class="n"><b>'+esc(j.n)+'</b><small>'+(n>=LLENO?'Guardería llena':NIV[nivel(j)-1][0])+', '+n1(j.k,'turno','turnos')+'</small></div><div class="p">'+barra(n)+'<b>'+n+'</b><small>de '+LLENO+'</small></div><div class="e">'+tiene(j).map(function(i){return'<span title="'+E[i][1]+': '+VIN[j.v[i]][0]+', '+n1(j.t[i],'truco','trucos')+'">'+cria(i,34)+j.c[i]+'</span>'}).join('')+'</div><div class="d"><span>'+ic('a2')+n1(trucos(j),'truco','trucos')+'</span>'+estado(S,j)+'</div><a href="/t'+ACT+(j.pg?'p'+j.pg:'')+'-#'+j.pm+'">Ir a su turno</a>'+(jefe&&g.length?'<p>'+ic('premios')+'Ha ganado: '+g.map(function(i){return W[i][1]}).join(', ')+'. Le tocan '+miles(suma(g.map(function(i){return PAGA[W[i][0]]})))+'.</p>':'')+'</li>'}).join(''));
  $('.grd35-qn',P).textContent=S.o.length;
  var b=$('.grd35-bu input',P);b.oninput=function(){var q=plano(b.value);$$('li',ul).forEach(function(li){li.hidden=li.hasAttribute('data-ejemplo')&&S.o.length>1||q&&plano(li.dataset.cuidador).indexOf(q)<0})};
  var h=$('.grd35-an',P);h.hidden=!S.aq||S.fin||!S.j[yo]||S.au===yo||total(S.j[yo])>=LLENO;if(S.aq)$('div',h).innerHTML='<b>Hay un talismán caído</b>'+ANOM[S.ai]+' Si cuentas esto en tu rol, te llega 1 cría de más. Quedan '+S.aq+'.'}
/* los nombres que puede elegir el Oráculo salen de las filas del registro (data-cuidador). Las de ejemplo solo sirven para probar */
function filas(){return P?$$('.grd35-gu [data-cuidador]:not(.au)',P):[]}
function deFila(li){var j=jug({n:li.dataset.cuidador,id:7}),e=Math.max(0,especie(li.dataset.criatura)),n=Math.max(1,+li.dataset.animales||1);j.c[e]=n;if(n>4){j.c[e]=n-3;j.c[(e+3)%7]=3}j.v[e]=2;return j}
function aMano(n){var l=filas().filter(function(li){return plano(li.dataset.cuidador)===plano(n)});return l.length?deFila(l[0]):null}
function corrales(){var S=copiaS(S0),hay=S.o.some(function(u){return u!==yo});
  filas().forEach(function(li,i){if(li.hasAttribute('data-ejemplo')&&(hay||!jefe))return;var j=deFila(li);j.ut=S.t;S.j['9000'+i]=j;S.o.push('9000'+i)});return S}

/* ---------- tu turno ---------- */
function mio(){return S0.j[yo]}
function traba(){var j=mio();
  if(!yo)return'Conéctate con tu cuenta para jugar.';
  if(S0.fin)return'El evento ya cerró.';
  if(j&&total(j)>=LLENO)return'Tu guardería está llena. Puedes seguir roleando en una respuesta normal.';
  if(j&&j.dia===hoy()&&j.dm>=TOPE)return'Ya jugaste tus '+TOPE+' turnos de hoy. Vuelve mañana.';
  if(j&&S0.u===yo&&activos(S0,yo).length)return'Espera a que otro cuidador publique su turno.';
  return''}
function turnoX(S){var j=S.j[yo];return{q:sel.q,e:sel.e,b:sel.b,d:sel.d,id:S.h+1,u:yo,n:j?j.n:ud.username,pg:0,dia:hoy()}}
/* juega tu turno en una copia, para saber qué va a pasar antes de publicarlo */
function previa(){var S=corrales();return aplica(S,turnoX(S))}
function manda(){var r,x;if(!mio())return sel.e<0?'':linea({q:'abrir',e:sel.e,f:$('.grd35-nm',P)?$('.grd35-nm',P).value.replace(/[|<>\[\]]/g,'').trim().slice(0,24):''});
  if(!sel.o)return'';r=previa();x={q:sel.q,e:sel.e,b:sel.b,s:r.o.s,a:r.o.y,d:r.o.d};return linea(x)}
function pinta(){if(!P)return;var j=mio(),no=traba(),T=$('.grd35-tu',P),n=j?total(j):0,h='',en=j&&j.h;
  $('.grd35-co b',P).textContent=n;$('.grd35-co .grd35-ba',P).style.setProperty('--n',n);$('.grd35-co small',P).textContent=j?'de '+LLENO+' animalitos en tu guardería':'de '+LLENO+'. Todavía no abres tu guardería';
  if(j)prende($$('.grd35-pr li',P),function(l){return premios(S0,j).indexOf(+l.dataset.w)>-1});
  prende($$('.grd35-nl li',P),function(l){return j&&+l.dataset.n===nivel(j)});
  T.className='grd35-tu'+(no?' no':'')+(j?'':' nuevo');
  if(!j)h='<div class="grd35-pa"><h4><s>1</s>Elige tu primera cría</h4><div class="grd35-es">'+E.slice(0,7).map(function(e,i){return'<button type="button" data-e="'+i+'">'+cria(i,62)+'<b>'+e[1]+'</b><small>'+e[3]+'</small></button>'}).join('')+'</div></div><div class="grd35-pa"><h4><s>2</s>Ponle un nombre</h4><input class="grd35-nm" type="text" maxlength="24" placeholder="Por ejemplo, Carboncito" aria-label="Nombre de tu cría"></div>';
  else{
    if(en){sel.q='curar';sel.e=j.h-1}else if(sel.q==='curar'){sel.q='';sel.e=-1}
    if(sel.e>-1&&!j.c[sel.e])sel.e=-1;
    var pue=sel.e>-1&&j.t[sel.e]<3&&j.t[sel.e]<j.v[sel.e],tr=sel.e>-1&&j.t[sel.e]<3?E[sel.e][9][j.t[sel.e]]:null;if(sel.q==='ensenar'&&!pue)sel.q='';
    h='<div class="grd35-pa"><h4><s>1</s>'+(en?'Cura a tu '+E[sel.e][1]:'Elige a quién atiendes')+'</h4>'+(en?'<div class="grd35-he">'+cria(sel.e,92)+'<p>'+(j.hq===1?'Lo atacó un animalito'+(S0.j[j.hu]?' de '+esc(S0.j[j.hu].n):'')+'. Tiene ceniza en la herida.':'Está helado y no quiere comer.')+' Este turno es para él: límpialo, véndalo y cálmalo. Su vínculo sube 1 nivel y te llega 1 cría.</p></div>':'<div class="grd35-es">'+tiene(j).map(function(i){return'<button type="button" data-e="'+i+'">'+cria(i,62)+'<b>'+E[i][1]+' <i class="x">'+j.c[i]+'</i></b><small>'+ic(VIN[j.v[i]][1])+VIN[j.v[i]][0]+', '+n1(j.t[i],'truco','trucos')+'</small></button>'}).join('')+'</div><div class="grd35-aq"><button type="button" data-q="cuidar"'+(sel.e<0?' disabled':'')+'>'+ic('a1')+'<span><b>Darle de comer</b>'+(sel.e<0?'Sube su vínculo':E[sel.e][6]+'. '+(j.v[sel.e]<3?'Sube a '+VIN[j.v[sel.e]+1][0]:'Ya es Devoto'))+'</span></button><button type="button" data-q="ensenar"'+(pue?'':' disabled')+'>'+ic('a2')+'<span><b>Enseñarle un truco</b>'+(sel.e<0?'Hace que lleguen más crías':!tr?'Ya sabe los tres':pue?tr[0]:'Primero tiene que ser '+VIN[j.t[sel.e]+1][0])+'</span></button></div>')+'</div>';
    var cs=canastos(j),cu=en?1:0,ni=nivel(j);if(!cu)cu=sel.q==='ensenar'&&trucos(j)+1>=SUBE[1]&&trucos(j)+1<SUBE[2]?2:sel.q==='ensenar'&&trucos(j)+1>=SUBE[2]?3:ni;if(j.r)cu=Math.max(0,cu-1);if(S0.aq&&S0.au!==yo)cu++;cu=Math.min(cu,LLENO-n);
    h+='<div class="grd35-pa"><h4><s>2</s>Elige un canasto</h4><div class="grd35-ca">'+cs.map(function(c,i){return'<button type="button" data-b="'+(i+1)+'">'+(i<2?cria(c,62):'<img src="'+IMG+'recuerdos/canasto-vacio.webp" alt="" width="62" height="62">')+'<span><b>'+(i<2?E[c][1]:'Tapado')+'</b>'+(i<2?'Viene'+(cu===1?' ':'n ')+cu:'No se ve qué hay. Puede venir la especie secreta.')+'</span></button>'}).join('')+'</div>'+(j.r?'<small class="grd35-no">Te robaron la comida: este turno llega 1 cría menos.</small>':'')+'</div>';
    var lis=sel.q&&sel.e>-1&&sel.b;if(!lis)sel.o=0;
    h+='<div class="grd35-pa or"><h4><s>3</s>Pregúntale al Oráculo</h4>'+(sel.o?oraculo():'<div class="grd35-or0">'+ic('oraculo')+'<div><p>'+(lis?'Toca el botón para saber qué hicieron tus animalitos esta noche.':'Primero termina los pasos 1 y 2.')+' El Oráculo elige a otro cuidador que esté jugando en el tema. Tocar otra vez no cambia el resultado.</p><button type="button" class="grd35-bo" data-or'+(lis&&!no?'':' disabled')+'>'+ic('s5')+'Consultar el Oráculo</button></div></div>')+'</div>'}
  T.innerHTML=h;
  var va=!j?sel.e>-1:sel.o;$('.grd35-pu h4',P).innerHTML='<s>'+(j?4:3)+'</s>'+(j?'Escribe tu rol':'Cuenta cómo llegas al patio');
  $('.grd35-pb',P).lastChild.nodeValue=j?'Publicar mi turno':'Abrir mi guardería';$('.grd35-pb',P).disabled=!!no||!va;$('.grd35-cr',P).disabled=!va;
  $('.grd35-cr',P).lastChild.nodeValue=j?'Copiar resultado para mi post':'Copiar mi código';
  $('.grd35-li',P).textContent=va?manda():'Aquí sale tu código cuando termines los pasos.';
  avisa(no);enlaza(T)}
function oraculo(){var r=previa(),q=cuenta(r.o),j=mio(),ej=r.o.x&&filas().some(function(li){return li.hasAttribute('data-ejemplo')&&li.dataset.cuidador===r.o.y});
  return'<div class="grd35-su g">'+ic(q.i)+'<div><b>'+q.t+'</b>'+q.p+'</div></div>'+(r.o.s==='ataque'?'<div class="grd35-de"><button type="button" data-d="contener">'+ic('contener')+'<span><b>Encerrarlo</b>Tu '+E[r.o.e][1]+' baja 1 nivel de vínculo</span></button><button type="button" data-d="compensar">'+ic('trato')+'<span><b>Compensar</b>Le regalas 1 '+E[r.o.e][1]+' a '+esc(r.o.y)+'</span></button></div>':r.o.s==='visita'?'<div class="grd35-de"><button type="button" data-d="devolver">'+ic('s3')+'<span><b>Devolverlo</b>Sube el vínculo de los dos</span></button><button type="button" data-d="quedar">'+ic('robar')+'<span><b>Quedártelo</b>Ganas 1 cría y '+esc(r.o.y)+' la pierde</span></button></div>':'')+'<ul class="grd35-qc">'+q.c.map(function(c){return'<li>'+c+'</li>'}).join('')+'<li><b>'+q.w+'</b></li></ul>'+(ej?'<small class="grd35-no">'+esc(r.o.y)+' es un ejemplo para probar. Cuando jueguen más cuidadores, salen ellos.</small>':'')}
function enlaza(T){
  $$('.grd35-es button',T).forEach(function(b){b.onclick=function(){sel.e=+b.dataset.e;if(mio()){if(!sel.q)sel.q='cuidar'}var v=$('.grd35-nm',P);v=v?v.value:'';pinta();v&&($('.grd35-nm',P).value=v);v&&dice()}});
  $$('[data-q]',T).forEach(function(b){b.onclick=function(){sel.q=b.dataset.q;pinta()}});
  $$('[data-b]',T).forEach(function(b){b.onclick=function(){sel.b=+b.dataset.b;pinta()}});
  $$('[data-d]',T).forEach(function(b){b.onclick=function(){sel.d=b.dataset.d;pinta()}});
  var o=$('[data-or]',T),n=$('.grd35-nm',T);if(o)o.onclick=function(){sel.o=1;pinta()};if(n)n.oninput=dice;
  prende($$('.grd35-es button',T),function(b){return+b.dataset.e===sel.e});prende($$('[data-q]',T),function(b){return b.dataset.q===sel.q});prende($$('[data-b]',T),function(b){return+b.dataset.b===sel.b});
  var d=sel.o&&mio()?previa().o.d:'';prende($$('[data-d]',T),function(b){return b.dataset.d===d})}
function dice(){$('.grd35-li',P).textContent=sel.e>-1?manda():'Aquí sale tu código cuando termines los pasos.'}
function palabras(s){return(s.replace(/\[[^\]]*\]|<[^>]*>/g,' ').match(/\S+/g)||[]).length}
function avisa(s){var n=palabras(txt.value);$('.grd35-ps .grd35-av',P).textContent=s||n+' de '+MIN+' palabras'}
/* publica el turno solo: junta tu rol con la línea y con la cuenta de todas las guarderías */
function publica(){var rol=txt.value.trim(),b=$('.grd35-pb',P),antes=manda(),faltan=MIN-palabras(rol);
  if(!antes)return avisa('Te falta terminar los pasos de arriba.');
  if(faltan>0){avisa('Te faltan '+faltan+' palabras.');txt.focus();return}
  b.disabled=true;avisa('Publicando…');
  global(1).then(function(S){S0=S;var no=traba();guarderias(S);
    if(no||manda()!==antes){pinta();avisa(no||'Otro cuidador publicó recién y cambió tu resultado. Míralo otra vez y publica.');return}
    return pide('/post?t='+ACT+'&mode=reply').then(function(p){var f=($('textarea[name=message]',p)||{}).form;if(!f)throw 0;
      var fd=new FormData(f);fd.set('message',rol+'\n\n<div class="grd35-m grd35-d-'+hoy()+' '+guarda(S0)+'">'+antes+'</div>');fd.set('post','Enviar');fd.delete('preview');fd.delete('draft');
      return pide(f.getAttribute('action')||'/post',{method:'POST',body:fd})
    }).then(function(p){var a=$('a[href^="/t'+ACT+'"][href*="#"]',p),u;if(!a)throw 0;sitio('corral-rol',null);txt.value='';u=a.getAttribute('href');location.href=u;if(u.split('#')[0]===location.pathname)location.reload()})
  }).catch(function(){pinta();avisa('No se pudo publicar. Tu rol sigue aquí. Espera un momento y prueba otra vez, o copia el código y responde a mano.')})}

/* ---------- arranque ---------- */
function empieza(){P=$('.grd35');
  /* desde la página 2, la guardería se trae del primer mensaje */
  if(!P){if(AQUI&&!empieza.v){empieza.v=1;pide('/t'+ACT+'-').then(function(d){var a=$('article.ep:has(.grd35)',d),b=$('article.ep');if(a&&b){b.parentNode.insertBefore(document.adoptNode(a),b);empieza()}})}return}
  txt=$('.grd35-pu textarea',P);txt.value=sitio('corral-rol');txt.oninput=function(){avisa(traba());sitio('corral-rol',txt.value)};
  $('.grd35-pb',P).onclick=publica;
  $('.grd35-cr',P).onclick=function(){copia(manda(),$('.grd35-ps .grd35-av',P),'Copiado. Pégalo al final de tu rol, en la respuesta normal.')};
  mira(document,AQUI,1);pagina();
  try{S0=JSON.parse(sitio(KEY+'s'))||nueva()}catch(e){S0=nueva()}
  guarderias(S0);pinta();
  junto(AQUI,G[AQUI].a).then(function(m){var x=juega(m);respuestas(x.R);return AQUI===ult?recuerda(x.S):global()}).then(function(S){S0=S;guarderias(S);pinta()},function(){})}
if(O.prueba)window.corralP={E:E,W:W,SUC:SUC,nueva:nueva,aplica:aplica,guarda:guarda,abre:abre,premios:premios,total:total,trucos:trucos,nivel:nivel,canastos:canastos,entiende:entiende,linea:linea,cuenta:cuenta,juega:juega,tarjeta:tarjeta,accion:accion,pon:function(S){S0=S;guarderias(S);pinta()},sel:sel};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();

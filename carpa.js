/* Ábreme, soy yo: el evento del campamento.
   Trabaja en la página del evento (.carpa) y en los temas con la etiqueta «Carpa».
   Lo que pasa depende del número del tema, de la hora y de quién escribe, no de un dado.
   La Cordura de la noche se cuenta aquí, con los mensajes del tema. La del perfil no se toca. */
(function(){
if(window.carpaYa)return;window.carpaYa=1;
/* ---------- lo que se cambia al publicar ---------- */
var F=window.CARPA||{},
ACT=F.act||153, /* número del tema del evento (153 es la plantilla) */
ZONA=F.zona||33, /* foro donde se abren los temas: Observatorio Byeolbit */
IMG=F.img||'https://cdn.jsdelivr.net/gh/hwangcheonrpg/imagenes2@076db3b14b/',
CSS=F.css||(document.currentScript?document.currentScript.src.replace('carpa.js','carpa.css'):'no'), /* la hoja va al lado de este archivo */
CABEN=4, /* frascos que caben en la mochila */
/* ---------- las horas: hora, nombre, cuánto baja si aciertas (si fallas, el doble), texto ---------- */
HO=[['22:00','Instalación',10,'Llegan al claro, arman la carpa y prenden el farol.'],
['00:00','Primer silencio',15,'Se callan los grillos y el viento. Solo se oye lo que pasa cerca de la carpa.'],
['02:00','Niebla cerrada',20,'La niebla tapa los pinos. Desde la carpa no se ve el camino.'],
['04:00','Hora muerta',25,'Es la peor hora. Aquí se usan los frascos buenos.'],
['05:30','Amanecer',15,'Falta poco para el sol. No salgas antes de tiempo.']],
/* ---------- frascos: nombre, qué es, cuánto sube, qué tiene de malo, lo que sale en la tarjeta ---------- */
FR={
ssuktang:['Ssuktang','Té de artemisa amarga.',20,'Te hiela la garganta. En ese mensaje hablas bajito.','Está tibio y amargo. Se te hiela la garganta y hablas bajito.'],
agua:['Agua de Unamsa','Agua del manantial del templo, sellada con cera.',35,'Nada.','Rompes la cera y bebes. Sabe a piedra limpia.'],
ceniza:['Ceniza de pino e incienso','Se echa en agua y se bebe de un trago.',45,'El olor atrae pasos. En el turno siguiente bajas 10 % más.','Sabe a humo. El olor sale de la carpa y se va hacia los pinos.'],
licor:['Licor de raíz negra','El monje lo guarda para cuando estás muy mal.',40,'Solo sirve con menos de 20 %. Tu próximo aviso trae mal la hora.','Quema al bajar. El reloj se te borra por un rato.'],
sal:['Sal gruesa con azufaifa','Una bolsa de sal con tres frutos secos.',10,'Sube poco, pero perdona un fallo.','Te pones la sal en la lengua y guardas la bolsa en la mano.'],
tonico:['Ssanghwatang','Tónico de raíces, dulce y espeso.',15,'Les sube a los dos, pero te da sueño en ese mensaje.','Está dulce y espeso. Lo comparten, y a ti se te cierran los ojos.']},
/* ---------- lo que pasa: hora, qué es (c ruido, f algo que ves, m la voz), texto, si aciertas, si fallas ---------- */
SU=[
['jangseung',0,'f','Los dos jangseung del camino miraban hacia afuera cuando llegaste. Ahora miran tu carpa.','Subes la luz y los postes vuelven a mirar el camino.','Los postes se acercaron. Ahora están a dos pasos de la carpa.'],
['martillo',0,'c','Clavas la última estaca y oyes un martillo detrás de ti. Da los mismos golpes que diste tú.','No te mueves durante un rato y los golpes paran.','El martillo contesta cada ruido que haces. No te deja pensar.'],
['pinos',0,'m','Tu pareja te llama desde los pinos para mostrarte una cosa. Tu pareja está a tu lado, doblando la lona.','Su mano está tibia. La voz de los pinos se calla.','Das tres pasos hacia los pinos antes de darte cuenta.'],
['piedras',0,'f','Las piedras del seonangdang estaban en una torre. Ahora están en el suelo, en círculo, alrededor de la carpa.','Con más luz encuentras todas las piedras y vuelves a apilarlas.','Hay una piedra dentro de la carpa, encima de tu saco.'],
['grillos',0,'c','Los grillos se callan, todos a la vez. Después oyes pasos en las hojas. Paran cuando te mueves.','Los pasos dan la vuelta y se van. Vuelven los grillos.','Los pasos aprenden cómo caminas. Ahora suenan como los tuyos.'],
['golpes',1,'c','Golpean una varilla de la carpa. Te tocas el cuello: va al ritmo de tu pulso.','Tu pulso se calma y los golpes paran.','Los golpes van más rápido. Tu corazón también.'],
['brujula',1,'f','La brújula apunta hacia abajo, al suelo que está debajo de tu saco de dormir.','Acercas el farol y la aguja vuelve al norte.','Pones la mano en el suelo y desde abajo te empujan.'],
['risa',1,'m','Tu pareja se ríe afuera de la carpa. Adentro, tu pareja te mira sin reírse.','Le tomas la mano. La risa de afuera se corta.','Te ríes tú también, sin ganas, y no puedes parar.'],
['una',1,'c','Raspan la lona con una uña. Empieza abajo y sube hasta la altura de tu cara.','La uña baja otra vez y se va por el lado de los pinos.','La uña dibuja tu cara en la lona.'],
['sentada',1,'f','Hay una sombra sentada al otro lado de la lona. Tiene tu misma postura.','Con más luz, la sombra se borra.','Levantas la mano. La sombra la levantó antes que tú.'],
['dokkaebi',2,'f','Hay una luz azul entre los pinos, a la altura de tus ojos. Está más cerca que hace un minuto.','Tu farol brilla más que la luz azul, y la luz se aleja.','La luz azul avanza. Tu mano se ve de color azul.'],
['zapatos',2,'f','En la entrada hay un par de zapatos mojados, bien ordenados. Son de tu número.','Con luz no hay zapatos. Solo queda el suelo mojado.','Te miras los pies. Los zapatos de la entrada son los tuyos.'],
['vueltas',2,'c','Caminan alrededor de la carpa. Cuentas doce vueltas. En la número trece se paran al lado de tu cabeza.','Pasa un rato largo. Los pasos siguen hacia el Observatorio.','Los pasos empiezan otra vez, ahora por dentro de la carpa.'],
['oido',2,'m','Tu pareja te habla al oído y te pide que salgan juntos. Tu pareja está en el otro rincón de la carpa.','Tomas su mano y la voz se va de tu oído.','Abres el cierre hasta la mitad. Tu pareja te agarra del brazo.'],
['troncos',2,'f','Los pinos cambiaron de lugar. Donde estaba el camino ahora hay troncos.','Subes el farol y encuentras el camino entre dos troncos.','Cuentas los troncos. Cada vez son más.'],
['abreme',3,'m','Tu pareja te pide desde afuera que le abras. Dice que tiene frío. Tu pareja duerme frente a ti.','La mano que tomas está tibia. Afuera dejan de llamar.','Abres un poco. Entra una mano fría y tarda en salir.'],
['llanto',3,'m','La voz de tu pareja llora detrás de la lona. Dice que quien duerme contigo es otra persona.','Le tomas la mano y la reconoces. La voz se enoja y se va.','Le crees a la voz. Pasas la hora mirando a tu pareja de lejos.'],
['cierre',3,'c','Suena el cierre de la carpa. Lo están bajando desde afuera, muy despacio.','El cierre se queda a la mitad. Lo subes cuando deja de sonar.','El cierre baja entero. Afuera está oscuro y no ves quién lo abrió.'],
['parada',3,'f','Tu pareja está acostada. Su sombra, en la lona, está de pie.','Con más luz, la sombra se acuesta donde corresponde.','La sombra camina por la lona hasta quedar sobre ti.'],
['respira',3,'c','Respiran al otro lado de la lona, a un palmo de tu cara. Respiran cuando tú respiras.','Aguantas la respiración y se aleja.','Ahora tú respiras cuando respiran afuera. No puedes cambiarlo.'],
['alba',4,'m','Tu pareja te dice desde afuera que ya amaneció y que salgas. El reloj marca las 04:04.','Su mano te aprieta. Todavía es de noche, pero falta poco.','Sacas la cabeza. Está oscuro y la voz viene de arriba.'],
['azul',4,'f','Se ve claro detrás de la lona, pero la luz es azul y se mueve.','Subes el farol y la luz azul se apaga. Detrás empieza el día de verdad.','Buscas el sol. Das dos vueltas a la carpa y no está.'],
['campanas',4,'c','Oyes a un grupo de gente que viene por el camino tocando campanas. En la isla llevan así a los muertos.','El grupo pasa de largo. Las campanas se pierden cerro abajo.','Las campanas paran frente a la carpa. Dejan una cinta blanca en la entrada.'],
['nombre',4,'m','Oyes tu nombre dos veces, con la voz de tu pareja. La primera viene de adentro. La segunda, de afuera.','Tomas su mano y contestas solo adentro.','Contestas a la voz de afuera. Ahora repite todo lo que dices.'],
['agua',4,'f','El agua de tu cantimplora está negra y sabe a tierra. Anoche estaba limpia.','Con luz ves que es barro. Lo botas y queda agua limpia.','Ya tomaste dos tragos. Te queda tierra en la garganta.']],
/* ---------- lo que puedes hacer: nombre, lo que dice la tarjeta, cuándo sirve, a qué le sirve ---------- */
ACC={callar:['Cállate y no te muevas','No se movió','Si oyes pasos o golpes','c'],farol:['Sube la luz del farol','Subió la luz del farol','Si ves luces, sombras o cosas cambiadas','f'],mano:['Toma la mano de tu pareja','Tomó la mano de su pareja','Si oyes la voz de tu pareja','m']},
/* ---------- tramos de Cordura: desde, nombre, qué pasa ---------- */
TR=[[60,'Pulso firme','Ves todo normal, con la luz del farol.'],[30,'Niebla en los ojos','Se oscurecen los bordes. Toca la hora: dice otra cosa.'],[10,'Grieta de realidad','Lees palabras al revés. La tarjeta te habla a ti, no a tu personaje.'],[1,'Al borde del 0 %','La barra late y el reloj marca una hora que no existe.']],
/* lo que la tarjeta le dice a quien lee. {n} es su cuenta, {h} su hora, {m} los minutos que lleva en la página */
DI=[[],[],['¿Seguro que la puerta detrás de ti está cerrada?','Tu compañero no escribió ese último párrafo.','Llevas {m} leyendo esto. ¿Quién más está despierto en tu casa?','Llevas demasiado rato leyendo esto a solas.','Esta tarjeta decía otra cosa hace un minuto.','Se movió el cursor. Tú tenías la mano quieta.','Lee otra vez el mensaje de arriba. Hay una palabra que no estaba.'],
['{n}, te hablo a ti, no a tu personaje.','{n}, son las {h}. Deja de leer y mira detrás de ti.','En tu pantalla son las {h}. Aquí siguen siendo las 04:04.','{n}, la voz ya sabe cómo se llama tu cuenta.','Llevas {m} en esta página. La voz ya aprendió a escribir como tú.']],
/* ---------- premios: carpeta, nombre, cómo lo ganas, texto ---------- */
W=[['condecoraciones','Farol encendido','Llega al amanecer con 1 % de Cordura o más'],
['hazanas','Uno por ciento','Llega al amanecer con 1 a 5 % de Cordura'],
['hazanas','Mochila cerrada','Llega al amanecer sin que ninguno de los dos abra un frasco'],
['hazanas','Bébelo tú','Dale el último frasco a tu pareja cuando tenga menos de 20 %, y que llegue al amanecer'],
['hazanas','No saliste de la carpa','Pasa las 04:00 sin beber y queda con menos de 10 %'],
['hazanas','Te llevó la niebla','Llega a 0 % antes del amanecer'],
['recuerdos','Frasco tibio','Bebe el ssuktang y llega al amanecer','Lo bebiste hace días. Sigue tibio.'],
['recuerdos','Cordón mojado','Encuentra los zapatos en la entrada','Los zapatos ya no están. El cordón sí.'],
['recuerdos','Vidrio de farol','Acierta dos veces con el farol y llega al amanecer','Tiene niebla por dentro, también en tu casa.'],
['recuerdos','Brújula vencida','Que la brújula apunte al suelo','La aguja apunta a tus pies.'],
['recuerdos','Bujeok húmedo','Acierta las cinco horas','Es un talismán. Lo arrancaste de un pino y no se seca.'],
['recuerdos','Mapa del claro','Baja de 30 % y llega al amanecer','Los nombres están al revés. Anoche estaban bien.']];

/* un número fijo para cada tema y turno: borrar y publicar otra vez da lo mismo */
function suerte(t){var h=2166136261;for(var k=0;k<t.length;k++){h^=t.charCodeAt(k);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return h>>>0}
/* lo que le pasa a cada uno en cada hora: nunca es lo mismo para los dos. Si tu pareja ya se perdió, no sale en lo que te pasa */
function suceso(id,h,u,solo){var l=SU.filter(function(s){return s[1]===h&&!(solo&&/pareja/.test(s[3]))}),a=suerte(id+'#'+h)%l.length;return l[u?(a+1+suerte(id+'#'+h+'#b')%(l.length-1))%l.length:a]}
function tramo(c){return c>59?1:c>29?2:c>9?3:c>0?4:5}
/* juega la noche entera. l: [{u:0 o 1, a:qué hace, f:frasco, p:si es para la pareja}] ; bolsa: los cuatro frascos */
function noche(id,l,bolsa){
  var E={c:[100,100],cae:[9,9],min:[100,100],hizo:[-1,-1],h:0,fin:0,us:[],bolsa:bolsa,sal:[0,0],humo:[0,0],mal:[0,0],bien:[0,0],luz:[0,0],dio:[0,0],te:[0,0],borde:[0,0],vio:[],t:[]};
  E.t=l.map(function(t){
    var u=t.u,o={u:u,h:E.h,c:E.c.slice()};
    if(E.fin)return o.no='fin',o;if(!E.c[u])return o.no='ido',o;if(E.hizo[u]===E.h)return o.no='espera',o;
    var s=o.s=suceso(id,E.h,u,E.cae[1-u]<E.h),d=t.p?1-u:u,f=t.f;o.a=ACC[t.a]?t.a:'callar';E.vio.push(s[0]);
    if(f){
      if(!FR[f]||E.us.indexOf(f)>-1||E.us.length>=CABEN||bolsa&&bolsa.indexOf(f)<0)o.nof='Ese frasco no está en la mochila.';
      else if(!E.c[d])o.nof='Tu pareja ya no está para beberlo.';
      else if(f==='licor'&&E.c[d]>19)o.nof='El licor solo sirve con menos de 20 %. No lo abriste.';
      else{var an=E.c[d];E.us.push(f);o.f=f;o.d=d;
        if(f==='licor'){E.c[d]=FR[f][2];E.mal[d]=1}else E.c[d]=Math.min(100,an+FR[f][2]);
        if(f==='sal')E.sal[d]=1;if(f==='ssuktang')E.te[d]=1;
        if(f==='tonico'&&E.c[1-d])E.c[1-d]=Math.min(100,E.c[1-d]+FR[f][2]);
        if(d!==u&&an<20&&E.us.length===CABEN)E.dio[u]=1;o.su=E.c[d]-an}}
    o.ok=ACC[o.a][3]===s[2];if(o.ok){E.bien[u]++;if(o.a==='farol')E.luz[u]++}
    o.perdona=!o.ok&&E.sal[u];E.sal[u]=0;
    o.humo=E.humo[u];E.humo[u]=0;if(o.f==='ceniza')E.humo[o.d]=10;
    if(!(o.f==='licor'&&o.d===u))E.mal[u]=0;
    o.baja=Math.min(E.c[u],HO[E.h][2]*(o.ok||o.perdona?1:2)+suerte(id+'#'+E.h+'#'+u+'#x')%6+o.humo);
    E.c[u]-=o.baja;E.min[u]=Math.min(E.min[u],E.c[u]);E.hizo[u]=E.h;if(!E.c[u])E.cae[u]=E.h;
    if(E.h===3&&E.c[u]&&E.c[u]<10&&!(o.f&&(o.d===u||o.f==='tonico')))E.borde[u]=1;
    o.c=E.c.slice();
    if([0,1].every(function(j){return!E.c[j]||E.hizo[j]===E.h})){o.pasa=1;E.h++;if(E.h>4||!E.c[0]&&!E.c[1])E.fin=1}
    return o});
  return E}
/* premios del tema para el jugador u (0 o 1) */
function premios(E,u){var g=[],c=E.c[u];if(!E.fin)return g;
  if(!c)g.push('Te llevó la niebla');
  else{g.push('Farol encendido');if(c<6)g.push('Uno por ciento');if(!E.us.length)g.push('Mochila cerrada');if(E.borde[u])g.push('No saliste de la carpa')}
  if(E.dio[u]&&E.c[1-u])g.push('Bébelo tú');
  if(c&&E.te[u])g.push('Frasco tibio');
  if(E.vio.indexOf('zapatos')>-1)g.push('Cordón mojado');
  if(c&&E.luz[u]>1)g.push('Vidrio de farol');
  if(E.vio.indexOf('brujula')>-1)g.push('Brújula vencida');
  if(E.bien[u]>4)g.push('Bujeok húmedo');
  if(c&&E.min[u]<30)g.push('Mapa del claro');
  return g}
if(F.ver)return F.ver({noche:noche,premios:premios,suceso:suceso,SU:SU,FR:FR,ACC:ACC,HO:HO,W:W,DI:DI}); /* para probar las noches sin el foro */
/* ---------- ayudantes ---------- */
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))},
ETQ=/^\/t\d+(p\d+)?-((18|libre|privado|grupal|autoconclusivo|flashback|informativo|munecas|fosa)-)*carpa-/,
/* la etiqueta se lee de og:title: un tema que solo se llame «Carpa» no cuenta */
tag=F.tema||ETQ.test(location.pathname)&&/\[[^\]]*Carpa/.test(($('meta[property="og:title"]')||{content:'[Carpa'}).content),
ud=window._userdata||{},entro=Date.now(),quieto=guarda('carpa-v')==='1',
/* íconos de la fuente carpa (game-icons.net) */
IC={callar:'h',farol:'i',mano:'j',h0:'k',h1:'l',h2:'m',h3:'n',h4:'o',c:'p',f:'q',m:'r',cordura:'s',pareja:'t',solo:'u',dosis:'v',malo:'w',vista:'x',aviso:'y',niebla:'N',bien:'H',mal:'I',espera:'G',mochila:'c',lugar:'K',registro:'f',premios:'g',gana:'C'};
if(tag)window.mokN=1; /* apaga búsquedas, cazas y hallazgos: lo lee el módulo de las apariciones */
if(CSS!=='no'){if(document.readyState==='loading')document.write('<link rel="stylesheet" href="'+CSS+'">');else document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="'+CSS+'">')}
function guarda(k,v){try{if(v===undefined)return localStorage.getItem(k)||'';if(v)localStorage.setItem(k,v);else localStorage.removeItem(k)}catch(e){return''}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function llano(x){return(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function mismo(a,b){a=llano(a);return!!a&&a===llano(b)}
function ic(n){return'<i data-i="'+(IC[n]||n)+'"></i>'}
function pinta(k){return'<img src="'+IMG+'carpa/'+llano(FR[k][0]).replace(/ /g,'-')+'.webp" alt="" width="80" height="80">'}
function fila(i,b,p,c){return'<div class="cm-f '+(c||'')+'">'+(FR[i]?pinta(i):ic(i))+'<div><b>'+b+'</b>'+p+'</div></div>'}
/* marca algunas palabras: con poca Cordura se leen al revés. El texto de verdad no cambia, solo cómo se ve */
function al(t,k){return t.split(/([A-Za-zÁÉÍÓÚÑáéíóúñü]+)/).map(function(w,i){return i%2&&w.length>3&&suerte(t+i)%k===0?'<s class="cm-al">'+w+'</s>':w}).join('')}
/* lo que la tarjeta le dice a quien lee */
function di(n,k){var d=new Date(),m=Math.floor((Date.now()-entro)/6e4),l=DI[n-1],p=function(x){return(x<10?'0':'')+x};return l[k%l.length].replace('{n}',+ud.user_id>0&&ud.username||'Oye').replace('{h}',p(d.getHours())+':'+p(d.getMinutes())).replace('{m}',m<1?'un rato':m<2?'un minuto':m+' minutos')}
function dile(n,k){return n>2&&n<5?'<p class="cm-di" data-d="'+n+' '+k+'">'+ic('aviso')+'<span>'+esc(di(n,k))+'</span></p>':''}
function estado(c){return c?TR[tramo(c)-1][1]:'Te llevó la niebla'}
/* el farol que se gasta: su aceite es la Cordura */
function luz(c,o,oc){return'<div class="cm-lu" style="--c:'+c+'"><div class="cm-fa"><img src="'+IMG+'carpa/farol-vacio.webp" alt=""><img src="'+IMG+'carpa/farol-lleno.webp" alt=""></div><div><b class="cm-nu">'+c+' %</b><b class="h">'+al(estado(c),2)+'</b>'+(o?'<small>'+esc(o)+': '+oc+' %</small>':'')+'</div></div>'}
function vista(){return'<button type="button" class="cm-vi">'+ic('vista')+'<span>'+(quieto?'Ver los efectos':'Estabilizar vista')+'</span></button>'}
/* pone o quita los efectos de una tarjeta según su tramo */
function aplica(e){var n=+e.dataset.n;e.className=e.className.replace(/\s*\b(n|e)\d\b|\s*\b(lat|sal)\b/g,'')+' n'+n+(quieto||n<2||n>4?'':' e'+n)}
function caja(h,c,n){var t=document.createElement('div');t.className='cm-t '+(c||'');t.innerHTML=h;t.dataset.n=n||1;aplica(t);return t}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.cm-vi');if(!b)return;quieto=!quieto;guarda('carpa-v',quieto?'1':'');$$('.cm-vi').forEach(function(x){x.outerHTML=vista()});$$('.carpa,.cm-t').forEach(aplica)});
/* el pulso: solo mueve lo que se ve, y nada si pediste menos movimiento */
var late=0;setInterval(function(){late++;if(document.hidden)return;
  if(late%40===0)$$('.cm-di').forEach(function(p){var d=p.dataset.d.split(' ');p.lastChild.textContent=di(+d[0],+d[1])});
  if(quieto||document.documentElement.classList.contains('quies')||window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  $$('.cm-t.e2,.cm-t.e3,.cm-t.e4').forEach(function(t){var r=t.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;t.classList.toggle('lat');
    if(late%5===0&&t.classList.contains('e4')){t.classList.add('sal');setTimeout(function(){t.classList.remove('sal')},90)}})},1100);
/* la tarjeta de un turno */
function ficha(h,n,a,filas,c,o,oc,k){var t=tramo(c);return caja('<div class="cm-hr">'+ic('h'+h)+'<s class="cm-ho">'+HO[h][0]+'</s><b class="h">'+al(HO[h][1],2)+'</b><b class="cm-na">No amanece</b></div><div class="cm-in"><h4>'+esc(n)+'<small>'+al(a,3)+'</small></h4>'+filas+dile(t,k)+'</div>'+luz(c,o,oc),'tu',t)}
/* las otras páginas de un tema: desde qué mensaje empieza cada una */
function paginas(id,d,aqui){var p=aqui,u=aqui,l=[];$$('a[href*="/t'+id+'p"]',d).forEach(function(a){var n=+(a.getAttribute('href').match(/\/t\d+p(\d+)/)||[0,0])[1];if(n){p=p?Math.min(p,n):n;u=Math.max(u,n)}});for(var s=0;p&&s<=u;s+=p)if(s!==aqui)l.push(s);return l}
function trae(id,s,f){fetch('/t'+id+(s?'p'+s:'')+'-').then(function(r){return r.text()}).then(function(t){f(new DOMParser().parseFromString(t,'text/html'))}).catch(function(){f(null)})}
function numero(u){return+((u||'').match(/\/t(\d+)/)||[0,0])[1]}
function nombres(s){var p=(s||'').split('+');return[(p[0]||'').trim(),(p[1]||'').trim()]}
function foto(w){return IMG+w[0]+'/'+llano(w[1]).replace(/ /g,'-')+'.webp'}
function premio(x){var w=W.filter(function(w){return mismo(w[1],x.replace(/\(.*/,''))})[0];return w?'<span><img src="'+foto(w)+'" alt="">'+esc(x)+'</span>':''}
function prende(l,b){l.forEach(function(x){x.classList.toggle('on',x===b)})}
function editor(){var a=$('#quickreply textarea[name=message]')||$('form textarea[name=message]'),i;if(!a)return null;try{i=jQuery(a).sceditor('instance')}catch(e){}return{a:a,lee:function(){return i&&i.val?i.val():a.value},pon:function(t){if(i&&i.val)i.val(t);else a.value=t}}}
function copia(t,av){var no=function(){av.textContent='No se pudo copiar. Selecciona el código y cópialo a mano.'};if(!navigator.clipboard)return no();navigator.clipboard.writeText(t).then(function(){av.textContent='Copiado. Pégalo en tu respuesta.'},no)}
function escribe(t,av){var e=editor();if(!e)return copia(t,av);e.pon(t);(e.a.closest('section,form')||e.a).scrollIntoView({behavior:'smooth',block:'center'});av.textContent='Ya está escrito en tu respuesta, más abajo. Envíalo sin cambiar nada.'}

/* ================= EL TEMA ================= */
/* la elección de un mensaje; también la saca del texto */
function lee(a){var re=/NOCHE\s*\|\s*(callar|farol|mano)\s*(?:\|\s*([a-z]+)\s*(?:\|\s*(pareja))?)?/i,rm=/MOCHILA\s*\|\s*([a-z]+(?:\s*,\s*[a-z]+)*)/i,w=document.createTreeWalker($('.content',a)||a,4),r=null,m=null,n;
  while(n=w.nextNode()){if(n.parentNode.closest('blockquote'))continue;
    if(rm.test(n.nodeValue)){m=n.nodeValue.match(rm)[1];n.nodeValue=n.nodeValue.replace(rm,'')}
    if(re.test(n.nodeValue)){r=n.nodeValue.match(re);n.nodeValue=n.nodeValue.replace(re,'')}}
  return{a:r?r[1].toLowerCase():'callar',f:r&&FR[(r[2]||'').toLowerCase()]?r[2].toLowerCase():'',p:!!(r&&r[3]),m:m}}
/* ordena los mensajes: quién juega, qué eligió y qué frascos llevan. El primer mensaje es la llegada y no cuenta como turno */
function repasa(arts){var R={ge:[],l:[],ar:[],bolsa:null,ed:0},ya={},ha=0;
  arts.forEach(function(a){var q=a.id||(a.className.match(/post--\d+/)||[''])[0];if(q&&ya[q])return;ya[q]=1;
    var e=$('.ep-nom a[href^="/u"]',a),u=e&&+(e.getAttribute('href').match(/\d+/)||[])[0],x=lee(a),k;if(!u)return;
    k=R.ge.map(function(g){return g.u}).indexOf(u);
    if(k<0){if(R.ge.length>1)return R.ar.push([a,-1]);R.ge.push({u:u,n:e.textContent.trim()});k=R.ge.length-1}
    if(!ha++)return;
    if(!R.l.length&&x.m){var b=x.m.toLowerCase().split(/\s*,\s*/).filter(function(f,i,l){return FR[f]&&l.indexOf(f)===i});if(b.length===CABEN)R.bolsa=b}
    if(/Última edición por/.test(a.textContent))R.ed++;
    R.l.push({u:k,a:x.a,f:x.f,p:x.p});R.ar.push([a,R.l.length])});
  return R}
/* trae todas las páginas de un tema, de a una */
function todas(id,d,aqui,f){var l=paginas(id,d,aqui),v={};v[aqui]=$$('article.ep',d);
  (function otra(){if(!l.length)return f(Object.keys(v).map(Number).sort(function(a,b){return a-b}).reduce(function(a,s){return a.concat(v[s])},[]),v[aqui]);
    var s=l.shift();trae(id,s,function(d2){if(d2)v[s]=$$('article.ep',d2);setTimeout(otra,l.length?800:0)})})()}
function tema(){var id=F.tema||numero(location.pathname),aqui=+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1];todas(id,document,aqui,function(arts,aca){turnos(id,arts,aca[0])})}
function turnos(id,arts,prim){
  if(!arts[0]||!prim)return;
  var fo=F.foro||+((($('script[type="application/ld+json"]')||{}).textContent||'').match(/\/f\d+-/g)||['']).pop().replace(/\D/g,''),yo=+ud.user_id||0;
  function antes(x,a){a.parentNode.insertBefore(x,a)}
  function despues(x,a){a.parentNode.insertBefore(x,a.nextSibling);return x}
  if(fo!==ZONA)return antes(caja(fila('lugar','Este lugar no es del evento','Los temas del campamento se abren en Observatorio Byeolbit. Pide que muevan el tuyo ahí.')),prim);
  var R=repasa(arts),ge=R.ge,E=noche(id,R.l,R.bolsa),soy=ge.map(function(g){return g.u}).indexOf(yo),N=[ge[0]?ge[0].n:'',ge[1]?ge[1].n:'Tu pareja'],ultima=arts[arts.length-1];
  R.ar.forEach(function(q){var o=q[1]>0&&E.t[q[1]-1],h='';
    if(q[1]<0)return despues(caja(fila('mal','Este mensaje no cuenta','En este tema solo juegan '+esc(N[0])+' y '+esc(N[1])+'.')),q[0]);
    if(o.no){if(o.no!=='fin')despues(caja(o.no==='ido'?fila('niebla','Te llevó la niebla','Tu Cordura llegó a 0 %. Puedes escribir, pero ya no cuenta como turno.'):fila('espera','Este mensaje no cuenta como turno','Ya habías escrito en esta hora. Falta tu pareja.')),q[0]);return}
    h+=fila(o.s[2],al(o.s[2]==='c'?'Lo que oíste':o.s[2]==='f'?'Lo que viste':'La voz que oíste',3),o.s[3]);
    if(o.f)h+=fila(o.f,(o.d===o.u?'Bebiste ':'Le diste a tu pareja ')+FR[o.f][0],(o.d===o.u?FR[o.f][4]:'Se lo bebió todo.')+' <em>'+(o.f==='licor'?'Queda en 40 %':'Sube '+o.su+' %')+'.</em>');
    if(o.nof)h+=fila('malo','El frasco no se usó',o.nof);
    h+=fila(o.ok?'bien':'mal',o.ok?'Acertaste':'Fallaste',(o.ok?o.s[4]:o.s[5])+(o.perdona?' Tenías la sal en la mano, y este fallo no te quita el doble.':'')+(o.humo?' El olor de la ceniza atrajo más pasos.':'')+' <em>Bajas '+o.baja+' %.</em>');
    if(!o.c[o.u])h+=fila('niebla','Te llevó la niebla','Sales de la carpa y caminas entre los pinos. Apareces en la mañana, en el camino del templo.'+(o.c[1-o.u]?' Tu pareja sigue sola.':''));
    ultima=despues(ficha(o.h,N[o.u],ACC[o.a][1]+(o.f?' y abrió un frasco':''),h,o.c[o.u],N[1-o.u],o.c[1-o.u],suerte(id+'')+q[1]),q[0]);
    if(o.pasa&&!E.fin||o.pasa&&o.h<4&&(o.c[0]||o.c[1]))ultima=despues(caja('<div class="cm-ps">'+ic('h'+(o.h+1))+'<b class="cm-nu">'+HO[o.h+1][0]+'</b><b class="h">'+HO[o.h+1][1]+'</b><span>'+HO[o.h+1][3]+'</span></div>','pa'),ultima)});
  /* arriba del tema: dónde están, qué hora es y cómo va cada uno */
  antes(caja('<div class="cm-hr">'+ic('h'+Math.min(E.h,4))+'<s class="cm-ho">'+(E.fin?'06:10':HO[E.h][0])+'</s><b class="h">'+(E.fin?'Salió el sol':HO[E.h][1])+'</b></div><div class="cm-in"><h3>'+al('El claro del Observatorio',3)+'</h3><p>'+(E.fin?'La noche terminó.':HO[E.h][3])+' '+(R.bolsa?'En la mochila: '+(R.bolsa.filter(function(f){return E.us.indexOf(f)<0}).map(function(f){return FR[f][0]}).join(', ')||'nada')+'.':'En la mochila quedan '+(CABEN-E.us.length)+' frascos.')+'</p>'+vista()+'</div><div class="cm-dos">'+[0,1].map(function(u){return'<div>'+luz(E.c[u])+'<b class="h">'+esc(N[u])+'</b></div>'}).join('')+'</div>','tu ca',tramo(soy<0?Math.max(E.c[0],E.c[1]):E.c[soy])),prim);
  if(E.fin)return final();
  /* la caja para elegir, encima de la respuesta rápida */
  var e=editor(),mio=soy<0?1:soy,c;
  if(!yo||!e||soy<0&&ge.length>1)return;
  if(!E.c[mio])c=caja(fila('niebla','Te llevó la niebla','Tu noche terminó. Tu pareja sigue hasta el amanecer.'));
  else if(E.hizo[mio]===E.h)c=caja(fila('espera','Le toca a tu pareja','Ya escribiste en esta hora. Cuando escriba tu pareja, pasan a la hora siguiente.'));
  else{
    var solo=E.cae[1-mio]<E.h,s=suceso(id,E.h,mio,solo),t=tramo(E.c[mio]),A='callar',B='',P='yo',M=[],arma=!R.l.length,quedan=function(){return(M.length===CABEN?M:R.bolsa||Object.keys(FR)).filter(function(f){return E.us.indexOf(f)<0})},
    bo=function(g,l){return'<div class="cm-ch" data-g="'+g+'">'+l.join('')+'</div>'},x=HO[E.h][2],
    lleno=E.c[0]===100&&E.c[1]===100,bt=function(k,h,c){return'<button type="button" data-v="'+k+'" class="'+(c||'')+'">'+h+'</button>'};
    c=caja('<div class="cm-hr">'+ic('h'+E.h)+'<s class="cm-ho'+(E.mal[mio]?' mal':'')+'">'+(E.mal[mio]?'04:04':HO[E.h][0])+'</s><b class="h">'+(E.mal[mio]?'El licor te borró la hora':HO[E.h][1])+'</b></div><div class="cm-in"><h3>Tu turno</h3>'+(soy<0?'<p><em>Este turno es para la pareja de '+esc(N[0])+'. Si no eres tú, no publiques en este tema.</em></p>':'')+
      '<p class="cm-su">'+al(s[3],t>3?2:t>2?3:999)+'</p>'+
      (arma?'<p class="h">1. Arma la mochila: toca cuatro frascos. Son para los dos</p>'+bo('m',Object.keys(FR).map(function(k){return bt(k,pinta(k)+'<span>'+FR[k][0]+'</span>')})):'')+
      '<p class="h">'+(arma?'2':'1')+'. ¿Qué haces?</p>'+bo('a',Object.keys(ACC).filter(function(k){return k!=='mano'||!solo}).map(function(k){return bt(k,ic(k)+ACC[k][0],k===A?'on':'')}))+
      (lleno?'':'<p class="h">'+(arma?'3':'2')+'. ¿Abres un frasco? Solo si quieres</p>'+bo('f',[bt('','Ninguno','on')].concat(Object.keys(FR).map(function(k){return bt(k,pinta(k)+'<span>'+FR[k][0]+'</span>')})))+
      bo('p',[bt('yo','Lo bebo yo','on'),bt('pareja','Se lo doy a mi pareja')]))+
      '<p class="cm-ay"></p>'+(t===4?'<p class="cm-di fijo">'+ic('malo')+'<span>Te queda '+E.c[mio]+' %. Si fallas en esta hora, llegas a 0 %. Bebe ahora o arriésgate.</span></p>':'')+dile(t,suerte(id+'')+R.l.length+1)+'<p class="cm-ms"></p>'+vista()+'</div>'+luz(E.c[mio],N[1-mio],E.c[1-mio]),'tu ca',t);
    var pon=function(){e.pon(e.lee().replace(/\s*(MOCHILA|NOCHE) \|[^\n\[<]*/g,'')+'\n\n'+(M.length===CABEN?'MOCHILA | '+M.join(', ')+'\n':'')+'NOCHE | '+A+(B?' | '+B+(P==='pareja'?' | pareja':''):''));$('.cm-ms',c).textContent='Listo: tu elección ya está al final de tu respuesta. Escribe tu rol encima de esa línea.'},
    mira=function(){var q=quedan(),d=P==='pareja'?1-mio:mio;if(B&&q.indexOf(B)<0)B='';
      $$('[data-g=f] button',c).forEach(function(b){var k=b.dataset.v;b.hidden=!!k&&(q.indexOf(k)<0||!R.bolsa&&M.length<CABEN&&arma);b.classList.toggle('on',k===B)});
      if(!lleno)$('[data-g=p]',c).hidden=!B||!E.c[1-mio];
      $('.cm-ay',c).textContent=(arma&&M.length<CABEN?'Te faltan '+(CABEN-M.length)+' frascos por elegir. ':'')+'En esta hora bajas '+x+' % si aciertas y '+2*x+' % si fallas, más un poco de mala suerte.'+(lleno?' Los dos tienen 100 %: guarden los frascos para después.':'')+(E.humo[mio]?' Hoy bajas 10 % más, por el olor de la ceniza.':'')+(B?' '+FR[B][0]+': '+(B==='licor'?'te deja en 40 %':'sube '+FR[B][2]+' %')+'. '+(FR[B][3]==='Nada.'?'':FR[B][3])+(B==='licor'&&E.c[d]>19?' Ahora no sirve: '+(d===mio?'tienes':'tu pareja tiene')+' 20 % o más.':''):'')};
    $$('.cm-ch button',c).forEach(function(b){b.onclick=function(){var g=b.parentNode.dataset.g,v=b.dataset.v;
      if(g==='m'){var i=M.indexOf(v);if(i>-1)M.splice(i,1);else if(M.length<CABEN)M.push(v);$$('[data-g=m] button',c).forEach(function(y){y.classList.toggle('on',M.indexOf(y.dataset.v)>-1)});mira();return M.length===CABEN?pon():0}
      if(g==='f')B=v;else{prende($$('button',b.parentNode),b);if(g==='a')A=v;else P=v}mira();pon()}});
    mira();if(e.a.form)e.a.form.addEventListener('submit',function(){if(!/NOCHE \|/.test(e.lee()))pon()},true)}
  antes(c,e.a.closest('#quickreply')||e.a.closest('form'));
  function final(){
    var g=[premios(E,0),premios(E,1)],solo=function(a,b,n){return a.filter(function(x){return b.indexOf(x)<0}).map(function(x){return x+' ('+n+')'})},
    lista=g[0].filter(function(x){return g[1].indexOf(x)>-1}).concat(solo(g[0],g[1],N[0]),solo(g[1],g[0],N[1])),
    lin='AMANECER | '+N[0]+' + '+N[1]+' | '+location.origin+location.pathname.replace(/^(\/t\d+)(p\d+)?-.*/,'$1-'+(location.pathname.match(/^\/t\d+(?:p\d+)?-(.*)/)||[0,''])[1])+' | '+E.c[0]+', '+E.c[1]+' | '+lista.join(', '),
    v=E.c[0]&&E.c[1]?'Llegaron los dos':E.c[0]||E.c[1]?'Llegó '+esc(E.c[0]?N[0]:N[1]):'La niebla se llevó a los dos',
    t=caja(ic('h4')+'<div><h3>'+v+'</h3><p>'+(E.c[0]||E.c[1]?'Son las 06:10 y salió el sol. El farol sigue encendido.':'El farol se apagó. El monje los encuentra en la mañana, en el camino del templo.')+' La Cordura de tu perfil no cambió.</p><div class="cm-gn">'+(soy>-1?g[soy]:lista).map(premio).join('')+'</div><div class="cm-bo"><a class="cm-b" href="/t'+ACT+'-">Pedir los premios</a><button type="button" class="cm-b s">Copiar</button></div><p class="cm-ms">Toca el botón rojo y envía lo que sale escrito. Lo hace uno solo de los dos.</p>'+(+ud.user_level>0?'<small>Solo lo ve el staff: '+(R.ed?R.ed+' mensajes editados. Revisa si cambiaron su elección.':'ningún mensaje editado.')+'</small>':'')+'</div><div class="cm-dos">'+[0,1].map(function(u){return'<div>'+luz(E.c[u])+'<b class="h">'+esc(N[u])+'</b></div>'}).join('')+'</div>','fi');
    despues(t,ultima);$('a.cm-b',t).onclick=function(){guarda('carpa-e',lin)};$('button.cm-b',t).onclick=function(){copia(lin,$('.cm-ms',t))}}
}

/* ================= LA PÁGINA DEL EVENTO ================= */
function linea(d){var p=d.textContent.replace(/\s+/g,' ').trim().split('|').map(function(x){return x.trim()}),a=$('a[href]',d);return/^(PAREJA|SOLO|UNIDOS|AMANECER)$/.test(p[0])&&p[1]?{q:p[0],p:p,u:a?a.href:p[2]||''}:null}
function lineas(c){return c.innerHTML.split(/<br\s*\/?>|<\/(?:div|p)>/i).map(function(h){var d=document.createElement('div');d.innerHTML=h;return d})}
/* lee las respuestas de este tema, de a una página y con pausa. Las páginas llenas se guardan diez minutos;
   la última se lee siempre, porque le siguen llegando mensajes, y el staff las lee todas */
function libro(){var k='carpa-r'+ACT,jefe=+ud.user_level>0,g={},pg=[],aqui=+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1];try{g=JSON.parse(guarda(k)||'{}')}catch(e){}
  function mira(d,s){var l=[];$$('article.ep',d).forEach(function(p){var c=$('.content',p);if(c&&!$('.carpa',p))lineas(c).forEach(function(x){if(x=linea(x)){x.k=p.id;l.push(x)}})});
    var ll=0;paginas(ACT,d,s).forEach(function(n){if(pg.indexOf(n)<0)pg.push(n);if(n>s)ll=1});g[s]={t:Date.now(),l:l,ll:ll};guarda(k,JSON.stringify(g))}
  mira(document,aqui);
  return{todas:function(f){var v={};Object.keys(g).map(Number).sort(function(a,b){return a-b}).forEach(function(s){if(s===aqui||pg.indexOf(s)>-1)g[s].l.forEach(function(r){if(!v[r.k+r.q]){v[r.k+r.q]=1;f(r)}})})},
  sigue:function(f){var vi={};vi[aqui]=1;
    (function otra(){var n=pg.filter(function(s){return!vi[s]&&(jefe||!g[s]||!g[s].ll||Date.now()-g[s].t>6e5)}).sort(function(a,b){return a-b})[0];if(n===undefined)return;vi[n]=1;trae(ACT,n,function(d){if(d&&$('article.ep',d))mira(d,n);f();setTimeout(otra,1500)})})()}}}
function pagina(c){
  var jefe=+ud.user_level>0;
  /* simulador: la barra cambia el farol, la portada, los títulos y la tarjeta de ejemplo */
  var ra=$('.cm-ra',c),ej=$('.cm-ej',c),EJ=SU.filter(function(s){return s[0]==='abreme'})[0];
  $$('.cm-se h3',c).forEach(function(h){h.innerHTML=al(h.textContent,2)});
  function simula(v){v=Math.max(1,Math.min(100,+v||100));ra.value=v;c.style.setProperty('--c',v);c.dataset.n=tramo(v);aplica(c);
    $$('.cm-pc',c).forEach(function(x){x.textContent=v+' %'});$$('.cm-es',c).forEach(function(x){x.textContent=estado(v)});
    $$('.cm-tr button',c).forEach(function(b,i){b.classList.toggle('on',i===tramo(v)-1)});
    ej.innerHTML='';ej.appendChild(ficha(3,'Kim Da Hye',ACC.mano[1],fila('m',al('La voz que oíste',3),EJ[3])+fila('bien','Acertaste',EJ[4]+' <em>Bajas 26 %.</em>'),v,'Park Jun Seo',v>90?64:Math.min(100,v+19),v))}
  $('.cm-tr',c).innerHTML=TR.map(function(t,i){return'<button type="button" data-v="'+[100,45,20,1][i]+'"><b class="cm-nu">'+[100,45,20,1][i]+' %</b><span><b>'+t[1]+'</b>'+t[2]+'</span></button>'}).join('');
  $$('.cm-tr button',c).forEach(function(b){b.onclick=function(){simula(b.dataset.v)}});ra.oninput=function(){simula(ra.value)};
  simula(100);
  /* hora por hora */
  var hr=$('.cm-hs',c),hd=$('.cm-hd',c);
  hr.innerHTML=HO.map(function(h,i){return'<button type="button" data-v="'+i+'">'+ic('h'+i)+'<b class="cm-nu">'+h[0]+'</b><span>'+h[1]+'</span></button>'}).join('');
  function hora(i){prende($$('button',hr),$$('button',hr)[i]);hd.innerHTML='<div><p>'+HO[i][3]+'</p><div class="cm-ba"><span>'+ic('bien')+'<b class="cm-nu">'+HO[i][2]+' %</b>bajas si aciertas</span><span>'+ic('mal')+'<b class="cm-nu">'+2*HO[i][2]+' %</b>bajas si fallas</span></div><small>Se suma mala suerte: entre 0 y 5 % más.</small></div><ul><li class="h">Te puede pasar esto</li>'+SU.filter(function(s){return s[1]===i}).slice(0,3).map(function(s){return'<li>'+s[3]+'</li>'}).join('')+'</ul>'}
  $$('button',hr).forEach(function(b,i){b.onclick=function(){hora(i)}});hora(3);
  $('.cm-ac',c).innerHTML=Object.keys(ACC).map(function(k){return'<li>'+ic(k)+'<div><small>'+ACC[k][2]+'</small><b>'+ACC[k][0]+'</b></div></li>'}).join('');
  /* mochila */
  var mo=$('.cm-mo',c),md=$('.cm-md',c),M=['ssuktang','agua'],K=Object.keys(FR);
  mo.innerHTML=K.map(function(k){return'<button type="button" data-v="'+k+'">'+pinta(k)+'<b>'+FR[k][0]+'</b><s class="cm-nu">'+(k==='licor'?'A 40 %':'+'+FR[k][2]+' %')+'</s></button>'}).join('');
  function frasco(k,to){var f=FR[k],i=M.indexOf(k),no='';if(to){if(i>-1)M.splice(i,1);else if(M.length<CABEN)M.push(k);else no='La mochila está llena. Toca un frasco para sacarlo.'}
    $$('button',mo).forEach(function(b){b.classList.toggle('on',M.indexOf(b.dataset.v)>-1)});
    md.innerHTML=pinta(k)+'<div><h4>'+f[0]+'</h4><p>'+f[1]+'</p></div><ul><li>'+ic('cordura')+'<div><b>'+(k==='licor'?'Te deja en 40 %':'Sube '+f[2]+' %'+(k==='tonico'?' a los dos':''))+'</b>Cordura de esta noche</div></li><li>'+ic('malo')+'<div><b>Lo malo</b>'+f[3]+'</div></li><li>'+ic('dosis')+'<div><b>Una dosis</b>Para ti o para tu pareja</div></li></ul><div class="cm-mc">'+ic('mochila')+'<b class="cm-nu">'+M.length+' de '+CABEN+'</b><small>'+(no||(M.length<CABEN?'Caben '+(CABEN-M.length)+' más':'Mochila llena'))+'</small></div>'}
  $$('button',mo).forEach(function(b){b.onclick=function(){frasco(b.dataset.v,1)}});frasco('ssuktang');
  /* premios */
  $('.cm-pr',c).innerHTML=W.map(function(w){return'<li><img src="'+foto(w)+'" alt="" width="80" height="80"><div><small>'+{c:'Condecoración, 2.000 wones',h:'Hazaña, 1.000 wones',r:'Recuerdo'}[w[0][0]]+'</small><b>'+w[1]+'</b>'+w[2]+(w[3]?'<em>'+w[3]+'</em>':'')+'</div></li>'}).join('');
  /* la barra lleva a cada parte */
  $$('.cm-nv [data-a]',c).forEach(function(b){b.onclick=function(){var s=$('[data-s='+b.dataset.a+']',c);window.scrollTo({top:s.getBoundingClientRect().top+scrollY-90,behavior:'smooth'})}});
  $$('[data-k]',c).forEach(function(b){b.onclick=function(){copia(b.dataset.k,b.parentNode.parentNode.querySelector('.cm-ms'))}});
  /* inscripción */
  var f=$('.cm-fo',c),q='PAREJA',av=$('.cm-ms',f),R={par:[],solo:[]};
  function v(n){return $('[name='+n+']',f).value.replace(/[|+]/g,' ').trim()}
  function codigo(){var t=q==='SOLO'?'SOLO | '+(v('a')||'Tu personaje'):'PAREJA | '+(v('a')||'Tu personaje')+' + '+(v('b')||'Tu pareja')+' | '+(v('u')||'enlace del tema');$('.cm-cd',f).textContent=t;av.textContent='';return t}
  function falta(){var u=v('u');if(!v('a'))return'Falta el nombre de tu personaje.';
    if(q==='SOLO')return R.solo.some(function(y){return mismo(y.p[1],v('a'))})?'Ya estás en la lista de espera.':'';
    if(!v('b')||mismo(v('a'),v('b')))return'Falta el nombre de tu pareja.';
    if(!numero(u)||u.indexOf('//'+location.host+'/')<0)return'Falta el enlace de tu tema. Ábrelo, copia la dirección completa y pégala aquí.';
    if(!ETQ.test(u.replace(/^https?:\/\/[^\/]+/,'')))return'Ese enlace no tiene la etiqueta «Carpa». Edita el primer mensaje de tu tema, márcala y copia el enlace otra vez.';
    return R.par.some(function(y){return numero(y.u)===numero(u)})?'Ese tema ya está inscrito.':''}
  function modo(b){q=b.dataset.v;prende($$('.cm-ch button',f),b);$$('[data-q]',f).forEach(function(x){x.hidden=x.dataset.q!==q});codigo()}
  $$('.cm-ch button',f).forEach(function(b){b.onclick=function(){modo(b)}});
  $$('input',f).forEach(function(i){i.oninput=codigo});
  $$('[data-h]',f).forEach(function(b){b.onclick=function(){var t=codigo(),x=falta();if(x)av.textContent=x;else(b.dataset.h==='pon'?escribe:copia)(t,av)}});
  if(+ud.user_id>0)$('[name=a]',f).value=ud.username||'';
  modo($('.cm-ch button',f));
  /* premios que vienen de un tema */
  var lleva=guarda('carpa-e');
  if(/^AMANECER \| /.test(lleva)){var w=caja(fila('premios','Tus premios ya están listos. Toca el botón rojo y envía el mensaje',esc(lleva.split(' | ')[4]))+'<div class="cm-bo"><button type="button" class="cm-b">Escribir el mensaje</button><button type="button" class="cm-b s">Descartar</button></div><p class="cm-ms"></p>','ll');
    $$('button',w)[0].onclick=function(){escribe(lleva,$('.cm-ms',w));guarda('carpa-e','')};$$('button',w)[1].onclick=function(){w.remove();guarda('carpa-e','')};f.parentNode.insertBefore(w,f)}
  /* las respuestas se convierten en tarjetas */
  function final(d){return(d.p[3]||'').split(',').map(function(x){return Math.max(0,Math.min(100,parseInt(x,10)||0))})}
  function tarjeta(d){var x=nombres(d.p[1]),y=esc(x[0])+(x[1]?' y '+esc(x[1]):''),h='',i;
    if(d.q==='SOLO'){i='solo';h='Esperas pareja. En una semana, la administración te dice aquí con quién vas.'}
    else if(!x[1])return null;
    else if(d.q==='UNIDOS'){i='pareja';h='Ya tienes pareja. Abran el tema en Observatorio Byeolbit con la etiqueta «Carpa» e inscríbanlo aquí.'}
    else if(d.q==='PAREJA'){i='a';h='Tema inscrito. Su noche empieza a las 22:00.'}
    else{var z=final(d);i='premios';h=x.map(function(n,k){return esc(n)+(z[k]?' llegó con '+z[k]+' %':' se perdió en la niebla')}).join(' y ')+'.<div class="cm-gn">'+(d.p[4]||'').split(',').map(function(x){return premio(x.trim())}).join('')+'</div>'}
    return caja(ic(i)+'<div><h4>'+y+'</h4>'+h+'</div>'+(numero(d.u)?'<a class="cm-b" href="'+esc(d.u)+'">Ver el tema</a>':''),'re')}
  var L=libro();
  $$('article.ep').forEach(function(p){var k=$('.content',p),hay=0;if(!k||$('.carpa',p))return;var rol=0,l=lineas(k).map(function(d){var x=linea(d),t;if(x){x.k=p.id;t=tarjeta(x)}if(t)hay=1;else if(d.textContent.trim()||$('img',d))rol=1;return t||d});if(!hay)return;if(!rol)p.classList.add('cm-u');k.innerHTML='';l.forEach(function(d){if(d.className||d.textContent.trim()||$('img',d))k.appendChild(d)})});
  /* cómo va un tema: lo lee solo cuando tocas el botón */
  function como(b,x){b.disabled=true;b.textContent='Mirando';var id=numero(x.u);trae(id,0,function(d){if(!d||!$('article.ep',d)){b.textContent='No se pudo leer';return}
    todas(id,d,0,function(a){var r=repasa(a),E=noche(id,r.l,r.bolsa),n=nombres(x.p[1]);b.parentNode.innerHTML='<b class="cm-nu">'+(E.fin?'06:10':HO[E.h][0])+'</b> '+n.map(function(w,k){return esc(w)+' '+E.c[k]+' %'}).join(', ')})})}
  /* registro */
  var une=[];
  function registro(){
    var par=[],solo=[],uni=[],fin=[];
    L.todas(function(x){var n=nombres(x.p[1]),otro=function(y){return!nombres(y.p[1]).some(function(w){return mismo(w,n[0])||mismo(w,n[1])})},igual=function(y){return numero(y.u)===numero(x.u)};
      solo=solo.filter(otro);if(x.q==='SOLO')return solo.push(x);if(!n[1])return;
      if(x.q==='UNIDOS')return uni=uni.filter(otro).concat(x);
      if(!numero(x.u))return;
      if(x.q==='PAREJA'){uni=uni.filter(otro);par=par.filter(function(y){return!igual(y)}).concat(x);return}
      if(!fin.some(igual))fin.push(x)});
    R={par:par,solo:solo};var hay=par.length+solo.length+uni.length+fin.length,tem=par.concat(fin.filter(function(x){return!par.some(function(y){return numero(y.u)===numero(x.u)})})).reverse();
    $$('.au',c).forEach(function(x){x.remove()});$$('.ej',c).forEach(function(x){x.hidden=!!hay});
    function pon(s,l,f,no){if(hay)$(s,c).insertAdjacentHTML('afterbegin',l.map(f).join('')||(no?'<li class="au">'+no+'</li>':''))}
    function y2(x){return esc(nombres(x.p[1]).join(' y '))}
    pon('.cm-at',tem,function(x){var e=fin.filter(function(y){return numero(y.u)===numero(x.u)})[0],z=e&&final(e),n=nombres(x.p[1]);return'<li class="au"><b>'+y2(x)+'</b><span>'+(e?n.map(function(w,k){return esc(w)+' '+(z[k]?z[k]+' %':'0 %')}).join(', '):'<button type="button" class="cm-cv" data-t="'+esc(x.u)+'">¿Cómo van?</button>')+'</span><em'+(e?' class="on">'+(z[0]&&z[1]?'Sobrevivieron':z[0]||z[1]?'Sobrevivió uno':'0 %, perdidos'):'>En la carpa')+'</em><a class="cm-b s" href="'+esc(x.u)+'">Ver el tema</a></li>'},'Todavía no hay carpas.');
    $$('.cm-cv[data-t]',c).forEach(function(b){b.onclick=function(){como(b,tem.filter(function(x){return x.u===b.dataset.t})[0])}});
    pon('.cm-sl',solo,function(x){return'<li class="au" data-n="'+esc(x.p[1])+'"><b>'+esc(x.p[1])+'</b><span>Espera pareja</span></li>'},'Ahora no hay personajes esperando.');
    $('.cm-un',c).hidden=!uni.length;pon('.cm-un ul',uni,function(x){return'<li class="au"><b>'+y2(x)+'</b></li>'},'');
    $$('.cm-rg h4 s',c).forEach(function(x,i){x.textContent=[tem,solo][i].length});
    if(!jefe)return;
    var st=$('.cm-st',c);une=[];st.innerHTML='<b class="h">Solo para el staff</b><small>Toca dos nombres de la lista y después el botón. Se escribe un mensaje que los une: envíalo. Para borrar una inscripción, borra su respuesta.</small><button type="button" class="cm-b">Unir a estos dos</button><small class="cm-ms"></small>';
    $$('.cm-sl [data-n]',c).forEach(function(l){l.onclick=function(){var i=une.indexOf(l);if(i>-1)une.splice(i,1);else une=une.slice(-1).concat(l);$$('.cm-sl li',c).forEach(function(x){x.classList.toggle('on',une.indexOf(x)>-1)})}});
    $('button',st).onclick=function(){if(une.length<2)$('.cm-ms',st).textContent='Primero toca dos nombres de la lista.';else escribe('UNIDOS | '+une[0].dataset.n+' + '+une[1].dataset.n,$('.cm-ms',st))}}
  registro();if(ACT)L.sigue(registro)}

function empieza(){var c=$('.carpa');if(c){ACT=F.act||numero(location.pathname);guarda('carpa-n',ACT);pagina(c)}
  else if(/^\/t\d+p\d+-.*abreme-soy-yo/.test(location.pathname))trae(numero(location.pathname),0,function(t){
    /* desde la página 2 se trae el primer mensaje */
    var a=t&&$('.carpa',t),b=$('article.ep');a=a&&a.closest('article.ep');if(a&&b){b.parentNode.insertBefore(document.adoptNode(a),b);empieza()}});
  else if(tag){ACT=F.act||+guarda('carpa-n')||ACT;tema()}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();

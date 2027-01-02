/* Cierra las puertas: el ascensor del Gran Hotel Noeul.
   Solo trabaja dentro de su tema, donde existe la cabina (.asc30).
   Cada mensaje guarda el estado de quien juega en su propia ficha (asc30-e-...),
   el dado «Ascensor» (120 caras) decide quién espera en la próxima parada y cuántos pisos bajas. */
(function(){
if(window.ascensor)return;window.ascensor=1;

/* ---------- números del evento ---------- */
var TOPE=3,      /* mensajes al día por personaje */
    MIN=50,      /* palabras por mensaje */
    BAJA=[2,2,3],/* pisos que bajas si aciertas */
    SUBE=[2,3,4,5,5], /* pisos que subes si te equivocas, según el nivel */
    SUBEF=6;     /* pisos que subes si te equivocas en el F */

/* ---------- quién espera ----------
   nombre, cómo se ve,
   [tres detalles de la persona viva], detalle que nunca se tapa, qué era, ayuda como pasajero (0 sujeta la puerta, 1 avisa, 2 pánico),
   [tres detalles de la entidad], detalle que la delata, qué era */
var G=[
['La mujer del abrigo','Está empapada de pies a cabeza, en un pasillo donde no se ve una gota. Abraza una bolsa de basura cerrada con cinta.',
 ['Le preguntas qué lleva ahí y contesta «a mi hija».','Si te acercas, aprieta la bolsa hasta que cruje y se pone a gritar.','El agua le cae de los codos. El charco ya llega a tus zapatos.'],0,'Se escondió en el estanque de la azotea. En la bolsa lleva la ropa de su hija, que salió antes que ella.',1,
 ['Le preguntas qué lleva ahí y contesta «ropa seca».','Te pide perdón por mojarte el piso de la cabina.','El agua le corre por las mangas, desde los puños hasta los hombros.'],2,'El agua le subía por los brazos.'],
['El hombre del traje','Tiene sangre en las manos, en la camisa y en el cuello. No se le ve ningún corte.',
 ['Mete el brazo entre las puertas y grita «ciérralas, ciérralas» sin sacar el brazo.','Le preguntas de quién es la sangre. Se ríe, después llora y después te pide perdón.','La sangre está marrón y se le descascara cuando mueve los dedos.'],2,'Bajó a su hermano seis pisos en brazos. Lo dejó en un pasillo cuando ya no respiraba.',0,
 ['Pone una mano en la puerta y espera a que hables tú primero.','Te cuenta que bajó a su hermano en brazos y que murió anoche.','Habla mirando al suelo. De los dedos le cae una gota roja, y después otra.'],2,'La sangre de anoche ya tenía que estar seca.'],
['El botones','Un chico con uniforme del hotel, dos tallas más grande. En el pecho tiene bordado 1968.',
 ['Te dice de qué piso vienes antes de que abras la boca.','Esconde la mano derecha detrás de la espalda y no la muestra aunque se lo pides.','Tiembla tanto que se le suelta un botón de la manga.'],1,'Sacó el uniforme de la lavandería para abrigarse y leyó tu piso en el indicador del pasillo. Escondía un cuchillo porque también te tiene miedo.',0,
 ['Levanta las dos manos para que veas que están vacías: las palmas hacia ti, los pulgares hacia afuera.','Dice que encontró el uniforme en la lavandería y que tenía frío.','Te pide por favor, dos veces, que no lo dejes aquí.'],0,'Tenía las manos cambiadas de lado.'],
['La anciana de la vela','Una anciana en bata y pantuflas, sola, con el pelo recién peinado y una vela en la mano.',
 ['La cera le corre por los dedos. No la suelta ni se queja.','Te agarra la muñeca y te llama por el nombre de una persona que no conoces.','Cuando le hablas mira un punto detrás de tu hombro, donde solo hay pared.'],0,'Ve muy poco y perdió la memoria. Te confundió con su hijo. Tenía los dedos dormidos por el frío.',2,
 ['Te da las gracias por esperarla y te pregunta si ya comiste.','Dice que salió a buscar hielo y que la puerta se le cerró.','Una corriente le apaga la vela. El humo baja despacio hasta la alfombra.'],2,'El humo de su vela caía.'],
['El niño del paraguas','Un niño de unos ocho años, solo, con un paraguas abierto dentro del edificio. El techo gotea.',
 ['No contesta nada de lo que le preguntas. Niega con la cabeza una y otra vez.','Tiene el cuello de la camisa manchado de sangre y un oído tapado con papel.','Cuando estiras la mano te la golpea con el paraguas y grita.'],1,'No te oía: la explosión de la caldera le reventó un oído. El paraguas era lo único que tenía para defenderse.',1,
 ['Contesta rápido y bien. Se llama Min Jae y su mamá lo espera en el primer piso.','Las gotas suenan en la tela del paraguas. Tiene el pelo y los hombros mojados.','Te pide que no le cuentes a su mamá que se perdió.'],1,'Las gotas atravesaban el paraguas.'],
['El hombre de la maleta','Un hombre con abrigo, sombrero y una maleta de cuero. Tiene los ojos rojos de no dormir.',
 ['La maleta se mueve sola. Él le da una palmada y se queda quieta.','Te ofrece dinero para que no hagas preguntas.','Dice que lleva tres días en este piso y que no piensa pasar otra noche aquí.'],0,'En la maleta llevaba a su gato. Creía que lo dejarías fuera por eso.',0,
 ['Deja la maleta en el suelo para darte la mano. La tiene tibia.','Te muestra la llave de la habitación {MAL}. Dice que es la primera puerta de este pasillo.','Pregunta a qué hora sale el ferry a Yeosu y si todavía alcanza.'],1,'Esa habitación no está en ese piso.'],
['La recepcionista','Lleva el uniforme de recepción y una placa con el nombre rayado con un clavo. En el pasillo hace frío.',
 ['Habla muy bajo y sin parar. Repite los números de las habitaciones, del último al primero.','Una mosca le camina por el ojo y ella no pestañea.','Le preguntas cómo se llama y se tapa la placa con la mano.'],1,'Llevaba dos días despierta y contaba habitaciones para no dormirse. Rayó su nombre porque una voz la llamaba por él.',1,
 ['Se inclina para saludarte y te pide disculpas por la espera.','Conversan cara a cara. Tu aliento sale blanco y se deshace contra su mejilla.','Dice que conoce el edificio y que puede ayudarte a llegar abajo.'],1,'De su boca no salía vaho.'],
['El técnico','Un técnico con overol y una llave inglesa. Le falta un zapato.',
 ['Antes de saludar se agacha, pega la oreja al suelo de tu cabina y se queda así.','Tiene tres dedos doblados hacia atrás y no se queja.','Te pide que no toques el botón del 1 hasta que él lo diga.'],1,'Escuchaba el motor. Se quebró los dedos al forzar una puerta y todavía no sentía el dolor.',0,
 ['Dice que revisó el ascensor hace un rato y que la cabina aguanta hasta abajo.','Deja su linterna encendida en el suelo, entre los dos, apuntándole a él. Su sombra llega hasta tus zapatos.','Pide agua, si tienes.'],1,'Su sombra caía hacia la luz.'],
['La novia','Lleva un vestido de novia con el ruedo cubierto de barro. El velo le tapa la cara.',
 ['No quiere levantarse el velo. Dice que si le ves la cara no la vas a dejar subir.','Cuando tose, el velo se mancha de rojo por dentro.','Lleva cuatro anillos en el mismo dedo, uno encima de otro.'],1,'Le cayó encima el vidrio de una lámpara y tiene la cara cortada. Los anillos son de las mujeres de su familia.',2,
 ['Se levanta el velo para que la veas. Tiene la cara limpia y los ojos hinchados de llorar.','Camina hacia ti y el vestido mancha la alfombra a cada paso. Las manchas más secas son las que están junto a tu puerta.','Dice que la fiesta fue en el último piso y que su marido ya bajó.'],1,'Sus huellas estaban al revés: las primeras eran las de tu puerta.'],
['El monje','Un monje con la cabeza rapada y un collar de cuentas, de pie en medio de un círculo de sal.',
 ['Reza en voz alta y no se interrumpe para contestarte.','Tiene tu nombre escrito en la palma, con tinta.','Cuando abres más la puerta te tira un puñado de sal a la cara.'],1,'Oyó tu nombre por el hueco del ascensor, porque la torre lo repetía. Se lo escribió para rezar por ti.',1,
 ['Deja de rezar para saludarte y dice que puede cuidarte hasta abajo.','Sale del círculo arrastrando los pies, sin mirar por dónde pisa. El borde de sal queda entero.','Te pregunta si rezas y se alegra con cualquier respuesta.'],1,'Pasó sobre la sal sin moverla.'],
['La enfermera','Una enfermera con guantes de goma y una mancha oscura en el delantal.',
 ['No te mira a la cara. Te mira el cuello y mueve los labios contando.','Lleva una jeringa llena en el bolsillo, sin tapa.','Te exige que le muestres las manos por los dos lados antes de hablar contigo.'],0,'Te contaba el pulso en el cuello para saber si de verdad respirabas.',0,
 ['Dice que bajó a otras personas por este ascensor y que llegaron bien.','Se saca los guantes para saludarte y los deja en la baranda, uno, otro y otro.','Te pregunta si te duele una parte del cuerpo y anota lo que dices.'],1,'Se sacó tres guantes.'],
['El hombre de espaldas','Está de espaldas a la puerta, con la frente apoyada en la pared, y no se da vuelta.',
 ['Raya el papel de la pared con la uña. Son palitos de cinco en cinco, cientos.','Le hablas y contesta «si me doy vuelta, me van a ver».','Retrocede hacia tu cabina tanteando el aire con una mano.'],1,'Llevaba once días en ese piso y aprendió a no mirar el pasillo.',2,
 ['Pide perdón por no mirarte. Dice que le entró vidrio en los dos ojos.','Te pide que saques la mano del botón, que lo pones nervioso.','Tiene la camisa pegada a la espalda por el sudor.'],1,'Sabía dónde tenías la mano sin poder verla.'],
['La mujer del teléfono','Habla por un teléfono de pared. El cable cuelga cortado a la altura de su cadera.',
 ['Conversa, hace pausas y se ríe bajito. Con un dedo te pide que esperes.','Cuelga y te dice «mi marido pregunta si eres de verdad».','Tiene la oreja morada de tanto apretar el auricular.'],0,'Sabía que la línea estaba muerta. Llevaba cuatro días hablando con su marido para no volverse loca.',2,
 ['Al verte deja de hablar y te da las gracias por venir.','Dice que no tiene con quién hablar desde anoche y que por eso usa el teléfono.','Te acerca el auricular para que escuches. Una grabación da la hora.'],2,'El teléfono sonaba con el cable cortado.'],
['El hombre de luto','Un anciano con ropa de cáñamo para velorios y un bastón de bambú.',
 ['Te llama por el nombre de un muerto y se inclina hasta tocar el suelo con la frente.','Lleva una caja de madera amarrada con una cinta y no quiere decirte qué hay adentro.','Dice que le toca a él y que ya se despidió de todos.'],1,'Iba al velorio de su hermano cuando se cortó la luz. En la caja llevaba las cenizas.',1,
 ['Te pregunta si queda lugar y espera la respuesta sin acercarse.','Cuenta que cuando abrió el hotel, en 1968, él ya era abuelo.','Te cede el paso, aunque tú ya estás adentro, y se ríe de su error.'],1,'Tendría que pasar los cien años.'],
['La mujer del balde','Una mujer de la limpieza con un balde. El agua del balde es roja.',
 ['Friega siempre el mismo metro de alfombra, con los nudillos abiertos.','La llamas y dice «todavía no termino».','Se sube las mangas y tiene los brazos llenos de marcas de dedos.'],0,'Llevaba horas limpiando la sangre de su compañera para no pensar en ella.',2,
 ['Te explica que el agua sale así por el óxido de las cañerías.','Trae el balde lleno hasta el borde, inclinado contra la cadera, y el suelo por donde pasa queda limpio.','Te pregunta si ensuciaste el pasillo y se ríe cuando dices que no.'],1,'Un balde lleno e inclinado se derrama.'],
['El guardia','Un guardia de seguridad con una llave colgada del cuello y un ojo cerrado por un golpe.',
 ['Te ordena que salgas tú de la cabina y golpea la puerta con la linterna.','Del ojo que tiene abierto le cae sangre y no se la limpia.','Dice que dejó a una persona encerrada en su oficina y que se lo merecía.'],2,'Encerró a una entidad con la cara de su jefe y creyó que tú eras otra.',0,
 ['Se cuadra y te informa: la escalera está tapiada y faltan cuatro huéspedes.','Dice que entró a las once, que cada ronda dura una hora y que va en la octava. Tu reloj marca las tres y diez.','Ofrece salir primero cuando se abran las puertas de abajo.'],1,'A esa hora no podía ir en la octava ronda.'],
['La estudiante','Una estudiante del Instituto Nuri con el pelo sobre la cara.',
 ['Se ríe sola, con la mano en la boca, y no logra parar.','Tiene escrito «NO DUERMAS» en los dos brazos, muchas veces, con lápiz rojo.','Te pregunta tres veces cuántos dedos le ves en la mano.'],1,'La risa era de nervios. Preguntaba por los dedos porque a su amiga le contó seis antes de perderla.',2,
 ['Se aparta el pelo, se arregla el uniforme y te pide perdón por el susto.','Cuenta que subió con dos amigas y que no las encuentra: Hye Rin, Da Som y So Yi.','Quiere saber si en tu cabina hay señal.'],1,'Nombró a tres amigas y había subido con dos.'],
['El hombre vendado','Tiene la cabeza vendada entera. Solo se le ve un ojo.',
 ['Huele a quemado a tres metros y las vendas están húmedas.','No habla. Golpea la pared: un golpe para sí, dos para no.','Estira la mano despacio hacia tu cara y no la baja.'],1,'Se quemó en la cocina del hotel y no podía hablar. Buscaba tu hombro para apoyarse.',1,
 ['Dice que fue la caldera y que ya no le duele.','Las vendas están limpias, con el nudo bien hecho en la nuca.','Pestañea con el ojo descubierto y la venda se mueve en dos lugares.'],2,'Debajo de la venda había más de un ojo.'],
['Las hermanas','Dos mujeres idénticas, tomadas de la mano, con el mismo vestido gris.',
 ['Dicen las mismas palabras a la vez, sin mirarse.','Se amarraron las muñecas con alambre, tan apretado que sangran.','Te avisan que si entra una entran las dos, porque a la otra «no la dejan afuera otra vez».'],1,'Se amarraron para no perderse cuando se corta la luz.',2,
 ['Se turnan para hablar y se corrigen entre ellas.','La de la izquierda se arregla el pelo con una mano, te saluda con la otra y no suelta a su hermana.','Prometen bajar en el 1 y no molestarte.'],1,'Le sobraba una mano.'],
['El hombre de la máscara','Lleva una máscara de madera del Festival y un traje con cascabeles en las muñecas.',
 ['Le pides que se la saque. Tira con las dos manos y se le estira la piel del cuello.','Respira fuerte por los agujeros de la madera y suena mojado.','Baila en el lugar, tres pasos y una vuelta, y vuelve a empezar.'],0,'La máscara se le pegó con el barniz caliente. Bailaba porque en ese piso no tocan a quien baila.',0,
 ['Se saca la máscara. Tiene la marca de la madera en la frente y cara de cansancio.','Te cuenta cómo llegó, moviendo mucho las manos. Salvo su voz, el pasillo está en silencio.','Dice que es del elenco y que lo esperan para ensayar.'],1,'Movía las manos y los cascabeles no sonaban.']
];
/* piso F: solo se oye. [lo que oyes, lo que oyes si esperas, qué era] viva y entidad */
var V=[
[['Una mujer llora y golpea la puerta con la palma. Dice «quien sea, por favor».','Los golpes suenan cada vez más bajos, a la altura de tus rodillas.','Se iba deslizando hasta el suelo, sin fuerzas.'],['Una mujer llora y golpea la puerta con la palma. Dice «quien sea, por favor».','Los golpes suenan cada vez más arriba, hasta el marco de la puerta.','Golpeaba a tres metros de altura.']],
[['Un hombre respira muy cerca de la puerta y no contesta.','Se traga el llanto y se suena la nariz con la manga.','Le daba miedo que tú fueras uno de ellos.'],['Un hombre respira muy cerca de la puerta y te pide que abras.','Habla largo y rápido. La respiración no se corta mientras habla.','Hablaba y respiraba a la vez.']],
[['Un niño canta bajito la canción del ascensor del hotel.','Se equivoca en la letra, se calla y empieza de nuevo.','Cantaba para no oír el pasillo.'],['Un niño canta bajito la canción del ascensor del hotel.','Canta la segunda parte sin dejar de cantar la primera.','Cantaba con dos voces.']],
[['Una uña raspa el metal a la altura de tu cara. Cuando te mueves, para.','Una mujer dice que lleva horas buscando la ranura para abrir.','Se rompió las uñas tratando de abrir la puerta.'],['Una uña raspa el metal a la altura de tu cara. Cuando te mueves, para.','Ahora raspa la puerta y el techo de la cabina a la vez.','Estaba afuera y también encima de ti.']],
[['Un anciano te pide que enciendas una luz. Dice que no ve.','Tropieza, maldice y tantea la pared hasta dar con la puerta.','Se le quebraron los lentes cuando se cortó la luz.'],['Un anciano te pide que enciendas una luz. Dice que no ve.','Te dice que te abroches la ropa, que hace frío.','Te veía a oscuras.']]
];
/* lo que inventa la cabina desde el Nivel 2 */
var X=['En el espejo de la cabina el pasillo está vacío.','El tablero marca cero kilos con un pie adentro.','En el espejo ves que te mira, aunque tiene la cara hacia el pasillo.','Su sombra llega tarde a la pared.','El tablero marca el triple de lo que debería.','Escuchas su voz por el citófono antes de que hable.','La luz parpadea y por un segundo está adentro, a tu lado.','En el espejo tiene la cara de otra persona.','En el techo del pasillo hay pisadas mojadas.','En el espejo falta tu reflejo y está el suyo.','Los dedos no se le doblan cuando toca la baranda.','Su voz suena detrás de ti.'];
var AYUDA=['sujeta la puerta: si te equivocas aquí, el nivel no sube','te avisa: uno de los detalles tiene explicación','entró en pánico y aprieta botones: si aciertas aquí, bajas un piso menos'];
var NIVEL=['Descenso tenso','Anomalía leve','Sangre y corrosión','Avería grave','Colapso inminente'];
var LUZ=['OK','AVISO','F 44','FALLO','ERROR'];

/* ---------- ayudantes ---------- */
var tema=(location.pathname.match(/^\/t(\d+)/)||[])[1],yo=window._userdata||{},cab,IMG,gente={},ult=null,envia=0,prueba=-1;
function $(s,r){return(r||document).querySelector(s)}
function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function ahora(){return Math.floor(Date.now()/6e4)}
function hoy(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\D/g,'')}
function cuenta(s){return(s.match(/[^\s]+/g)||[]).length}
function azar(e,sal,n){var x=(e.p*2654435761+e.v*40503+sal*97)>>>0;x^=x>>>13;x=Math.imul(x,1540483477)>>>0;x^=x>>>15;return(x>>>0)%n}
function foto(n){return IMG+(n<10?'0':'')+n+'.webp'}

/* ---------- estado de cada personaje ----------
   k qué hizo (i entra, s deja subir, c cierra, b botón, e espera, f freno) p minuto w piso n nivel r racha
   v quién espera (-1 si no hay) x vivos a bordo y entidades fuera z vivos que dejó fuera m errores
   o marcas q ayuda del pasajero (9 si no hay) a b personas ya vistas d día h mensajes de hoy */
var C=['k','p','w','n','r','v','x','y','z','m','o','q','a','b','d','h'];
var BOTON=1,FRENO=2,N2=4,N4=8,BAJO15=16,OTRAVEZ=32,SEGUNDO=64,ALAPRIMERA=128,FALLOF=256,MENOS=512,ESPERO=1024,ATRAPADO=2048,SALIO=4096,CAE=8192;
function guarda(e){return C.map(function(c){return c==='k'||c==='d'?e[c]:(c==='v'?e.v+1:e[c]).toString(36)}).join('-')}
function abre(s){var t=s.split('-'),e={};if(t.length!==C.length)return null;C.forEach(function(c,i){e[c]=c==='k'||c==='d'?t[i]:parseInt(t[i],36)});e.v--;return e}
function nuevo(){return{k:'i',p:0,w:30,n:0,r:0,v:-1,x:0,y:0,z:0,m:0,o:0,q:9,a:0,b:0,d:hoy(),h:0}}
function visto(e,v){return v<20?e.a>>v&1:e.b>>(v-20)&1}
function viva(v){return((v&1)^(v>>1&1))===0}
/* quién abre la próxima puerta: lo dice el dado, sin repetir hasta verlos a todos */
function llega(e,cara){
  var v=(cara-1)%40,i;
  if(e.w===4){e.v=v;e.q=9;return} /* en el F los pasajeros no ayudan */
  if(e.a===1048575&&e.b===1048575)e.a=e.b=0;
  for(i=0;i<40&&visto(e,v);i++)v=(v+7)%40;
  if(v<20)e.a|=1<<v;else e.b|=1<<(v-20);
  e.v=v;
}
function marca(e){if(e.n>1)e.o|=N2;if(e.n>3)e.o|=N4;if(e.w<16)e.o|=BAJO15;if(e.o&BAJO15&&e.w>19)e.o|=OTRAVEZ}
/* qué pasa después de publicar */
function sigue(e,cara){
  var f=abre(guarda(e)),F=e.w===4,si,bien,ayuda=e.q;
  if(!cara)return f;
  f.q=9;f.o&=~(MENOS|ESPERO);
  if(e.k==='i'){f.w=30;f.n=f.r=f.x=f.y=f.z=f.m=f.a=f.b=0;f.o=e.o&SEGUNDO;llega(f,cara);return f}
  if(e.k==='e'){f.o|=ESPERO;f.n=Math.min(4,f.n+1);marca(f);return f}
  if(e.k==='f'){
    f.o&=~CAE;f.o|=FRENO;
    if(cara<61){f.n=3;llega(f,cara);return f}
    f.o|=ATRAPADO;f.v=-1;return f}
  if(e.k==='b'){
    f.o|=BOTON;f.n=Math.max(0,f.n-1);if(f.x)f.x--;else f.o|=MENOS;
    f.w=Math.max(4,f.w-3);marca(f);llega(f,cara);return f}
  si=F?e.v%2===0:viva(e.v);bien=(e.k==='s')===si;
  if(bien){
    f.r++;if(si)f.x++;else f.y++;
    if(f.r%3===0&&f.n)f.n--;
    if(F){if(!(e.o&FALLOF))f.o|=ALAPRIMERA;f.o|=SALIO;f.w=1;f.v=-1;return f}
    f.w-=Math.max(1,BAJA[Math.floor((cara-1)/40)]-(ayuda===2?1:0));if(f.w<4)f.w=4;
    if(si)f.q=G[e.v>>1][5];
  }else{
    f.r=0;f.m++;if(si)f.z++;
    if(F)f.o|=FALLOF;
    if(e.n>3&&ayuda!==0){
      f.x=0;f.v=-1;
      if(e.o&FRENO)f.o|=ATRAPADO;else f.o|=CAE;
      return f}
    f.w=Math.min(30,f.w+(F?SUBEF:SUBE[e.n]));
    if(ayuda!==0)f.n=Math.min(4,f.n+1);
  }
  marca(f);llega(f,cara);return f;
}
/* los detalles que ves en una parada */
function detalles(e){
  var l=[],g,d,clave,o,i,quita,t;
  if(e.w===4){d=V[(e.v>>1)%5][e.v%2];l.push({t:d[0]});if(e.o&ESPERO)l.push({t:d[1]});return{n:'Detrás de la puerta',i:21,l:l,falta:0}}
  g=G[e.v>>1];i=viva(e.v);d=i?g[2]:g[6];clave=i?g[3]:g[7];
  t='{MAL}';var mal=(e.w>15?e.w-9:e.w+9)+'01';
  l=d.map(function(s,j){return{t:s.replace(t,mal),c:j===clave}});
  for(i=2;i>0;i--){o=azar(e,i+3,i+1);t=l[i];l[i]=l[o];l[o]=t}
  quita=Math.min(2,(e.n>2?e.n-2:0)+(e.o&MENOS?1:0));t=quita;
  for(i=azar(e,9,3);t;i=(i+1)%l.length)if(!l[i].c){l.splice(i,1);t--;if(!l.length)break}
  if(e.q===1){i=azar(e,5,l.length);for(o=0;o<l.length&&l[i].c;o++)i=(i+1)%l.length;if(!l[i].c)l[i].ok=1}
  if(e.n>3)l.forEach(function(x,j){x.t=x.t.split(' ').map(function(p,k){return p.length>3&&azar(e,40+j*17+k,4)===0?'\u0001'+p+'\u0002':p}).join(' ')});
  if(e.n>1)l.splice(azar(e,7,l.length+1),0,{t:X[azar(e,11,X.length)]});
  return{n:g[0],i:(e.v>>1)+1,uno:g[1],l:l,falta:quita};
}
function lista(d){return(d.uno?'<p>'+d.uno+'</p>':'')+'<ul class="asc30-de">'+d.l.map(function(x){return'<li'+(x.ok?' class="ok"':'')+'>'+x.t.replace(/\u0001/g,'<s>').replace(/\u0002/g,'</s>')+(x.ok?' <em>Tu pasajero dice que eso tiene explicación</em>':'')+'</li>'}).join('')+(d.falta?'<li class="no">'+(d.falta>1?'La luz se corta y te pierdes dos detalles':'La luz se corta y te pierdes un detalle')+'</li>':'')+'</ul>'}

/* ---------- leer los mensajes ---------- */
function cifra(s){return encodeURIComponent(s).replace(/[^A-Za-z0-9%]/g,function(c){return'%'+c.charCodeAt(0).toString(16)}).replace(/%/g,'_')}
function descifra(s){try{return decodeURIComponent(s.replace(/_/g,'%'))}catch(x){return s}}
function anota(id,n,e,g,m){if(!gente[id]||gente[id].e.p<=e.p)gente[id]={n:n,e:e,g:+g||0,m:+m||0}}
function lee(a,pg){
  var n=$('.ep-nom a[href^="/u"]',a),j=$('.asc30-j',a),r={id:n?n.getAttribute('href').replace(/\D/g,''):'',n:n?n.textContent.trim():'',j:j},m=(a.id.match(/\d+/)||[0])[0],d;
  if(!j)return r;
  (j.getAttribute('class')||'').split(/\s+/).forEach(function(x){
    if(x.indexOf('asc30-e-')===0)r.e=abre(x.slice(8));
    if(x.indexOf('asc30-u-')===0){var v=x.slice(8).split('-'),e=abre(v.slice(4).join('-'));if(e)anota(v[0],descifra(v[1]),e,v[2],v[3])}
  });
  d=$('dd',j);r.cara=d?parseInt(d.textContent,10)||0:0;
  if(r.e){r.f=sigue(r.e,r.cara);anota(r.id,r.n,r.f,pg,m)}
  return r;
}
function revisa(doc,pg){
  var l=$$('article.ep',doc).filter(function(a){return!$('.asc30',a)}).map(function(a){return lee(a,pg)}),i;
  for(i=l.length-1;i>-1;i--)if(l[i].id&&(!l[i].j||l[i].e)){ult=l[i];break}
  return l;
}

/* ---------- letrero de luces ---------- */
var F7={'0':[14,17,19,21,25,17,14],'1':[4,12,4,4,4,4,14],'2':[14,17,1,2,4,8,31],'3':[31,2,4,2,1,17,14],'4':[2,6,10,18,31,2,2],'5':[31,16,30,1,1,17,14],'6':[6,8,16,30,17,17,14],'7':[31,1,2,4,8,8,8],'8':[14,17,17,14,17,17,14],'9':[14,17,17,15,1,2,12],A:[14,17,17,31,17,17,17],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],I:[14,4,4,4,4,4,14],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],O:[14,17,17,17,17,17,14],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],V:[17,17,17,17,17,10,4],' ':[0,0,0,0,0,0,0],v:[0,0,31,14,4,0,0],u:[0,0,4,14,31,0,0]};
function luces(t,ancho){var d='',x0=(ancho-(t.length*6-1))/2|0;t.split('').forEach(function(c,i){(F7[c]||F7[' ']).forEach(function(f,y){for(var x=0;x<5;x++)if(f>>(4-x)&1)d+='M'+((x0+i*6+x)*4+2)+' '+(y*4+2)+'h0'})});return d}
function ico(n){return'<i class="asc30-i asc30-i-'+n+'"></i>'}
function led(el,t,n){var a=+el.dataset.a;el.innerHTML='<svg viewBox="0 0 '+a*4+' 28" aria-hidden="true"><path d="'+luces(t,a)+'"/><path class="asc30-sa" d="'+luces(a>20?'44':'F',a)+'"/></svg>';if(n)el.setAttribute('aria-label',n)}
function dos(n){return n===4?' F':(n<10?' ':'')+n}
function lampara(n){return'<span class="asc30-la" title="Nivel '+n+'">'+[1,2,3,4].map(function(i){return'<i'+(i<=n?' class="on"':'')+'></i>'}).join('')+'</span>'}
function piso(n){return n===4?'F':n}

/* ---------- la ficha de cada mensaje ---------- */
function cuento(r){
  var e=r.e,f=r.f,F=e.w===4,g,si,bien,t={};
  if(e.k==='i')return{i:0,h:'Entras al ascensor',t:e.o&SEGUNDO?'Saliste del cuarto piso y la cabina te subió otra vez al 30. Es tu último intento.':'Las puertas se cierran a tu espalda en el piso 30.'};
  if(e.k==='b')return{i:0,h:'Apretaste el botón de emergencia',t:'La cabina se salta la parada y baja. Por el citófono, una voz te pide un nombre y se lo das. '+(e.x?'Cuando vuelve la luz te falta un pasajero.':'En la próxima parada vas a ver un detalle menos.')};
  if(e.k==='e')return{i:21,h:'Esperaste en el cuarto piso',t:'Las puertas siguen cerradas y escuchas un poco más. La cabina se daña: sube un nivel.'};
  if(e.k==='f')return r.cara<61?{i:23,b:1,h:'El freno aguanta',t:'La cabina se detiene de golpe en el piso '+piso(f.w)+'. Los pasajeros que iban contigo ya no están.'}:{i:23,b:0,h:'El freno se rompe',t:'La cabina cae hasta el cuarto piso y las puertas se abren solas. Te quedas ahí.'};
  si=F?e.v%2===0:viva(e.v);bien=(e.k==='s')===si;
  g=F?V[(e.v>>1)%5][e.v%2][2]:si?G[e.v>>1][4]:G[e.v>>1][8];
  t.i=F?21:(e.v>>1)+1;t.b=bien?1:0;
  t.h=(e.k==='s'?'Dejaste subir':'Cerraste las puertas')+(F?' en el F':'');
  t.q=F?'':G[e.v>>1][0];
  t.v=si?(e.v>>1===18&&!F?'Estaban vivas':'Era una persona viva'):'Era una entidad';t.t=g;
  return t;
}
function dibuja(r){
  var e=r.e,f=r.f,c,s,fin='';
  if(!r.cara&&!r.j.textContent.trim())return;
  if(!r.cara){r.j.classList.add('ya');return}
  c=cuento(r);
  if(f.o&SALIO)fin='Sales del edificio';
  else if(f.o&ATRAPADO)fin='Te quedas en el cuarto piso';
  else if(f.o&CAE)fin='La cabina cae. En tu próximo mensaje tira del freno';
  else if(e.k==='i')fin='Empiezas en el piso 30';
  else if(f.w<e.w)fin='Bajas del '+piso(e.w)+' al '+piso(f.w);
  else if(f.w>e.w)fin='Subes del '+piso(e.w)+' al '+piso(f.w);
  else fin='Sigues en el piso '+piso(f.w);
  s='<div class="asc30-v n'+f.n+(c.b===0?' mal':c.b?' bien':'')+'"><div class="asc30-vf">'+(c.i?'<img src="'+foto(c.i)+'" alt="'+esc(c.q||c.h)+'" loading="lazy">':'<i class="asc30-pu"></i><i class="asc30-pu"></i>')+'</div><div class="asc30-vt"><p class="asc30-l">'+(c.b===undefined||c.v===undefined?ico('entra')+'Ascensor de servicio':c.b?ico('acierta')+'Acertaste':ico('falla')+'Te equivocaste')+'</p><h4>'+c.h+'</h4>'+(c.q?'<p class="asc30-vq">'+c.q+'</p>':'')+'<p>'+(c.v?'<b>'+c.v+'.</b> ':'')+c.t+'</p></div><div class="asc30-vp"><div class="asc30-led" data-a="13"></div><b>'+fin+'</b><span>Nivel '+f.n+lampara(f.n)+'</span></div></div>';
  r.j.innerHTML=s;r.j.classList.add('ya');
  led($('.asc30-led',r.j),f.o&SALIO?' 1':f.o&ATRAPADO?' F':dos(f.w));
}

/* ---------- premios ---------- */
function premia(e){
  var s=e.o&SALIO,g={planta:s,limpia:s&&!e.m&&!(e.o&BOTON),llena:s&&e.x>4&&!e.z,cable:s&&e.o&N4,veinte:s&&e.o&OTRAVEZ,huesped:e.o&ATRAPADO&&e.o&BAJO15,botonf:s&&e.o&ALAPRIMERA,llave:s&&e.o&BOTON,espejo:s&&e.o&N2,talisman:s&&e.y>7,placa:s&&e.x>7};
  return $$('.asc30-pr li',cab).filter(function(li){return!!g[li.dataset.r]});
}

function ganado(e){var l=premia(e);return l.length?'<p>Ganaste esto. Pídelo con el botón del final de la página.</p><div class="asc30-ga">'+l.map(function(li){return'<span><img src="'+$('img',li).getAttribute('src')+'" alt="">'+$('b',li).textContent+'</span>'}).join('')+'</div>':''}

/* ---------- tu turno ---------- */
function mio(){var g=gente[yo.user_id];return g?abre(guarda(g.e)):nuevo()}
function traba(e){
  if(!+yo.session_logged_in)return'Conéctate para entrar al ascensor.';
  if(e.o&SALIO)return'Ya saliste del edificio. Pide tus premios al final de la página.';
  if(e.o&ATRAPADO&&e.o&SEGUNDO)return'Te quedaste en el cuarto piso en tu segundo intento. El evento termina aquí para ti.';
  if(ult&&ult.id===String(yo.user_id))return'El último mensaje es tuyo. Espera a que publique otro personaje.';
  if(e.d===hoy()&&e.h>=TOPE)return'Ya publicaste '+TOPE+' veces hoy. Puedes volver mañana.';
  return'';
}
function botones(l){$('.asc30-ac',cab).innerHTML=l.map(function(b){return'<button type="button" class="asc30-b '+(b[2]||'')+'" data-k="'+b[0]+'">'+ico(b[3])+b[1]+'</button>'}).join('');$$('.asc30-ac .asc30-b',cab).forEach(function(b){b.onclick=function(){publica(b.dataset.k)}})}
function escena(src,ab){var i=$('.asc30-es img',cab),s=$('.asc30-es',cab);if(i.getAttribute('src')!==src){s.classList.remove('ab');i.src=src}setTimeout(function(){s.classList.toggle('ab',!!ab)},120)}
function pon(n){cab.className=cab.className.replace(/ ?\bn[0-4]\b/,'')+' n'+n;led($('.asc30-l2',cab),LUZ[n],'Cabina: '+LUZ[n]);$$('[data-lv]',cab).forEach(function(b){b.classList.toggle('on',+b.dataset.lv===n);b.setAttribute('aria-pressed',+b.dataset.lv===n)});$$('.asc30-lv',cab).forEach(function(p,i){p.classList.toggle('on',i===n)})}
/* qué pasa si aprieta el botón en esta parada, con sus números */
function auxilio(e){return'¿Dudas? Sáltate esta parada: bajas al piso '+piso(Math.max(4,e.w-3))+(e.n?' y al nivel '+(e.n-1):'')+'. '+(e.x?'Pierdes a un pasajero':'Ves un detalle menos en la próxima')+'. Solo una vez'}
var PUERTA=[['s','Dejar subir','','sube'],['c','Cerrar puertas','','cierra']];
function pinta(){
  var e=mio(),t=$('.asc30-tu',cab),no=traba(e),d,h=$('h3',t),q=$('.asc30-qu',t),a='',F=e.w===4;
  led($('.asc30-l1',cab),(e.o&SALIO?' 1':dos(e.w))+(e.o&(SALIO|ATRAPADO)?' ':e.r||!e.p?'v':e.m?'u':'v'),'Piso '+(e.o&SALIO?1:piso(e.w)));
  if(prueba<0)pon(e.n);
  if(!e.p||e.o&ATRAPADO&&!(e.o&SEGUNDO)){
    if(e.p){h.textContent='Te quedaste en el cuarto piso';q.innerHTML='<p>Puedes volver a subir una sola vez. Rolea cómo sales del F y vuelves a entrar a la cabina. Empiezas otra vez en el 30, sin pasajeros y sin daños.</p>';escena(foto(21),1)}
    else{h.textContent='Estás en el piso 30';q.innerHTML='<p>Las puertas están cerradas. Rolea cómo llegaste hasta aquí y cómo entras a la cabina.</p><p>El motivo lo eliges tú: una apuesta, una persona que buscas o una llave equivocada que te dieron en recepción.</p>';escena(foto(1),0)}
    botones([['i','Entrar al ascensor','','umbral']]);
  }else if(e.o&SALIO){h.textContent='Saliste del edificio';q.innerHTML='<p>Las puertas se abren en el primer piso y ves la calle. Salieron contigo '+e.x+(e.x===1?' persona viva':' personas vivas')+'.</p>'+ganado(e);escena(foto(22),1);botones([])}
  else if(e.o&ATRAPADO){h.textContent='Te quedaste en el cuarto piso';q.innerHTML='<p>La cabina no vuelve a subir.</p>'+ganado(e);escena(foto(21),1);botones([])}
  else if(e.o&CAE){h.textContent='La cabina cae';q.innerHTML='<p>Se cortó el cable y perdiste a tus pasajeros. Queda una palanca roja junto al tablero. Rolea la caída y cómo tiras del freno.</p><p>La mitad de las veces aguanta. Si se rompe, te quedas en el cuarto piso.</p>';escena(foto(23),1);botones([['f','Tirar del freno','','freno']])}
  else if(e.v<0){h.textContent='El dado no salió';q.innerHTML='<p>Tu último mensaje se publicó sin dado. Avisa a la administración para que lo arregle.</p>';botones([])}
  else{
    d=detalles(e);h.textContent=d.n;
    if(F)a='<p>La cabina se detuvo sola en el cuarto piso. Está oscuro y solo oyes a quien espera.'+(e.n<4&&!(e.o&ESPERO)?' Puedes esperar para oír más, pero el nivel sube uno.':'')+'</p>';
    q.innerHTML=a+lista(d);escena(foto(d.i),1);
    if(F)botones(PUERTA.concat(e.n<4&&!(e.o&ESPERO)?[['e','Esperar y escuchar','li','oido']]:[]));
    else botones(PUERTA.concat(e.o&BOTON?[]:[['b','<span><b>Botón de emergencia</b>'+auxilio(e)+'</span>','em','alarma']]));
  }
  $('.asc30-da',t).innerHTML=e.p&&!(e.o&(SALIO|ATRAPADO|CAE))?'<span>'+ico('piso')+'Piso <b>'+piso(e.w)+'</b></span><span>'+ico('peligro')+'Nivel <b>'+e.n+'</b>'+lampara(e.n)+'</span><span>'+ico('contigo')+'Contigo <b>'+e.x+'</b></span>'+(e.q<3&&!F?'<span class="asc30-ay">'+ico('aviso')+'Tu pasajero '+AYUDA[e.q]+'</span>':''):'';
  $('.asc30-ob',t).innerHTML=e.p&&!(e.o&(SALIO|ATRAPADO))?$('.asc30-ro',$$('.asc30-lv',cab)[e.n]).innerHTML:'';
  $$('.asc30-ac .asc30-b',cab).forEach(function(b){b.disabled=!!no});
  $('.asc30-tu textarea',cab).disabled=!+yo.session_logged_in||!$('.asc30-ac .asc30-b',cab);
  t.classList.toggle('fin',!$('.asc30-ac .asc30-b',cab));
  avisa(no);
  var g=premia(e);$$('.asc30-pr li',cab).forEach(function(li){li.classList.toggle('on',g.indexOf(li)>-1)});
  $('.asc30-pide',cab).disabled=!g.length;$('.asc30-em',cab).classList.toggle('ya',!!(e.o&BOTON));
  bitacora();codigos(e);
}
function avisa(s){var n=cuenta($('.asc30-tu textarea',cab).value);$('.asc30-tu .asc30-av',cab).textContent=s||n+' de '+MIN+' palabras'}

/* ---------- bitácora ---------- */
function estado(e){return e.o&SALIO?'Escapó':e.o&ATRAPADO?'Atrapado':e.o&CAE?'Cayendo':'En descenso'}
function fila(id){
  var g=gente[id],e=g.e,w=e.o&SALIO?1:e.w,p=+yo.user_level>0?premia(e).map(function(li){return $('b',li).textContent}):[];
  return'<li class="'+(e.o&SALIO?'sa':e.o&ATRAPADO?'at':'')+'"><a'+(g.m?' href="/t'+tema+(g.g?'p'+g.g:'')+'-#'+g.m+'" title="Ver su último turno"':'')+'><b>'+esc(g.n)+'</b></a><i class="asc30-hu" style="--w:'+w+'"></i><span>Piso '+piso(w)+'</span>'+lampara(e.n)+'<em>'+estado(e)+'</em>'+(p.length?'<small>Ganó: '+esc(p.join(', '))+'</small>':'')+'</li>';
}
function bitacora(){
  var u=$('.asc30-au',cab),ids=Object.keys(gente),todos=u.classList.contains('todos'),mano=$$('.asc30-bi:not(.asc30-au) li:not(.ej) b',cab).map(function(b){return b.textContent.trim().toUpperCase()});
  ids=ids.filter(function(x){return mano.indexOf(gente[x].n.toUpperCase())<0}).sort(function(a,b){return(gente[a].e.o&SALIO?1:gente[a].e.w)-(gente[b].e.o&SALIO?1:gente[b].e.w)});
  if(!todos)ids=ids.filter(function(x){return x===String(yo.user_id)});
  u.innerHTML=ids.length?ids.map(fila).join(''):'<li class="va">'+(todos?'Todavía no entra ningún personaje':'Todavía no entras al ascensor')+'</li>';
  $('.asc30-todos',cab).innerHTML=ico('todos')+(todos?'Ver solo el mío':'Ver a todos ('+Object.keys(gente).length+')');
}

/* ---------- publicar ---------- */
function ficha(e,k){
  var d=hoy(),n={i:'Entra al ascensor',s:'Deja subir',c:'Cierra las puertas',b:'Botón de emergencia',e:'Espera',f:'Tira del freno'};
  if(k==='i'){var seg=e.o&ATRAPADO?SEGUNDO:0,dd=e.d,hh=e.h;e=nuevo();e.o=seg;e.d=dd;e.h=hh}
  e.h=e.d===d?e.h+1:1;e.d=d;e.p=ahora();e.k=k;
  return'<div class="asc30-j asc30-e-'+guarda(e)+Object.keys(gente).filter(function(x){return x!==String(yo.user_id)}).map(function(x){return' asc30-u-'+x+'-'+cifra(gente[x].n)+'-'+gente[x].g+'-'+gente[x].m+'-'+guarda(gente[x].e)}).join('')+'"><b>Piso '+piso(e.w)+'</b> <b>Nivel '+e.n+'</b> <b>'+n[k]+'</b> [roll="Ascensor"]1[/roll]</div>';
}
function trae(u,o){return fetch(u,o).then(function(r){return r.text()}).then(function(t){return new DOMParser().parseFromString(t,'text/html')})}
function paginas(doc){return $$('a[href^="/t'+tema+'p"]',doc).map(function(a){return+(a.getAttribute('href').match(/^\/t\d+p(\d+)/)||[0,0])[1]})}
function pagina(){return+(location.pathname.match(/^\/t\d+p(\d+)/)||[0,0])[1]}
function ultima(nueva){
  var aca=pagina(),max=Math.max.apply(0,[aca].concat(paginas(document)));
  if(max===aca&&!nueva)return Promise.resolve();
  return trae('/t'+tema+(max?'p'+max:'')+'-').then(function(d){var m=Math.max.apply(0,[max].concat(paginas(d)));if(m===max)return d;max=m;return trae('/t'+tema+'p'+m+'-')}).then(function(d){ult=null;revisa(d,max)});
}
function publica(k){
  var t=$('.asc30-tu textarea',cab),rol=t.value.trim(),antes=guarda(mio());
  if(cuenta(rol)<MIN){avisa('Te faltan '+(MIN-cuenta(rol))+' palabras.');t.focus();return}
  envia=1;$$('.asc30-ac .asc30-b',cab).forEach(function(b){b.disabled=true});avisa('Publicando…');
  if(k==='c'||k==='s')$('.asc30-es',cab).classList.toggle('ab',k==='s');
  ultima(true).then(function(){
    var e=mio(),no=traba(e);
    if(no||guarda(e)!==antes){envia=0;pinta();if(!no)avisa('Tu parada cambió. Revísala antes de decidir.');return}
    var txt=rol+'\n\n'+ficha(e,k);
    return trae('/post?t='+tema+'&mode=reply').then(function(p){
      var f=($('textarea[name=message]',p)||{}).form;if(!f)throw 0;
      var fd=new FormData(f);fd.set('message',txt);fd.set('post','Enviar');fd.delete('preview');fd.delete('draft');
      return trae(f.getAttribute('action')||'/post',{method:'POST',body:fd})
    }).then(function(p){
      var a=$('a[href^="/t'+tema+'"][href*="#"]',p);if(!a)throw 0;
      try{localStorage.removeItem('ascensor-rol')}catch(x){}
      t.value='';var u=a.getAttribute('href');location.href=u;if(u.split('#')[0]===location.pathname)location.reload();
    });
  }).catch(function(){envia=0;pinta();avisa('No se pudo publicar. Tu rol sigue aquí: espera un momento y vuelve a intentarlo, o usa los códigos de más abajo')});
}
/* códigos de respaldo, ya llenos con los datos de quien mira */
function codigos(e){
  var l=!e.p||e.o&ATRAPADO&&!(e.o&SEGUNDO)?[['i','Inscripción']]:e.o&(SALIO|ATRAPADO)||e.v<0&&!(e.o&CAE)?[]:e.o&CAE?[['f','Turno: tirar del freno']]:[['s','Turno: dejar subir'],['c','Turno: cerrar puertas']],q=$('.asc30-cq',cab);
  q.innerHTML=l.map(function(x){return'<button type="button" class="asc30-b li" data-q="'+x[0]+'">'+(x[0]==='c'?'':ico('copia'))+x[1]+'</button>'}).join('');
  $$('button',q).forEach(function(b){b.onclick=function(){copia(b)}});
}
function copia(b){
  var t=$('.asc30-c1',cab),s=b.innerHTML,ok=function(){b.textContent='Copiado';setTimeout(function(){b.innerHTML=s},1800)};
  t.value='Escribe aquí tu rol, con 50 palabras o más.\n\n'+ficha(mio(),b.dataset.q);
  if(navigator.clipboard)navigator.clipboard.writeText(t.value).then(ok,function(){t.select();document.execCommand('copy');ok()});else{t.select();document.execCommand('copy');ok()}
}
function pide(){
  var e=mio(),l=premia(e).map(function(li){return $('b',li).textContent}),q=$('#quickreply textarea[name=message]')||$('form textarea[name=message]'),i=null,
  txt='<div class="asc30-fin"><b>Pido mis premios</b> '+l.join(', ')+'<br><b>Cómo terminó</b> '+estado(e)+', con '+e.x+(e.x===1?' persona viva':' personas vivas')+'</div>';
  if(!q)return;try{i=jQuery(q).sceditor('instance')}catch(x){}
  if(i&&i.val)i.val(txt);else q.value=txt;
  (q.closest('form')||q).scrollIntoView({behavior:'smooth',block:'center'});
  $('.asc30-pav',cab).textContent='Ya está escrito en tu respuesta, más abajo. Revísalo y envíalo.';
}

/* ---------- arranque ---------- */
function empieza(){
  cab=$('.asc30');
  if(!cab||!tema){return}
  IMG=cab.dataset.img;
  /* mirar un nivel: se apaga al tocarlo otra vez */
  $$('[data-lv]',cab).forEach(function(b){b.onclick=function(){var n=+b.dataset.lv;prueba=prueba===n?-1:n;pon(prueba<0?mio().n:n)}});
  revisa(document,pagina()).forEach(function(r){if(r.e)dibuja(r);else if(r.j)r.j.classList.add('ya')});
  var t=$('.asc30-tu textarea',cab);
  try{t.value=localStorage.getItem('ascensor-rol')||''}catch(x){}
  t.oninput=function(){avisa(traba(mio()));try{localStorage.setItem('ascensor-rol',t.value)}catch(x){}};
  $('.asc30-pide',cab).onclick=pide;
  $('.asc30-todos',cab).onclick=function(){$('.asc30-au',cab).classList.toggle('todos');bitacora()};
  pinta();ultima().then(pinta,function(){});
}
window.ascensorPrueba={sigue:sigue,nuevo:nuevo,viva:viva,detalles:detalles,lista:lista,G:G,V:V,X:X,abre:abre,guarda:guarda};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();

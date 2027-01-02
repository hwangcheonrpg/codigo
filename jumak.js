/* Bebe tu propio infierno: el Jumak Ogyeong, bajo la Taberna Deungdae.
   Solo trabaja dentro de su tema, donde existe la barra (.jmk).
   Cada mensaje guarda el avance de quien juega en su propia comanda (jmk-e-...).
   El dado «Barra» (120 caras) trae al cliente, la propina, el efecto de la barra y lo que tenía el vaso que te obligan a beber. */
(function(){
if(window.jumak)return;window.jumak=1;

/* ---------- números del evento ---------- */
var TOPE=3,   /* mensajes al día por personaje */
    MIN=50,   /* palabras por mensaje */
    TRAGOS=20, /* tragos para que llegue la última clienta */
    SUELDO=10000, MEDIAS=50, MAL=1000, /* wones: sueldo de la noche, lo que quita un trago a medias y lo que quita una ofensa */
    PROPINA=[100,200,300]; /* wones por un trago perfecto: el primero, el segundo seguido y del tercero en adelante */

/* ---------- clientes ----------
   nombre, cómo se ve, [versión A], [versión B]
   los frascos y las botellas van por número, en el orden de la estantería
   versión: qué es (0 vivo, 1 muerto, 2 entidad, 3 vivo con un espíritu), botella, frasco,
   qué te pide, qué ves cuando lo miras bien, cómo se siente, lo que cuenta cuando aciertas */
var G=[
['La mujer de los guantes mojados','Sus guantes chorrean agua sobre la barra.',
 [0,1,3,'Desde que me metí al río no siento las manos. Dame uno para volver a sentirlas.','Se sopla los dedos y su aliento empaña el vidrio.','Mi hermano se ahogó por mi culpa. Yo le solté la mano.','El río estaba crecido y los dos se hundían. Ella lo soltó para agarrarse de una rama y se salvó sola.'],
 [1,5,15,'Quiero llegar a mi casa. Camino toda la noche y siempre vuelvo al río.','Habla mucho rato y no respira ni una vez.','Tengo mucho frío. Me abrigo y no se me quita.','Se ahogó anoche, volviendo a su casa. Todavía no se da cuenta.']],
['El hombre del sombrero negro','Lleva un sombrero negro muy ancho y ropa blanca de funeral.',
 [1,0,6,'Quiero dormir. Mi casa está llena de gente llorando y no me dejan.','Le tocas la mano. Está helada y no tiene pulso.','No entiendo nada. Ayer tenía fiebre y hoy desperté dentro de una caja.','Está en su propio velorio. Se levantó del ataúd a pedir silencio, pero su familia no lo ve.'],
 [2,2,0,'Toco las puertas y no me contestan. Dame uno para que me escuchen.','Chasquea los dedos y se apagan todas las velas. Los chasquea otra vez y se prenden.','Antes las familias me dejaban comida en la puerta. Ahora ya no se acuerdan de mí.','Es el encargado de venir a buscar a los muertos. Antes lo esperaban con la mesa servida. Hoy le cierran la puerta.']],
['El grandote que apuesta','Ocupa dos taburetes y quiere apostar por todo.',
 [2,2,8,'Hace cien años probé un licor riquísimo y no me acuerdo del sabor. Quiero recordarlo.','Te paga con una moneda de oro. La tocas y se convierte en una hoja seca.','Los niños de antes sabían mi nombre. Los de ahora ni saben que existo.','Es un dokkaebi, un duende coreano. Los pescadores le regalaban licor para que no les escondiera las redes. Ya no lo hacen.'],
 [0,3,7,'Dame uno para quedarme callado. Si hablo esta noche, termino a golpes.','Tiene los nudillos rotos y le sale sangre tibia.','Mi socio vendió mi barco sin decirme. ¡Me dan ganas de romper todo!','Lleva un cuchillo en la bota. Vino al bar para no ir a la casa de su socio.']],
['La novia','Lleva un vestido rojo de novia y está descalza.',
 [1,8,2,'Quiero despedirme de mi novio. Mañana se casa con mi hermana.','Le acercas una vela a la cara y la llama no se mueve. No está respirando.','Ella se queda con mi vestido, mi fiesta y mi novio. ¿Por qué ella y no yo?','Murió un día antes de su boda. Su familia ya había pagado la fiesta y casó a la otra hija.'],
 [3,4,1,'Una mujer se me metió en el cuerpo y no se va. Sácamela.','Firma la cuenta y su mano, sola, tacha el nombre y escribe otro.','Llevo nueve días con fiebre. Me duele todo.','Compró el vestido usado. La dueña anterior murió con él puesto y quiere casarse usando su cuerpo.']],
['La buceadora','Lleva traje de goma, una máscara y una red con conchas.',
 [0,1,10,'Quiero pedirle perdón a mi amiga. Yo salí del agua y ella no.','Toma aire y lo suelta con un silbido. Tiene las mejillas rojas.','La vi atrapada en el fondo y no la ayudé. Fue culpa mía.','Bucearon juntas treinta años. Ese día se le acababa el aire y subió sola.'],
 [1,6,11,'Quiero cuidar a mi hija. Ahora bucea sola y yo no puedo ir con ella.','Su máscara está llena de agua hasta arriba. No respira y conversa tranquila.','Tengo mucho miedo. Ella se mete al mar hasta con tormenta.','Se ahogó cuando su hija tenía veinte años. Cada vez que la hija bucea, ella nada debajo.']],
['El marinero de los dos relojes','Lleva un reloj en cada mano y un gorro de lana.',
 [1,0,12,'Busco a mis compañeros. Íbamos todos en el mismo barco y no los encuentro.','Tiene los labios azules. Le tomas el pulso y no hay.','¿Qué día es? ¿Ya pasó la tormenta? No sé cómo llegué aquí.','Su barco se hundió a las 3:12. Él llegó caminando por el fondo del mar.'],
 [3,3,13,'Le robé este reloj a un ahogado y me lo cobra todas las noches. Quiero pagarle lo que le debo.','Una de sus manos le pega a la otra. Él le grita que pare.','¡Me rompió la casa, la radio y el bote! ¡Qué rabia me da!','El ahogado se le metió en la mano derecha. Quiere su reloj de vuelta.']],
['La mujer del espejo','Trae un espejo tapado con una sábana.',
 [3,1,5,'No quiero ver mi cara nunca más. Dame uno que me la tape.','Ella está quieta y seria, pero su mano izquierda te saluda sola.','Mi mamá se murió esperándome y yo estaba en una fiesta. Me siento muy culpable.','Su mamá murió frente a ese espejo y se le metió en el cuerpo. A veces le mueve una mano.'],
 [0,4,14,'Ya no puedo subir la escalera sola. Dame uno para tener más fuerzas.','Se le ve latir una vena en el cuello.','Estoy enferma. El doctor me dio tres remedios y ninguno sirve.','Trabajó diez años con químicos en una lavandería. Vende el espejo para pagar el hospital.']],
['El hombre del maletín','Un oficinista de corbata. No suelta su maletín.',
 [0,1,4,'Tengo las manos sucias y no se me limpian con nada. Dame uno que me las lave.','Suda mucho. Se le pega la camisa a la espalda.','Firmé un papel y una familia se quedó sin casa. Fue culpa mía.','Los echaron en pleno invierno. Él firmó la orden con esa mano.'],
 [1,9,16,'Mañana tengo un examen para que me suban de puesto. Quiero aprobarlo por fin.','Se afloja la corbata. Tiene la piel gris y no respira.','No doy más de sueño. Nunca me han dado vacaciones.','Murió en su escritorio un viernes y sigue yendo a trabajar. Da el mismo examen todos los años.']],
['La anciana de la bolsa','Una anciana con una bolsa llena de verduras.',
 [2,3,17,'Una niña siempre me gana corriendo y llega antes a su casa. Quiero ser más rápida que ella.','Debajo de la falda se le asoma una cola rayada.','¡Me cerró la puerta en la cara! Me dio tanta rabia que rompí la cerca.','Es el tigre de los cuentos coreanos. Se disfraza de abuela para que le abran la puerta.'],
 [0,2,7,'Me duele mucho la rodilla. Dame uno para no sentirla.','Se cansa al hablar y para a tomar aire.','Mi hijo ya no me llama. Creo que se olvidó de mí.','El hijo vive en Busan. Le manda dinero todos los meses, pero no la llama.']],
['El soldado','Lleva un uniforme de hace setenta años.',
 [1,5,18,'Si me duermo en la nieve, no despierto más. Dame uno para seguir despierto.','Tiene la piel azul y escarcha en los ojos. No respira.','Hace mucho frío. Mira, tengo hielo en las manos.','Murió congelado en la guerra, esperando una orden. Todavía la espera.'],
 [3,0,19,'Quiero saber la verdad. ¿Quién soy, el actor o el soldado?','Habla con dos voces distintas y las dos salen de su boca.','Me acuerdo de una guerra en la que no estuve. No entiendo qué me pasa.','Es actor. Se puso el uniforme de un soldado muerto para ensayar y el soldado se le metió en el cuerpo.']],
['La cantante','Lleva un vestido brillante y una bufanda muy apretada.',
 [1,3,20,'Perdí la voz. Devuélvemela, que quiero cantar una vez más.','Se saca la bufanda. Tiene un corte en el cuello y no le sale sangre.','El dueño del teatro me hizo esto y sigue libre. ¡Lo odio!','La mataron en el Teatro Jinju en 1978. El dueño les dijo a todos que se había ido de viaje.'],
 [0,4,21,'El doctor dice que me queda poco. Dame uno para vivir más.','Tose y te salpica la mano. Está tibio.','Estoy enferma de la garganta. Me arde cada vez que canto.','Tiene un tumor en la garganta. Quiere alcanzar a cantar las cinco noches de su contrato.']],
['El leñador','Lleva un hacha y un sombrero con hojas.',
 [3,1,1,'Un espíritu se me subió a la espalda y no se baja. Sácamelo.','Camina doblado. En los hombros se le marcan unos dedos que no son suyos.','Sabía que ese árbol era sagrado y lo corté igual. Es mi culpa.','El espíritu vivía en ese árbol. Se quedó sin casa y ahora vive en su espalda.'],
 [2,7,22,'Quemaron mi bosque. Quiero que los árboles vuelvan a crecer.','Le salen raíces y hojas de los brazos.','Lloro todos los días. Yo conocía a cada árbol por su nombre.','Es el espíritu del bosque que quemaron para hacer el puerto. De noche planta semillas en el muelle.']],
['La costurera','Tiene los dedos llenos de pinchazos.',
 [0,8,23,'Mi marido me dejó una carta y no me la saco de la cabeza. Quiero olvidarla.','Se pincha un dedo y le sale sangre.','Se fue con otra mujer. ¿Qué tiene ella que no tenga yo?','La carta traía la dirección de la otra casa. Ella igual le planchó la camisa para que se fuera.'],
 [2,9,9,'A una pareja se le soltó el nudo. Dame uno para unirlos otra vez.','Hace un nudo en el aire y dos desconocidos del bar se toman de la mano.','Llevo mil años trabajando sin descansar. Se me cierran los ojos.','Es quien une a las parejas con un hilo rojo. Este año nacieron seis niños y todavía le falta atarles el suyo.']],
['El cartero','Lleva uniforme de correo y una bolsa al hombro.',
 [1,1,24,'Prometí entregar esta carta y no lo hice. Dame uno para cumplir mi promesa.','Camina por el piso mojado y no deja huellas. Tampoco respira.','La carta era urgente y la guardé por flojera. Murieron once personas por mi culpa.','La carta decía que un barco no debía salir. Salió igual.'],
 [0,0,8,'Perdí la memoria en un accidente. Quiero recordar de quién son estas cartas.','Se saca los zapatos. Tiene ampollas y le duelen.','No sé dónde vivo. Una mujer me abre la puerta y no la conozco.','Lo atropelló un camión. Esa mujer es su esposa y las cartas eran para ella.']],
['El músico del tambor','Trae un tambor de dos caras.',
 [2,3,25,'La gente me mira y me tira piedras. Dame uno para que no me vean.','Mientras más lo miras, más alto se pone. Ya toca el techo.','¡Yo no les hice nada! ¡Estoy furioso!','Es un eoduksini, un ser que crece cuando lo miran. Por eso vive escondido en lo oscuro.'],
 [0,2,26,'Mi último alumno se quiere ir a Seúl. Dame uno para que se quede conmigo.','Sopla el vaso y lo empaña con el aliento.','Le enseñé a tocar a todo el pueblo y ya no se acuerdan de mí.','El alumno se va el lunes. Él le va a regalar su tambor.']],
['La pescadera','Lleva delantal, botas y olor a pescado.',
 [3,4,6,'Todas las noches me levanto dormida y termino en el mar. Yo solo quiero dormir.','Le haces una pregunta y te contestan dos voces a la vez.','Tengo fiebre y ronchas en todo el cuerpo.','Limpió una anguila blanca que tenía dueño. El dueño se le metió en el cuerpo y la lleva al mar.'],
 [1,5,27,'Tengo una herida abierta. Dame uno para cerrarla.','Te muestra la herida. Es muy honda y no le sale sangre.','Cierra la puerta, por favor. Me estoy congelando.','Tuvo un accidente en la cámara de frío del mercado. La encontraron al otro día.']],
['El turista','Lleva una cámara y un mapa del festival.',
 [1,6,28,'El bosque está muy oscuro. Dame uno para ver por dónde camino.','Te da la mano. Está helada y no tiene pulso.','Había gente parada entre los árboles, mirándome sin hablar. Tengo mucho miedo.','Siguió unas linternas hasta el bosque y no volvió. Su grupo se fue de la isla sin él.'],
 [0,8,29,'Mi novia me dejó. Quiero gustarle otra vez.','Bosteza y se le empañan los lentes.','Se fue con otro. Mira la foto, ¿qué tiene él que no tenga yo?','Vinieron a la isla para arreglar la relación. Ella tomó el primer ferry.']],
['La viuda','Va vestida de luto y trae una foto envuelta.',
 [0,3,30,'Hoy enterré a mi marido. No quiero que se levante de la tumba.','Tiene las mejillas rojas y la mano tibia.','Me trató mal veinte años. ¡Qué rabia le tengo!','Su marido le hizo la vida imposible. Fue la única que no lloró en el entierro.'],
 [3,7,31,'Mi marido murió. Quiero hablar con él una vez más.','Ella respira. Debajo de su abrigo hay un bulto que también respira.','Lo echo mucho de menos. No paro de llorar.','Su marido no se fue. Vive pegado a su espalda desde el entierro.']],
['El repartidor','Lleva un casco de moto y una caja de comida.',
 [1,7,32,'Mi mamá me espera despierta. Quiero mandarle un recado: no voy a llegar.','Tiene el casco partido en dos y una herida que no sangra.','Estoy muy triste. La voy a echar de menos.','Chocó con la moto hace unas horas. Su mamá todavía tiene la luz prendida.'],
 [0,6,33,'Tengo que volver al departamento 4B y no me atrevo. Dame uno para tener valor.','Tiene la nariz roja por el viento y las manos tibias.','La última vez me abrió la puerta una mano sola. Tengo mucho miedo.','El 4B está vacío desde 1979, pero siguen pidiendo comida desde ahí.']],
['La mujer del abrigo de piel','Lleva un abrigo de piel y los labios muy rojos.',
 [2,1,34,'Quiero ser humana, como tú. Me faltó un solo día.','Debajo del abrigo se le mueven nueve colas.','Él me abrió la puerta de su casa y yo me lo comí. Fue mi culpa.','Es una gumiho, la zorra de nueve colas. Tenía que pasar cien días sin comer gente y falló en el último.'],
 [0,9,35,'Oigo pasos detrás de mí desde que uso este abrigo. Quiero que dejen de seguirme.','Saca una mano del abrigo y se le ve latir la muñeca.','Llevo once noches sin dormir. Estoy muy cansada.','Su marido le dijo que la piel era de zorro. La dueña de esa piel viene a buscarla.']]
];
/* la última clienta: en vez de botella y frasco dice de qué trago sale cada uno (0 el primero, 1 el de la mitad, 2 el último) */
var FIN=['La última clienta','Lleva un delantal igual al tuyo y la llave del bar en el cuello. El pelo le tapa la cara.',
 [2,0,2,'Hazme un trago con tu noche. Usa la botella de tu trago 1 y el frasco de tu trago 20.','Mueve un dedo y todas las lámparas se inclinan hacia ella.'],
 [1,2,0,'Hazme un trago con tu noche. Usa la botella de tu trago 20 y el frasco de tu trago 1.','Le tomas la mano. Está helada y no tiene pulso.'],
 [3,1,2,'Hazme un trago con tu noche. Usa la botella de tu trago 10 y el frasco de tu trago 20.','Le late el cuello, pero lleva otras dos manos agarradas a los hombros.']];
/* lo que ves por el mareo y no es verdad: siempre sombras o reflejos */
var Z=['Su sombra está sentada en otro taburete.','En el reflejo de la botella no tiene cara.','Su sombra toma el vaso antes.','En el reflejo de la bandeja está de pie detrás de ti.','Su sombra tiene una cola.','En el reflejo del cuchillo tiene tu cara.','Su sombra llega hasta el techo.','En el reflejo de la ventana tiene los ojos cerrados.','Su sombra no tiene cabeza.','En el reflejo del vaso se ve mucho más viejo que tú.'];
/* cómo te obligan a beber, según qué es el cliente */
var OBLIGA=[
['Saca un frasquito del bolsillo, lo echa en tu vaso y te dice: «Ahora bebe tú».','Te agarra de la manga, le echa unas gotas a tu vaso y te dice: «No me voy hasta que te lo tomes».'],
['Te agarra la muñeca con su mano helada, echa polvo en tu vaso y te dice: «Bebe».','Estruja su manga mojada sobre tu vaso y te dice: «Ahora te toca a ti».'],
['La puerta se cierra sola. Le echa unas gotas a tu vaso y te dice: «Bebe y me voy».','Pasa la mano sobre tu vaso y el licor cambia de color. «Tómatelo», te dice.'],
['Una de sus manos le echa unas gotas a tu vaso. La otra intenta pararla y no puede. «Bebe», dice una voz que no es la suya.','Te pide perdón mientras su mano, sola, le echa polvo a tu vaso y te lo acerca.']];
/* lo que tenía el vaso: nombre, qué te pasa, mareo, efecto en el turno siguiente
   efectos: 1 palabras borrosas, 2 botellas sin nombre, 3 frascos sin nombre, 4 formas de servir sin nombre, 5 te dicen qué es, 6 una mentira más */
var ECHA=[
['Agua de un pozo sucio','Toses agua verde y mojas los frascos. Se les borran los nombres.',0,3],
['Tierra de una tumba','Te cuesta respirar y sientes que estás bajo tierra.',1,0],
['Pelo','Un mechón se te atora en la garganta. Mientras te lo sacas, se te olvida cómo se sirve cada trago.',0,4],
['Sangre del cliente','Ves un recuerdo suyo, con su cara y su voz. Ahora entiendes mejor a los demás.',0,5],
['Ceniza de un talismán','Sientes un calor rico en el pecho y se te pasa un poco el mareo.',-1,0],
['Licor para un muerto','Lo sacó de la mesa de un funeral. Es tan fuerte que ves borroso.',0,1],
['Una raíz venenosa','Se te duermen los labios y las manos. No te mueres, pero se te olvida cómo servir.',0,4],
['Un ciempiés molido','Sientes patas caminando por tu brazo. Te sacudes y desordenas todas las botellas.',0,2],
['Solo miel','El cliente se ríe de tu cara de susto. Te sientes mejor.',-1,0],
['Uñas cortadas','Al fondo del bar ves a una persona con tu misma cara. Te cuesta saber qué es real.',0,6],
['Lágrimas','Te pones a llorar y no puedes parar. Con los ojos mojados ves borroso.',0,1],
['Tinta','Se te manchan las manos de negro y ensucias los nombres de los frascos.',0,3],
['Agua de lavar a un muerto','Hueles a funeral. Te da vueltas la cabeza y los clientes te dan el pésame.',1,0],
['Licor de serpiente','Te sube un calor por todo el cuerpo y ves mejor que antes.',0,5],
['Agua de mar','Sientes que el piso se mueve. Te agarras del estante y se desordenan las botellas.',0,2]];

/* ---------- carta: nombre del trago, cómo se ve, a qué huele, color ---------- */
var BA=[['Niebla de sótano','Blanco y espeso, con espuma en los bordes','levadura y tierra mojada',['#d6ccb9','#aca08c','#ece4d5']],
['Arrozal quemado','Gris claro, con puntos negros que no bajan','arroz quemado',['#98a1a1','#6c7577','#c3c9c5']],
['Altar vacío','Claro, con un brillo de vela','arroz dulce y madera de altar',['#c9c19c','#a0976f','#e2dcc0']],
['Mora negra','Morado, casi negro, y mancha el vidrio','moras pasadas y hierro',['#5f2a41','#3e1b2c','#7f3f5a']],
['Raíz amarga','Verde amarillento, con hebras en el fondo','corteza y remedio',['#8b8455','#625c38','#b0a873']],
['Sol de jengibre','Dorado, con un calor que empaña el vidrio','jengibre y pera',['#b89a5e','#8f7440','#d2ba84']],
['Pino de noche','Verde claro, con agujas finas en el fondo','pino recién cortado',['#8f9d84','#677460','#b3bda8']],
['Azalea caída','Rosado pálido, con pétalos deshechos','flores mojadas',['#b58a86','#8d6563','#cfaaa5']],
['Cinco sabores','Rojo claro, y cambia de tono cuando lo mueves','bayas ácidas',['#9c4a44','#713230','#b96d63']],
['Raíz despierta','Amarillo pálido, con una raíz apoyada en el vidrio','tierra y raíz',['#b5a77c','#8b7e58','#cfc49d']]];
var FR=[['en incienso','una capa de ceniza que gira sola','incienso apagado'],
['en sal','cristales pegados al borde','mar y cuero'],
['de luto','una flor abierta flotando','velorio'],
['al calor','hojas negras que todavía humean','hierba quemada',['#2b2422',12]],
['bajo la lluvia','anillos en la superficie sin que lo toquen','lluvia sobre teja'],
['en tinta','hilos negros que bajan hasta el fondo','tinta y humedad',['#2a2628',38]],
['para dormir','semillas oscuras que golpean el vidrio','fruta dulce',['#8f4f38',10]],
['en silencio','granos rojos en la superficie','limón y pimienta'],
['con miel','un chorro de miel que no termina de caer','cera y humo',['#a98a55',26]],
['con hilo rojo','un hilo rojo que cuelga por fuera','tela mojada',['#793a38',14]],
['con loto','un pétalo blanco que flota y no se moja','agua quieta'],
['de mar','un brillo de concha en el fondo','sal y algas'],
['en telaraña','hilos blancos de un borde al otro','polvo de altar'],
['con moneda','una moneda agujereada en el fondo','metal frío'],
['con piñones','piñones dorados que flotan juntos','resina tostada'],
['con hibisco','una flor blanca de centro rojo','jardín mojado'],
['con escamas','escamas plateadas que giran','río'],
['al galope','tres crines enrolladas en el borde','establo'],
['tostado','hojas oscuras abiertas en el fondo','té quemado',['#5d4a38',20]],
['de espejo','un polvo de bronce que refleja la lámpara','metal pulido'],
['con pera','un trozo de pera dorada en el borde','pera asada y canela'],
['con yeongji','una tajada de seta roja','madera vieja'],
['de bellota','una bellota con la raíz recién salida','hojas secas'],
['de amapola','pétalos rojos arrugados','heno'],
['con agujas','un ramo de agujas verdes','pino'],
['de polilla','un polvo gris que apaga el brillo','ropa guardada'],
['con arroz','granos blancos pegados entre sí','arroz recién hecho'],
['con cera','gotas de cera que cierran la superficie','vela apagada'],
['con luz','tres luces que suben y bajan','pasto de noche'],
['en flor','una rama con flores rosadas','durazno'],
['con clavo','un clavo torcido que tiñe el licor','hierro oxidado',['#8f4f38',14]],
['con campanas','una campanilla que suena sola','bronce e incienso'],
['con pluma','una pluma negra y blanca en el borde','viento'],
['con ají','un ají rojo partido a lo largo','ají tostado'],
['de cien días','una cabeza de ajo negro en el fondo','ajo dulce'],
['de solsticio','frijoles rojos que golpean el vidrio','frijol cocido']];
var ESTADO=['Sin mareo','Mareo','Visión doble','A punto de caer'],
    HORA=['12:10 AM','1:00 AM','1:50 AM','2:40 AM','3:30 AM','4:20 AM'],
    CURVA=[3,2,4,0,1,7,9,8,6,5]; /* la botella que enoja a cada dolor */
var EFECTO=['','En tu próximo turno vas a ver palabras borrosas.','En tu próximo turno las botellas van a estar desordenadas y sin nombre.','En tu próximo turno los frascos van a estar sin nombre.','En tu próximo turno las formas de servir van a estar sin nombre.','En tu próximo turno te decimos qué es tu cliente.','En tu próximo turno vas a ver una mentira más.'];
var AVISO=['','Este turno ves palabras borrosas.','Este turno las botellas están desordenadas y sin nombre. Guíate por los dibujos.','Este turno los frascos están sin nombre. Guíate por los dibujos.','Este turno las formas de servir están sin nombre. Guíate por los dibujos.','',''];
var EXIGE=['','El cliente te pide que apagues una lámpara y ahora ves mal.','El cliente golpea el estante y se desordenan las botellas.','El cliente derrama el trago y se borran los nombres de los frascos.','El cliente te aprieta la mano muy fuerte y se te olvida cómo se sirve.'];
var REGALO=['un papel que dice qué es tu próximo cliente.','un vaso de agua. Se te pasa un poco el mareo.','una moneda de la suerte. Tu próximo trago a medias no te va a complicar el turno siguiente.'];
var FALLA=['la botella','el frasco','la forma de servir'];
var OFENSA={sal:'Le pusiste sal y el vaso explotó en su mano. La sal es solo para los vivos.',rito:'Le serviste tres veces, y eso se hace solo con los muertos. Este cliente está vivo y se asustó.',vivo:'Le serviste una sola vez, y eso es para los vivos. Este cliente está muerto y se ofendió.',ojos:'Es una entidad y la miraste a los ojos. Había que servirle en cuenco negro, sin mirar.',furia:'Le diste justo la botella que lo hace enojar.',dos:'Te equivocaste en dos cosas.'};
var QUE=['Está viv@','Está muert@','Es una entidad','Está viv@, con un espíritu'];

/* ---------- ayudantes ---------- */
var tema=(location.pathname.match(/^\/t(\d+)/)||[])[1],yo=window._userdata||{},caja,IMG,gente={},ult=null,sel=[-1,-1,-1],nom=[[],[],[]],para=[[],[],[]];
function $(s,r){return(r||document).querySelector(s)}
function $$(s,r){return[].slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function ahora(){return Math.floor(Date.now()/6e4)}
function hoy(){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Santiago',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\D/g,'')}
function cuenta(s){return(s.match(/[^\s]+/g)||[]).length}
function azar(e,sal,n){var x=(e.p*2654435761+e.v*40503+sal*97)>>>0;x^=x>>>13;x=Math.imul(x,1540483477)>>>0;x^=x>>>15;return(x>>>0)%n}
function foto(c,n){return IMG+c+'-'+n+'.svg'}
function dos(n){return(n<10?'0':'')+n}
function miles(n){return String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' wones'}
/* lo que llevas ganado: sueldo más propinas, menos errores */
function sueldo(e){return Math.max(0,SUELDO+e.w*100-MEDIAS*e.y-MAL*e.z)}
/* propina por un trago perfecto, según cuántos van seguidos */
function propina(e){return PROPINA[Math.min(e.r,PROPINA.length)-1]}

/* ---------- lo que se guarda de cada personaje ----------
   k qué hizo (i inicia, t sirve, b bebe lo del cliente, u último trago) p minuto v cliente (-1 si no hay, 40 a 42 el último)
   s tragos servidos n borrachera r perfectos seguidos x perfectos y a medias z ofensas o marcas q efecto en este turno
   a b clientes ya vistos h botella y frasco de tu primer trago, del de la mitad y del último e perfectos por tipo w propinas, en cientos g mezcla de este mensaje
   i tragos de clientes que bebiste j te están obligando a beber d día m mensajes de hoy */
var C=['k','p','v','s','n','r','x','y','z','o','q','a','b','h','e','w','g','i','j','d','m'];
var CERRO=1,DEUDA=2,RODILLAS=4,ATRAPADO=8,SEGUNDO=16,MONEDA=32,RITO=64,PROHIBIDO=128,ULTIMA=256;
function guarda(e){return C.map(function(c){return c==='k'||c==='d'?e[c]:(c==='v'?e.v+1:e[c]).toString(36)}).join('-')}
function abre(s){var t=s.split('-'),e={};if(t.length!==C.length)return null;C.forEach(function(c,i){e[c]=c==='k'||c==='d'?t[i]:parseInt(t[i],36)});e.v--;return e}
function nuevo(){var e={};C.forEach(function(c){e[c]=0});e.k='i';e.v=-1;e.d=hoy();return e}
function visto(e,v){return v<20?e.a>>v&1:e.b>>(v-20)&1}
/* quién se sienta ahora: lo dice el dado, sin repetir */
function llega(e,cara){
  e.j=0;
  if(e.s>=TRAGOS){e.v=40+cara%3;return}
  var v=(cara*17+e.p)%40,i;
  if(e.a===1048575&&e.b===1048575)e.a=e.b=0;
  for(i=0;i<40&&visto(e,v);i++)v=(v+7)%40;
  if(v<20)e.a|=1<<v;else e.b|=1<<(v-20);
  e.v=v;
}
function cliente(v){var f=v>39,g=f?FIN:G[v>>1],d=g[2+(f?v-40:v&1)];return{n:g[0],l:g[1],d:d,f:f,i:f?'21':dos((v>>1)+1)}}
function trago(e,j){return Math.floor(e.h/Math.pow(360,2-j))%360}
function mezcla(g){return[Math.floor(g/144),(g>>2)%36,g%4]}
function pide(e){var c=cliente(e.v),d=c.d;return c.f?[Math.floor(trago(e,d[1])/36),trago(e,d[2])%36,d[0]]:[d[1],d[2],d[0]]}
/* qué tal quedó el trago: t 2 exacto, 1 turbio, 0 ofensa */
function juzga(e){
  var m=mezcla(e.g),q=pide(e),t=q[2],mal=[0,1,2].filter(function(i){return m[i]!==q[i]}),c='';
  if(!mal.length)return{t:2,q:t};
  if(m[1]===1&&q[1]!==1&&(t===1||t===2))c='sal';
  else if(m[2]===1&&(t===0||t===3))c='rito';
  else if(m[2]===0&&t===1)c='vivo';
  else if(m[2]!==2&&t===2)c='ojos';
  else if(e.v<40&&m[0]===CURVA[q[0]])c='furia';
  else if(mal.length>1)c='dos';
  if(e.v>39)return mal.length>1?{t:0,c:c||'dos',q:t}:{t:1,m:mal[0],q:t};
  return c?{t:0,c:c,q:t}:{t:1,m:mal[0],q:t};
}
/* qué pasa después de publicar */
function sigue(e,cara){
  var f=abre(guarda(e)),j,it,c;
  if(!cara)return f;
  if(e.k==='i'){llega(f,cara);return f}
  if(e.k==='b'){
    it=ECHA[(cara-1)>>3];f.i++;f.n=Math.max(0,Math.min(3,f.n+it[2]));if(it[3])f.q=it[3];
    if(f.n>2)f.o|=ULTIMA;llega(f,cara);return f}
  j=juzga(e);f.q=0;
  if(e.k==='u'){
    f.v=-1;
    if(j.t===2){f.o|=CERRO|PROHIBIDO;f.r++;f.w+=propina(f)/100}else if(j.t){f.o|=CERRO|DEUDA;f.y++}
    else{f.z++;f.o|=e.n<2?CERRO|RODILLAS:ATRAPADO}
    return f}
  if(j.t){
    c=mezcla(e.g);f.s++;if(f.s===1||f.s===TRAGOS/2||f.s===TRAGOS)f.h=f.h*360+c[0]*36+c[1];
    if(j.t===2){
      f.x++;f.r++;f.w+=propina(f)/100;f.e+=Math.pow(32,j.q);
      if(f.r%2===0&&f.n)f.n--;
      c=Math.floor((cara-1)/3)%3;
      if(c===1&&f.n)f.n--;else if(c===2)f.o|=MONEDA;else f.q=5;
    }else{f.y++;f.r=0;if(f.o&MONEDA)f.o&=~MONEDA;else f.q=1+(cara-1)%4}
    if(f.i<4&&(cara%5===0||f.s===4&&!f.i)){f.j=1;return f}
  }else{
    f.z++;f.r=0;if(j.c==='rito')f.o|=RITO;
    if(e.n>2){f.o|=ATRAPADO;f.v=-1;return f}
    f.n++;if(f.n>2)f.o|=ULTIMA;
  }
  llega(f,cara);return f;
}
/* las pistas de quien está en la barra */
function detalles(e){
  var c=cliente(e.v),d=c.d,v,falsos=(e.n>2?2:e.n?1:0)+(e.q===6?1:0),z=azar(e,11,Z.length),i;
  /* una palabra borrosa por frase */
  function borra(s,j){var p=s.split(' '),l=[];if(e.n<2&&e.q!==1)return s;p.forEach(function(x,k){if(x.length>3)l.push(k)});j=l[azar(e,40+j*17,l.length)];p[j]='\u0001'+p[j]+'\u0002';return p.join(' ')}
  v=[borra(d[4],1)];
  for(i=0;i<falsos;i++)v.splice(azar(e,7+i,v.length+1),0,Z[(z+i*3)%Z.length]);
  return{c:c,pide:borra(d[3],9),siente:c.f?'':borra(d[5],3),ve:v,falsos:falsos}
}
function limpia(s){return s.replace(/\u0001/g,'<s>').replace(/\u0002/g,'</s>')}

/* ---------- el vaso: piezas del grabado, por botella (b), frasco (i) y forma de servir (r) ---------- */
var PIEZA={"r0": "<path fill=\"#6f665f\" d=\"M39.6 168.4C52.2 165.8 77.8 161.8 100.3 161.7C122.8 161.6 147.3 165.2 160 167.9C172.7 170.7 179.5 173.5 168.2 176.3C156.9 179.2 124.9 183.5 99.5 183.4C74.2 183.4 43.6 178.7 32.4 175.9C21.2 173.1 26.9 171.1 39.6 168.4Z\"/><path fill=\"#566873\" d=\"M50.3 61.5C45.7 65.5 52.9 100.3 53.9 110.2C55 120.1 59.3 154.4 60.7 160.4C62.2 166.5 61.3 169.5 68.4 170.5C75.5 171.6 124.4 172.1 131.5 171C138.6 170 138 166 139.4 159.9C140.9 153.8 144.7 119.7 145.7 109.9C146.7 100.1 154.1 65.7 149.5 61.7C145 57.7 109.9 70 99.9 70C90 70 54.9 57.5 50.3 61.5Z\"/><path class=\"li\" d=\"M55.8 83.8C51.7 86.6 58.8 112.8 59.8 120C60.8 127.2 64.6 151.3 65.8 155.6C67.1 159.9 66 162.3 72.3 163C78.5 163.8 121.9 163.4 128.1 162.7C134.3 162.1 133.2 160.6 134.4 156.3C135.6 152 138.7 127.1 139.7 119.9C140.7 112.7 148.1 87 144.2 84.2C140.2 81.4 109.2 92 100.3 91.9C91.5 91.9 59.8 81 55.8 83.8Z\"/><path class=\"ls\" d=\"M118.3 90.1C121.1 84.5 141.3 80.6 143.8 84.1C146.4 87.6 141.5 111.9 140.3 120.3C139.2 128.7 135.5 151.1 134 156.1C132.5 161 131.1 162 127.6 162.8C124.2 163.6 105.2 166.5 104.2 162.9C103.3 159.3 118.1 140.5 119.7 132C121.4 123.5 115.5 95.7 118.3 90.1Z\"/><path class=\"lt\" d=\"M144.1 84.1C144.2 85.1 143.4 85.7 141.8 86.7C140.2 87.7 138.6 88.6 135.6 89.5C132.6 90.3 130 90.7 125.9 91.2C121.8 91.7 118.5 91.9 113.6 92.3C108.7 92.6 104.7 93.1 99.7 93.1C94.7 93.2 91.5 93 86.7 92.6C81.9 92.2 78.2 91.7 74.1 91.1C69.9 90.5 67.3 90.4 64.4 89.6C61.5 88.8 59.8 87.9 58.3 86.8C56.8 85.7 56.2 84.8 56.2 83.8C56.2 82.8 56.6 82.5 58.2 81.5C59.7 80.5 61.5 79.6 64.4 78.7C67.4 77.8 69.8 77.4 74 76.7C78.1 76.1 81.8 75.4 86.7 75.1C91.6 74.9 95.1 75.1 100.2 75.2C105.2 75.3 109 75.3 113.8 75.6C118.7 75.9 122 76.2 126 76.7C130.1 77.3 132.7 77.8 135.6 78.7C138.5 79.5 140 80.4 141.6 81.4C143.2 82.5 144.1 83.1 144.1 84.1Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M57 68C57.2 69.9 57.8 76.1 58 78\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M62 98C62.6 103.6 64.4 122.4 65 128\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M66 136C66.3 137.9 67.3 144.1 67.6 146\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M50 63C54.1 64.1 62.7 67.6 72 69C81.3 70.4 89.5 70.6 100 70.6C110.5 70.6 118.7 70.4 128 69C137.3 67.6 145.9 64.1 150 63\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.6\" stroke-linecap=\"round\" d=\"M70 167L90 168M98 168L110 168\"/>", "r1": "<path fill=\"#2b2422\" d=\"M10.4 106.4C1.1 110.1 10.1 119.3 12.6 125.7C15.1 132.1 17.1 137.9 23.8 140.6C30.5 143.4 42 143 48.6 140.3C55.2 137.6 56.6 132.5 59.1 126.1C61.6 119.6 71.2 109.4 62.1 105.7C53 102 19.6 102.6 10.4 106.4Z\"/><path fill=\"#2b2422\" d=\"M25.5 139.3C20.7 141.4 16.3 148.7 21.1 150.7C26 152.8 46.5 152.6 51.3 150.5C56 148.3 51.3 141.3 46.5 139.2C41.6 137.1 30.2 137.1 25.5 139.3Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"M19.5 117.5Q22.4 118.1 25.2 117.5M30.9 117.5Q33.2 118.7 35.5 117.5M28.9 122.9Q31.4 124.1 34 122.9M20.8 127.1Q24 128.2 27.2 127.1M27.9 132.7Q30.5 133.6 33 132.7\"/><path fill=\"#2b2422\" d=\"M46.1 108.1C48.5 104.9 59.5 102.4 61.9 105.8C64.3 109.2 61.5 119.8 59 126.3C56.5 132.7 52.4 137.5 48.6 140.2C44.8 142.9 38.7 143.9 38.7 140.6C38.7 137.3 47.4 128.6 48.7 122.5C50.1 116.4 43.6 111.2 46.1 108.1Z\"/><path fill=\"#2b2422\" d=\"M62.1 105.7C62.2 106.5 61.8 107.1 60.8 107.9C59.8 108.7 58.7 109.4 56.9 110.1C55 110.7 53.4 110.9 51 111.3C48.7 111.7 47.1 111.8 44.2 112.1C41.4 112.4 38.9 112.7 35.8 112.8C32.8 112.8 30.8 112.7 27.9 112.4C25 112.1 22.9 111.7 20.4 111.2C18 110.8 16.5 110.5 14.8 110C13 109.4 12 109 11 108.3C10.1 107.6 9.7 107 9.7 106.1C9.7 105.3 10 104.6 11 103.8C12 103 13.4 102.5 15.2 101.9C16.9 101.4 18.1 101.3 20.5 100.8C22.9 100.4 25 99.8 27.9 99.5C30.8 99.2 33.3 99.2 36.3 99.2C39.3 99.3 40.9 99.4 43.8 99.7C46.6 100 48.9 100.4 51.4 100.8C53.8 101.3 55.1 101.5 56.8 102C58.5 102.6 59.4 103.3 60.4 103.9C61.4 104.6 62.1 105 62.1 105.7Z\"/><path class=\"lt\" d=\"M58.6 106.7C58.6 107.2 58.4 107.6 57.6 108.2C56.8 108.7 55.9 109.1 54.3 109.5C52.8 109.9 51.3 110 49.2 110.3C47.1 110.6 45.5 110.8 43 111C40.5 111.2 38.4 111.3 35.8 111.3C33.3 111.3 31.6 111.1 29.2 110.9C26.8 110.8 24.9 110.7 22.8 110.4C20.7 110.1 19.3 109.7 17.8 109.2C16.3 108.8 15.6 108.5 14.8 108C14 107.5 13.6 107.1 13.5 106.6C13.5 106 13.6 105.7 14.4 105.2C15.2 104.6 16.1 104.1 17.7 103.7C19.2 103.2 20.5 102.9 22.6 102.7C24.7 102.4 26.4 102.3 28.9 102.2C31.4 102.1 33.3 102.1 36 102.1C38.7 102.1 40.7 102.2 43.1 102.3C45.6 102.4 47.1 102.5 49.1 102.8C51.2 103.1 52.5 103.4 54.1 103.9C55.7 104.3 56.6 104.7 57.4 105.3C58.3 105.8 58.6 106.2 58.6 106.7Z\"/><path fill=\"none\" class=\"lz\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M26 107C28.3 107.2 36.2 107.8 38.5 108\"/><path fill=\"#2b2422\" d=\"M137.6 105.6C128.4 109.3 138.3 119.2 140.9 125.7C143.6 132.1 145.1 137.5 151.7 140.2C158.3 142.9 169.6 142.9 176.2 140.2C182.7 137.5 184.2 132.2 186.8 125.8C189.4 119.4 199.2 109.7 190 106C180.8 102.2 146.8 101.9 137.6 105.6Z\"/><path fill=\"#2b2422\" d=\"M153.4 139.4C148.6 141.5 144 148.6 148.8 150.7C153.7 152.8 174.5 152.7 179.3 150.6C184.1 148.5 179.3 141.4 174.5 139.3C169.6 137.3 158.2 137.3 153.4 139.4Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"M146.2 117.3Q149.4 118.1 152.6 117.3M159.2 118Q161.7 118.7 164.2 118M153.1 122.4Q155.7 122.8 158.4 122.4M154.2 132.1Q157 133.3 159.8 132.1\"/><path fill=\"#2b2422\" d=\"M174.2 107.9C176.7 104.8 187.5 102.6 189.8 106C192.2 109.4 189.3 119.5 186.9 126C184.4 132.4 180.4 138 176.6 140.7C172.8 143.4 166.6 144 166.6 140.6C166.5 137.3 174.8 128.7 176.3 122.6C177.7 116.5 171.7 111 174.2 107.9Z\"/><path fill=\"#2b2422\" d=\"M190.3 105.8C190.3 106.5 189.7 107 188.7 107.8C187.6 108.6 186.5 109.4 184.8 110.1C183.1 110.8 182 111 179.6 111.4C177.2 111.8 174.7 111.9 171.8 112.1C168.9 112.3 166.8 112.6 163.8 112.7C160.9 112.7 158.9 112.5 156.1 112.2C153.3 111.9 151.2 111.5 148.7 111.1C146.3 110.7 144.7 110.7 143 110.1C141.3 109.5 140.4 108.5 139.4 107.8C138.5 107 138.1 106.8 138 106.1C138 105.5 138.2 104.9 139.1 104.2C140 103.5 141.2 102.9 142.9 102.3C144.7 101.7 146.2 101.5 148.7 101C151.1 100.5 153.3 100.1 156.1 99.8C159 99.5 160.9 99.4 163.8 99.4C166.7 99.4 168.8 99.6 171.8 99.8C174.7 100 177 100.1 179.5 100.5C182 100.9 183.3 101.5 185 102.1C186.8 102.8 187.7 103.4 188.7 104.1C189.7 104.8 190.3 105.1 190.3 105.8Z\"/><path class=\"lt\" d=\"M186.7 106.7C186.7 107.3 186.2 107.7 185.4 108.2C184.5 108.8 183.6 109 182.1 109.5C180.6 109.9 179.3 110.2 177.3 110.5C175.2 110.8 173.6 110.8 171.1 111C168.6 111.1 166.7 111.2 164 111.3C161.4 111.3 159.6 111.5 157.1 111.3C154.6 111.1 152.9 110.6 150.8 110.2C148.7 109.9 147.3 109.8 145.8 109.5C144.3 109.1 143.5 108.7 142.8 108.1C142 107.5 141.6 106.9 141.6 106.4C141.6 105.9 142 105.7 142.8 105.2C143.6 104.8 144.3 104.5 145.8 104C147.4 103.5 148.8 103 150.9 102.6C153 102.3 154.8 102.3 157.2 102.2C159.6 102.1 161.3 102 163.9 102C166.5 101.9 168.5 101.9 171 102C173.5 102.1 175.2 102.3 177.3 102.6C179.4 103 180.8 103.3 182.2 103.8C183.7 104.3 184.5 104.6 185.3 105.2C186.1 105.7 186.7 106.1 186.7 106.7Z\"/><path fill=\"none\" class=\"lz\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M154 107C156.3 107.2 164.2 107.8 166.5 108\"/><path fill=\"#8a5f49\" d=\"M52.8 82C36.5 88.8 54.2 106.6 58.9 118.1C63.5 129.7 65.8 139.2 77.7 144C89.6 148.8 110.8 148.7 122.6 143.9C134.5 139 136.8 129.6 141.2 118C145.7 106.4 162.9 88.4 146.4 81.7C129.9 74.9 69.1 75.2 52.8 82Z\"/><path fill=\"#2b2422\" d=\"M81.3 141.8C72.7 145.5 64.6 158.4 73.2 162.2C81.7 166 118.4 165.8 126.9 162.1C135.5 158.4 127.6 146 119.1 142.2C110.5 138.4 89.8 138.1 81.3 141.8Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1.7\" stroke-linecap=\"round\" d=\"M78.5 102.4Q82.9 102.9 87.4 102.4M93.7 102.4Q98.4 102.8 103.1 102.4M75.6 108.6Q80.6 109.3 85.5 108.6M92.7 108.4Q97.6 108.9 102.5 108.4M82.6 116.4Q86.8 117.5 90.9 116.4M76 122.6Q80.9 123.6 85.8 122.6M84 129.5Q89.6 130.2 95.3 129.5\"/><path fill=\"#2b2422\" d=\"M118.3 84.2C122.9 78.6 142.6 75.7 147 82C151.3 88.2 146 106.3 141.4 117.8C136.9 129.4 129.6 139 122.7 143.9C115.8 148.8 104.4 150.1 104.4 144.1C104.3 138.1 119.7 123.1 122.3 111.9C124.9 100.7 113.6 89.8 118.3 84.2Z\"/><path fill=\"#2b2422\" d=\"M147.1 81.8C147 83 146 84 144.3 85.2C142.6 86.5 140.9 87.4 137.7 88.4C134.6 89.5 131.7 90.1 127.4 90.8C123 91.5 119.4 91.9 114.3 92.3C109.2 92.7 105.5 92.8 100.1 92.9C94.7 93 90.7 93 85.5 92.6C80.3 92.2 76.5 91.5 72.2 90.7C67.9 89.9 65.4 89.5 62.3 88.4C59.3 87.4 57.4 86.3 55.7 85.2C54 84 53.3 83.4 53.2 82.2C53.2 81 53.7 80 55.4 78.8C57.1 77.5 59 76.5 62.2 75.5C65.5 74.4 68.4 73.8 72.8 73C77.1 72.3 80.5 72 85.5 71.6C90.6 71.3 94.5 71.2 99.9 71.2C105.3 71.2 109.4 71.2 114.5 71.6C119.7 72 123.1 72.6 127.5 73.4C131.9 74.2 135 74.8 138.2 75.7C141.3 76.7 142.8 77.4 144.5 78.5C146.1 79.7 147.1 80.5 147.1 81.8Z\"/><path class=\"lt\" d=\"M140.5 82.4C140.5 83.4 139.8 84.3 138.4 85.3C136.9 86.2 135.3 86.7 132.6 87.5C129.9 88.2 127.7 88.7 123.9 89.2C120.1 89.7 116.8 89.9 112.3 90.1C107.9 90.3 104.8 90.4 100.1 90.4C95.4 90.4 91.8 90.4 87.3 90.1C82.8 89.9 79.8 89.5 76.1 88.9C72.3 88.4 70 87.8 67.3 87.1C64.6 86.4 63.2 85.9 61.7 85.1C60.2 84.3 59.4 83.7 59.3 82.8C59.3 81.8 59.9 81.1 61.4 80.1C62.9 79.2 64.5 78.5 67.3 77.8C70 77 72.4 76.4 76.2 76C79.9 75.5 82.9 75.4 87.4 75.2C91.8 74.9 95.4 74.6 100.1 74.6C104.8 74.6 108.2 74.9 112.6 75.1C117 75.4 119.9 75.6 123.7 76.1C127.4 76.6 129.9 77 132.6 77.7C135.4 78.5 136.9 79.1 138.4 80C139.8 80.9 140.5 81.4 140.5 82.4Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M14 174C30.1 173.3 67.5 170 100 170C132.5 170 171.6 173.3 188 174\"/>", "r2": "<path fill=\"#2b2422\" d=\"M27.7 84C15.7 89.6 29.5 110.8 35.9 124.1C42.3 137.5 53.2 148.1 62.1 155.6C71 163.1 73.5 162.8 83.5 164.3C93.5 165.9 105.5 165.3 115.8 163.7C126 162.2 129.4 163.4 138.5 156C147.6 148.5 158.1 137.5 164.3 124C170.6 110.5 184.1 89.2 172.1 83.7C160.2 78.1 127.1 94.3 100.1 94.4C73.2 94.4 39.7 78.5 27.7 84Z\"/><path fill=\"#2b2422\" d=\"M78 162.1C68.7 165.1 62.7 174.8 72.1 177.7C81.5 180.7 118.9 181 128.2 178.1C137.4 175.1 131.2 164.7 121.9 161.7C112.5 158.7 87.3 159.2 78 162.1Z\"/><path fill=\"#6f665f\" d=\"M172.3 84C172.4 85.4 171.5 86.7 169.7 88.2C167.9 89.7 166.1 90.6 162.5 91.8C159 93.1 155.8 93.8 150.8 94.8C145.9 95.9 141.9 96.7 136 97.3C130 98 125.7 97.9 118.9 98.2C112.2 98.4 106.7 98.7 99.7 98.8C92.8 98.8 88.4 98.8 81.7 98.4C75.1 98.1 70.2 97.6 64.1 96.8C58 96.1 54.1 95.5 49.1 94.5C44.1 93.5 41 92.7 37.5 91.6C34.1 90.4 32.3 89.6 30.5 88.2C28.8 86.9 28.1 85.8 28.1 84.3C28.2 82.9 28.9 82 30.7 80.5C32.5 79 34.3 77.5 37.8 76.2C41.3 75 44.4 74.7 49.4 73.8C54.3 72.8 58.3 71.9 64.3 71.1C70.3 70.2 74.8 69.7 81.5 69.3C88.2 68.9 93.4 69.1 100.3 69.1C107.2 69 111.7 68.7 118.5 69.2C125.2 69.6 130.3 70.6 136.3 71.4C142.3 72.2 145.7 72.7 150.6 73.6C155.4 74.5 158.8 75 162.3 76.2C165.8 77.5 167.5 78.9 169.4 80.3C171.3 81.8 172.2 82.5 172.3 84Z\"/><path fill=\"#1d1918\" d=\"M165.2 85.1C165.2 86.2 164.5 87 162.9 88.1C161.2 89.2 159.5 90 156.4 91.1C153.3 92.2 150.7 93 146.2 93.9C141.7 94.8 138 95.3 132.5 95.7C127 96.2 122.8 96.2 116.7 96.4C110.7 96.5 106.4 96.7 100.1 96.7C93.8 96.8 89.1 96.8 83 96.5C76.9 96.3 73 95.7 67.6 95.2C62.1 94.7 58.2 94.5 53.8 93.8C49.3 93.1 46.6 92.5 43.6 91.5C40.6 90.4 39.1 89.5 37.5 88.3C35.8 87.2 35 86.5 35 85.4C34.9 84.3 35.7 83.5 37.3 82.5C38.9 81.4 40.6 80.7 43.7 79.7C46.9 78.7 49.9 78 54.3 77.2C58.7 76.4 62.1 76.1 67.5 75.5C72.8 74.9 76.9 74.4 83 74.1C89.1 73.8 94 73.8 100.3 73.8C106.6 73.8 110.8 73.6 116.9 73.9C122.9 74.2 127.1 74.8 132.4 75.4C137.8 76 141.2 76.5 145.7 77.3C150.1 78 153.2 78.4 156.4 79.3C159.6 80.3 161.2 81.3 162.9 82.4C164.5 83.5 165.2 84.1 165.2 85.1Z\"/><path class=\"lt\" d=\"M160.1 86.5C160.2 87.5 159.7 88.3 158.1 89.2C156.5 90 154.6 90.2 151.7 91C148.8 91.8 146.6 92.8 142.5 93.5C138.5 94.2 134.9 94.3 129.9 94.7C124.8 95.1 121.2 95.4 115.6 95.6C110 95.8 105.7 95.9 99.9 95.9C94.1 95.9 90 96 84.4 95.7C78.8 95.5 74.9 95.2 69.9 94.7C64.9 94.1 61.8 93.6 57.7 93C53.7 92.4 51 92.2 48.1 91.4C45.1 90.7 43.4 89.8 41.9 88.9C40.5 87.9 40.2 87.3 40.2 86.4C40.2 85.6 40.4 85 41.9 84.1C43.3 83.2 45.2 82.5 48.2 81.7C51.1 80.9 53.4 80.5 57.5 79.9C61.6 79.2 65.1 78.9 70.2 78.4C75.3 77.9 79.1 77.5 84.7 77.3C90.2 77.1 94.1 77.3 99.9 77.3C105.7 77.3 110.2 77.3 115.8 77.5C121.3 77.7 124.9 77.8 129.8 78.2C134.8 78.7 138.3 79 142.4 79.8C146.6 80.5 149.3 81.3 152.1 82.1C155 82.9 156.3 83.2 157.8 84C159.3 84.9 160 85.6 160.1 86.5Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.8\" stroke-linecap=\"round\" d=\"M45 115.7Q51.3 117 57.7 115.7M65.7 117Q71.1 117.9 76.4 117M86.5 117.2Q93.1 118.6 99.7 117.2M109.8 116.7Q114.6 118.8 119.4 116.7M127.9 115.9Q132.9 116.9 137.8 115.9M146.6 116.8Q151.6 117.5 156.5 116.8M58.6 124.2Q63.3 126 67.9 124.2M76 124.8Q82.7 126 89.4 124.8M99.3 125.2Q104.8 126.4 110.3 125.2M118.8 123.9Q125.2 126 131.6 123.9M141.2 123.6Q147.7 125.3 154.1 123.6M61.8 132.7Q66.9 134.5 71.9 132.7M79.8 132.7Q84.5 133.5 89.2 132.7M98.5 132.2Q103.7 133.1 108.9 132.2M117.8 132.8Q124.1 134.8 130.4 132.8M138.5 133Q143.7 134.9 148.9 133M77.2 142.2Q83.2 144.2 89.2 142.2M98.5 140.6Q104.2 142.3 109.9 140.6M116.9 140.5Q123.2 141.2 129.5 140.5M67.9 149.2Q72.7 150.2 77.6 149.2M87 149.5Q92.3 150.8 97.5 149.5M105.6 149.8Q110 152.2 114.4 149.8M123.8 150.2Q128.5 152.1 133.1 150.2M90.2 158Q95.7 158.9 101.2 158\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M161.8 86.8C158.3 87.6 149.9 89.2 142.8 90.8C135.7 92.4 131 94 123.9 95.4C116.7 96.7 108.2 97.6 104.6 98.1\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M75.7 95.3C73.9 94.9 68 93.6 66.2 93.2\"/><path fill=\"#793a38\" d=\"M28.4 97.7C33.7 98 46.3 108 59.5 111.7C72.8 115.3 84.6 117.3 99.6 117.3C114.5 117.3 126 115.5 139.6 111.8C153.2 108.1 166.9 97.8 172.4 97.5C177.9 97.3 175 105.8 169 110.2C162.9 114.7 152.7 118.4 139.8 121.5C126.9 124.6 114.8 126.8 99.8 126.9C84.8 127 72.4 125.3 59.6 122.1C46.8 119 37.1 114.6 31.2 110C25.4 105.4 23.2 97.4 28.4 97.7Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.8\" stroke-linecap=\"round\" d=\"M50 110L62 114M78 117.6L92 119.4M120 119L134 116\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M82 172C85.4 172.4 93.3 174 100 174C106.7 174 114.6 172.4 118 172\"/>", "r3": "<path fill=\"#c4b596\" d=\"M17.6 159.4C34 154.1 68.9 149.7 99.8 149.4C130.8 149.2 166.4 153.5 183.3 157.8C200.3 162.1 205.4 166.6 190.7 172.5C175.9 178.4 137.8 188.6 104.4 189.6C71.1 190.5 28.3 183.3 12.1 177.6C-4.2 172 1.2 164.6 17.6 159.4Z\"/><path fill=\"none\" stroke=\"#793a38\" stroke-width=\"2.4\" stroke-linecap=\"round\" d=\"M32 168L50 171M34 175L44 177M156 172L172 169M150 179L160 177M84 183L104 184\"/><path fill=\"#566873\" d=\"M53.7 59.6C49.4 63.9 56.6 101 57.7 110.4C58.8 119.9 63 148.9 64.3 154.3C65.7 159.7 64.9 163.6 71.3 164.7C77.7 165.8 122.3 166.2 128.8 165.1C135.3 164.1 134.9 159.9 136.2 154.4C137.6 148.8 141.4 119 142.4 109.6C143.4 100.2 150.3 64.4 146.1 60.2C141.9 56 109.2 67.7 100 67.7C90.8 67.6 57.9 55.3 53.7 59.6Z\"/><path class=\"li\" d=\"M60 81.7C56.4 84.5 63.4 111.4 64.3 118.3C65.3 125.2 67.9 146.9 69 150.8C70.1 154.8 69.7 157.3 75.3 158.1C81 158.8 119.7 159 125.3 158.3C130.9 157.6 129.9 155 131 150.9C132.1 146.9 135.2 124.9 136.1 117.9C137 111 143.3 84.7 139.7 81.8C136.1 79 108.2 89.7 100.3 89.6C92.3 89.6 63.6 78.8 60 81.7Z\"/><path class=\"ls\" d=\"M117.6 88.1C120.2 82.5 137.7 78.6 139.8 82C142 85.5 137 109.9 136 117.9C135 125.9 132.7 146.1 131.4 150.8C130.1 155.4 128.1 156.9 124.9 157.8C121.7 158.6 104.9 161 104.1 157.8C103.3 154.6 116.3 138.3 117.9 130.2C119.5 122.1 115.1 93.7 117.6 88.1Z\"/><path class=\"lt\" d=\"M139.9 82C140 83 139.7 83.5 138.3 84.4C136.8 85.2 134.8 85.9 132.1 86.8C129.4 87.6 127.4 88.3 123.7 88.9C120 89.4 116.7 89.6 112.2 89.9C107.7 90.2 104.4 90.3 99.8 90.4C95.2 90.4 91.7 90.4 87.4 90.1C83.1 89.9 80.4 89.6 76.7 89.1C73.1 88.5 70.6 88.1 67.8 87.2C65 86.4 63.1 85.4 61.7 84.5C60.3 83.5 60.2 83.1 60.3 82.2C60.3 81.3 60.5 80.6 61.9 79.7C63.3 78.8 65 78.1 67.7 77.3C70.4 76.4 72.7 75.7 76.4 75C80.1 74.4 83.2 74 87.6 73.8C92 73.6 95.3 73.9 99.9 73.9C104.5 73.9 107.9 73.5 112.3 73.7C116.6 73.9 119.5 74.4 123.2 75C127 75.6 129.8 76.2 132.5 77C135.3 77.8 136.5 78.2 137.9 79.2C139.3 80.1 139.8 81.1 139.9 82Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M61 66C61.2 67.9 61.8 74.1 62 76\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M66 98C66.6 103.2 68.4 120.8 69 126\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M54 61C58.1 62 67.4 65.3 76 66.6C84.6 67.9 91 68 100 68C109 68 115.4 67.9 124 66.6C132.6 65.3 141.9 62 146 61\"/>", "t3": "<g transform=\"translate(21 -1) rotate(3 100 66)\"><path fill=\"#c4b596\" d=\"M84.1 66.3C86.8 60.2 114.4 60.9 117.4 67.1C120.3 73.3 119.9 134.9 119.3 140.5C118.6 146.2 110.7 134.7 109.4 135C108.1 135.2 104.8 143.1 103.5 143.2C102.3 143.2 96 135.7 94.5 135.5C92.9 135.3 85.8 146.5 85 140.7C84.1 134.9 81.4 72.4 84.1 66.3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M85 68C85.2 79.9 85.8 120.1 86 132\"/><path fill=\"none\" stroke=\"#793a38\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M92 78C95.4 77.8 106.6 77.2 110 77\"/><path fill=\"none\" stroke=\"#793a38\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M101 74C101 75.9 102.9 81 101 84C99.1 87 89.1 87.9 91 90C92.9 92.1 110.8 92.8 111 95C111.2 97.2 92 99.8 92 102C92 104.2 110.8 104.9 111 107C111.2 109.1 96.4 111.9 93 113\"/><path fill=\"none\" stroke=\"#793a38\" stroke-width=\"2.6\" stroke-linecap=\"round\" d=\"M91 82L95 81M107 81L111 83M101 117L101 128\"/></g>", "b0": "<path fill=\"#e6dccb\" d=\"M-31 1C-31 1.7 -31.2 2.4 -31.9 3C-32.7 3.5 -33.9 4 -35.1 4.1C-36.4 4.2 -37.7 4 -38.7 3.7C-39.7 3.3 -40.2 3 -40.6 2.2C-41 1.5 -41.3 0.5 -40.9 -0.2C-40.6 -0.9 -39.9 -1.1 -38.7 -1.5C-37.6 -1.9 -36.3 -2.5 -35 -2.3C-33.7 -2.2 -32.6 -1.3 -31.9 -0.7C-31.1 -0.1 -31 0.3 -31 1Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-38 1.4C-37.4 1.5 -35.6 1.9 -35 2\"/><path fill=\"#e6dccb\" d=\"M-22.6 -4.3C-22.7 -3.7 -23.1 -2.9 -23.8 -2.4C-24.5 -1.9 -25.5 -1.5 -26.5 -1.3C-27.5 -1.2 -28.4 -1.1 -29.2 -1.4C-30.1 -1.7 -30.8 -2.3 -31.1 -3C-31.5 -3.6 -31.5 -4.2 -31.1 -4.8C-30.8 -5.5 -30.2 -6.2 -29.2 -6.5C-28.3 -6.8 -27 -6.6 -25.9 -6.4C-24.9 -6.2 -24.1 -6 -23.4 -5.6C-22.8 -5.2 -22.5 -4.9 -22.6 -4.3Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-28.8 -3.6C-28.3 -3.5 -26.6 -3.1 -26.1 -3\"/><path fill=\"#e6dccb\" d=\"M-27.4 4.9C-27.4 5.5 -27.7 5.8 -28.2 6.3C-28.7 6.7 -29.2 7.2 -30.1 7.3C-31 7.4 -32.3 6.9 -33 6.7C-33.7 6.4 -33.8 6.2 -33.9 5.7C-34.1 5.2 -34.1 4.7 -33.9 4.2C-33.7 3.8 -33.6 3.5 -33 3.3C-32.3 3 -31 2.7 -30.2 2.8C-29.4 2.8 -29.2 3.1 -28.6 3.5C-28.1 3.9 -27.5 4.4 -27.4 4.9Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-32.4 5.4C-32 5.5 -30.7 5.9 -30.3 6\"/><path fill=\"#e6dccb\" d=\"M38.2 2.7C38.2 3.5 38.1 4.3 37.3 5C36.5 5.6 35.3 6.1 34 6.3C32.6 6.5 31.3 6.4 30.1 6C28.9 5.7 28.2 5 27.7 4.2C27.3 3.4 27.2 2.6 27.7 1.8C28.1 1 28.9 0.3 30.1 -0C31.3 -0.4 32.9 -0.3 34.2 -0.1C35.5 0.1 36.3 0.5 37 1.1C37.8 1.6 38.1 2 38.2 2.7Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M30.8 3.4C31.4 3.5 33.5 3.9 34.1 4\"/><path fill=\"#e6dccb\" d=\"M28.8 6.7C28.7 7.2 28.4 7.5 27.9 7.8C27.4 8.2 26.8 8.7 25.9 8.7C24.9 8.8 23.8 8.6 22.9 8.3C22 8 21.3 7.8 21 7.3C20.7 6.8 20.7 6.2 21.1 5.6C21.4 5 22 4.5 22.9 4.2C23.8 3.9 25 3.8 26 3.9C26.9 4.1 27.6 4.5 28.1 5C28.6 5.5 28.8 6.2 28.8 6.7Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M23.4 6.8C23.8 6.9 25.4 7.3 25.8 7.4\"/><path fill=\"#e6dccb\" d=\"M41.2 -2.2C41.3 -1.6 41.3 -0.9 40.7 -0.4C40.2 0.1 39.2 0.3 38.4 0.3C37.6 0.4 37.2 0.2 36.5 -0.1C35.8 -0.5 35.1 -1.1 34.8 -1.5C34.4 -2 34.3 -2 34.5 -2.4C34.8 -2.9 35.4 -3.4 36.1 -3.7C36.9 -4 37.6 -3.9 38.4 -3.9C39.3 -3.8 40.1 -3.8 40.7 -3.5C41.2 -3.2 41.2 -2.8 41.2 -2.2Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M36.6 -1.6C37 -1.5 38.3 -1.1 38.7 -1\"/><path fill=\"#e6dccb\" d=\"M-0.6 7.2C-0.6 7.7 -0.8 7.9 -1.3 8.2C-1.8 8.5 -2.3 8.8 -3.2 8.9C-4 9 -5.2 9 -6 8.7C-6.7 8.4 -7 7.9 -7.2 7.5C-7.5 7 -7.7 6.7 -7.4 6.2C-7.1 5.7 -6.4 5.1 -5.7 5C-4.9 4.8 -4.3 5 -3.5 5.2C-2.6 5.3 -1.7 5.4 -1.1 5.7C-0.6 6.1 -0.5 6.7 -0.6 7.2Z\"/><path fill=\"none\" stroke=\"#6f665f\" stroke-width=\"1\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-5.4 7.4C-5 7.5 -3.7 7.9 -3.3 8\"/>", "b1": "<path fill=\"#2b2422\" d=\"M-3.2 1.8a1.23 1.23 0 1 0 2.47 0a1.23 1.23 0 1 0 -2.47 0M-18.6 3.6a1.25 1.25 0 1 0 2.5 0a1.25 1.25 0 1 0 -2.5 0M6.6 0.7a1.23 1.23 0 1 0 2.46 0a1.23 1.23 0 1 0 -2.46 0M-28 -0.7a0.83 0.83 0 1 0 1.66 0a0.83 0.83 0 1 0 -1.66 0M-33.6 2.2a0.97 0.97 0 1 0 1.94 0a0.97 0.97 0 1 0 -1.94 0M-8 4a0.71 0.71 0 1 0 1.43 0a0.71 0.71 0 1 0 -1.43 0M14.3 -5.2a0.84 0.84 0 1 0 1.67 0a0.84 0.84 0 1 0 -1.67 0M23.2 -1.2a1.04 1.04 0 1 0 2.07 0a1.04 1.04 0 1 0 -2.07 0M0.4 -3.2a1.04 1.04 0 1 0 2.08 0a1.04 1.04 0 1 0 -2.08 0M9.4 -5.2a1.07 1.07 0 1 0 2.13 0a1.07 1.07 0 1 0 -2.13 0M-23.4 -2.5a1.08 1.08 0 1 0 2.16 0a1.08 1.08 0 1 0 -2.16 0M33.7 -0.2a1.46 1.46 0 1 0 2.93 0a1.46 1.46 0 1 0 -2.93 0M-25.3 2.9a1.43 1.43 0 1 0 2.86 0a1.43 1.43 0 1 0 -2.86 0M-12.8 -3a0.71 0.71 0 1 0 1.41 0a0.71 0.71 0 1 0 -1.41 0M17.4 0.7a0.71 0.71 0 1 0 1.43 0a0.71 0.71 0 1 0 -1.43 0M14.8 4.7a1.34 1.34 0 1 0 2.68 0a1.34 1.34 0 1 0 -2.68 0\"/><path fill=\"#8d867b\" d=\"M20.3 -2.7C17.9 -4.5 14.5 -11 15 -15.8C15.5 -20.6 22.6 -23.4 22.9 -28.3C23.2 -33.2 16.4 -38.1 16.9 -42.2C17.3 -46.2 23.6 -50.3 25.3 -49.8C27.1 -49.4 25 -43.6 26 -39.9C27 -36.2 30.9 -34 30.7 -30C30.5 -25.9 25.7 -22.5 25.2 -18.1C24.6 -13.6 28.7 -9 27.8 -6.1C26.9 -3.2 22.7 -0.9 20.3 -2.7Z\"/>", "b2": "<path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-30 -1C-25.9 -1.6 -12.1 -3.4 -8 -4\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M4 -4.6C5.9 -4.6 12.1 -4.4 14 -4.4\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8 4C11.7 3.6 24.3 2.4 28 2\"/>", "b3": "<path fill=\"#5a2a2a\" d=\"M-45.2 -3.9C-42 -3.5 -35.6 0.2 -33.9 4.3C-32.2 8.3 -35.4 11.9 -36.1 17.9C-36.9 23.8 -36.9 31.6 -37.9 36.1C-38.8 40.6 -39.8 42.1 -41.1 42.1C-42.4 42.1 -43.9 40 -44.7 36.2C-45.4 32.4 -44.7 26.4 -45.2 21.8C-45.8 17.3 -46.7 15.6 -47.8 11.9C-48.9 8.2 -51.6 5.1 -51.1 2.2C-50.7 -0.8 -48.5 -4.3 -45.2 -3.9Z\"/><path fill=\"#5a2a2a\" d=\"M-43 44.9C-43.7 45.9 -42.5 49 -42.7 50.5C-42.8 52.1 -43.9 52.4 -43.6 53.2C-43.3 54.1 -42 55 -41.1 55C-40.2 54.9 -39 53.9 -38.6 53.1C-38.3 52.3 -39.1 52 -39.2 50.5C-39.2 49 -38.1 46 -38.9 45C-39.6 43.9 -42.2 43.9 -43 44.9Z\"/><path fill=\"#5a2a2a\" d=\"M38.1 3.2C39.1 -1.3 45.1 -4.8 47.1 -4.2C49.2 -3.7 49.1 1.2 49.1 6.1C49 10.9 47.6 18 46.8 21.8C46 25.5 45.8 26.3 44.8 26C43.9 25.7 43.1 24.2 41.8 20C40.6 15.7 37.1 7.7 38.1 3.2Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-44 6C-43.7 9.4 -42.9 20.6 -42.6 24\"/>", "b4": "<path fill=\"#c4b596\" d=\"M-25.5 1.5C-29.3 -1.7 -31.2 -9.1 -33.8 -14.3C-36.4 -19.6 -39.2 -23.6 -39.5 -26.5C-39.9 -29.4 -37.8 -31.1 -35.6 -29.8C-33.4 -28.5 -29.8 -19.1 -27.6 -19.5C-25.5 -19.9 -25.7 -30 -24.3 -32.2C-22.8 -34.3 -20.5 -34.2 -19.8 -31.2C-19 -28.3 -21.8 -21.4 -20.2 -16.3C-18.7 -11.1 -12.9 -7.2 -11.6 -3.6C-10.4 -0.1 -11.1 1.8 -13.7 2.7C-16.3 3.7 -21.8 4.7 -25.5 1.5Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1.5\" stroke-linecap=\"round\" d=\"M-30 -14L-26 -16M-25 -7L-20 -9M-36 -24L-33 -26\"/>", "i0": "<path fill=\"#8d867b\" d=\"M-15.7 -1.9C-11.8 -3.3 -6 -5.3 0.2 -5.7C6.5 -6.1 13.3 -5.2 17.8 -3.9C22.3 -2.6 25.8 -0.3 24.3 1.3C22.9 2.9 16.1 4 10.1 4.7C4 5.5 -2.4 5.9 -8.1 5.4C-13.7 4.9 -18.9 3.2 -20.3 1.9C-21.7 0.5 -19.5 -0.4 -15.7 -1.9Z\"/><path fill=\"#2b2422\" d=\"M18.3 -0.4a0.83 0.83 0 1 0 1.65 0a0.83 0.83 0 1 0 -1.65 0M-8.7 3.6a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0M-4.3 1.1a1.18 1.18 0 1 0 2.37 0a1.18 1.18 0 1 0 -2.37 0M-1.4 -3.7a1.04 1.04 0 1 0 2.09 0a1.04 1.04 0 1 0 -2.09 0M7.1 -1.9a1.11 1.11 0 1 0 2.23 0a1.11 1.11 0 1 0 -2.23 0M7.9 3.1a0.83 0.83 0 1 0 1.66 0a0.83 0.83 0 1 0 -1.66 0M-9.6 -3.2a1.09 1.09 0 1 0 2.18 0a1.09 1.09 0 1 0 -2.18 0M3.5 -0.5a0.79 0.79 0 1 0 1.58 0a0.79 0.79 0 1 0 -1.58 0\"/><path fill=\"#8d867b\" d=\"M9.7 0.7a1.15 1.15 0 1 0 2.29 0a1.15 1.15 0 1 0 -2.29 0M-13.5 -5.2a1.29 1.29 0 1 0 2.57 0a1.29 1.29 0 1 0 -2.57 0M-0.1 -0.9a1.59 1.59 0 1 0 3.19 0a1.59 1.59 0 1 0 -3.19 0M-31.1 -0.6a1.07 1.07 0 1 0 2.13 0a1.07 1.07 0 1 0 -2.13 0M-20.4 -5.6a1.33 1.33 0 1 0 2.66 0a1.33 1.33 0 1 0 -2.66 0M-22.8 0.1a0.81 0.81 0 1 0 1.62 0a0.81 0.81 0 1 0 -1.62 0M-24.8 -3.7a1.04 1.04 0 1 0 2.08 0a1.04 1.04 0 1 0 -2.08 0M3 5.2a1.32 1.32 0 1 0 2.64 0a1.32 1.32 0 1 0 -2.64 0M-5 -6.7a0.95 0.95 0 1 0 1.9 0a0.95 0.95 0 1 0 -1.9 0M31 -2.7a1.09 1.09 0 1 0 2.18 0a1.09 1.09 0 1 0 -2.18 0M-16.7 2.4a0.88 0.88 0 1 0 1.76 0a0.88 0.88 0 1 0 -1.76 0M-36.8 2.1a1.5 1.5 0 1 0 3.01 0a1.5 1.5 0 1 0 -3.01 0\"/><path fill=\"none\" stroke=\"#8f4f38\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M8 -4C9.1 -10.7 13.3 -29.9 14 -40C14.7 -50.1 12.4 -54.6 12 -58\"/><path fill=\"#8d867b\" d=\"M8.8 -57.8C6.5 -59.7 3.5 -65.7 3.9 -69.8C4.3 -73.9 10.3 -75.5 10.9 -79.7C11.4 -83.9 6.4 -88.7 6.9 -92.2C7.4 -95.6 12.3 -99.4 13.7 -98.2C15.2 -97 13.6 -89.9 14.8 -85.8C15.9 -81.7 19.9 -79.9 19.7 -76.2C19.5 -72.6 14.5 -69.4 13.8 -66.2C13.2 -63.1 17.1 -60.9 16.2 -59.3C15.2 -57.7 11 -55.8 8.8 -57.8Z\"/>", "i1": "<path fill=\"#e6dccb\" d=\"M-46.8 -2.9L-43.6 -6.6L-39.6 -3.2L-42.1 0.6Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-44.8 -1.9L-41.9 -0.8\"/><path fill=\"#e6dccb\" d=\"M-41 3.8L-38.1 -0.1L-32.9 3.3L-36 7.8Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-39 5.2L-35.8 6.4\"/><path fill=\"#e6dccb\" d=\"M-30.6 6.7L-27.4 3.7L-23.4 6.7L-26.6 10.3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-28.7 8L-26 9\"/><path fill=\"#e6dccb\" d=\"M-19.8 8.8L-16.5 5.1L-12.4 8.8L-15.5 13.1Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-17.9 10.1L-14.9 11.3\"/><path fill=\"#e6dccb\" d=\"M-7.2 10L-4.7 6.8L-1 9.3L-3.1 13Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-5.6 11L-3 11.9\"/><path fill=\"#e6dccb\" d=\"M4.4 9.4L7.5 6L12 9.4L8.8 13.5Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M6.1 10.7L9.1 11.9\"/><path fill=\"#e6dccb\" d=\"M16.4 8.4L19.5 4.8L23.7 8.2L20.6 11.7Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M18.3 9.4L21 10.4\"/><path fill=\"#e6dccb\" d=\"M27 5.9L30.5 1.9L34.7 5.4L31.9 10.3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M29 7.2L32.2 8.4\"/><path fill=\"#e6dccb\" d=\"M37.4 1L40.3 -2.5L44.4 0.7L41.8 4.7Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M39.2 2.1L42.1 3.2\"/><path fill=\"#e6dccb\" d=\"M42.8 -5.2L45.3 -7.7L48.9 -5.3L46.5 -2.2Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M44.5 -4.1L46.9 -3.2\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-20 14C-18.5 17 -12 25.1 -12 30C-12 34.9 -20.4 34.8 -20 40C-19.6 45.2 -11.9 54.6 -10 58\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-12 30C-10.1 31.1 -3.9 34.9 -2 36\"/>", "i2": "<path fill=\"#c4b596\" d=\"M0.3 -3.2C0.2 -3.5 8.5 -3.8 12.5 -3.8C16.6 -3.8 21.7 -3.5 21.8 -3.2C21.9 -2.9 16.9 -2 12.9 -2C8.9 -2 0.3 -2.9 0.3 -3.2Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M7 -3L17 -3\"/><path fill=\"#e6dccb\" d=\"M0.2 -3.2C0.6 -3.6 9 -2 12.6 -1C16.2 -0.1 19.9 1.5 19.5 1.9C19.2 2.3 14.1 2.2 10.5 1.2C6.9 0.3 -0.2 -2.7 0.2 -3.2Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M6.2 -1.4L15.1 0.6\"/><path fill=\"#c4b596\" d=\"M0.1 -3.3C0.8 -3.5 6.9 0.3 9.2 1.8C11.5 3.4 13 4.8 12.4 5C11.7 5.3 8.1 4.6 5.8 3C3.5 1.5 -0.5 -3 0.1 -3.3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M4 -0.2L9.7 3.4\"/><path fill=\"#e6dccb\" d=\"M0.3 -2.8C1.1 -2.9 3.4 1.5 3.9 3.4C4.3 5.2 3.6 6.9 2.8 7C1.9 7.1 -0.2 5.7 -0.7 3.9C-1.1 2 -0.6 -2.7 0.3 -2.8Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M0.8 0.4L2 4.7\"/><path fill=\"#c4b596\" d=\"M-0.1 -2.8C0.6 -2.6 -0.9 1.8 -2.3 3.6C-3.8 5.3 -7.3 6.7 -8 6.5C-8.8 6.4 -7.9 4.3 -6.4 2.5C-4.9 0.8 -0.9 -3 -0.1 -2.8Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-2.5 0.2L-6 4.3\"/><path fill=\"#e6dccb\" d=\"M-0.3 -3C0.2 -2.7 -5.5 1.1 -8.5 2.4C-11.5 3.6 -16 4 -16.5 3.6C-16.9 3.3 -14.1 1.9 -11 0.6C-8 -0.6 -0.7 -3.3 -0.3 -3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-5.2 -0.7L-12.7 2.2\"/><path fill=\"#c4b596\" d=\"M0.2 -3.1C0.4 -2.7 -8 -0.8 -12 -0.4C-16.1 0.1 -21.3 -0.2 -21.5 -0.5C-21.6 -0.9 -17 -2 -12.9 -2.5C-8.9 -3 0.1 -3.5 0.2 -3.1Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-6.8 -2.2L-16.5 -1.1\"/><path fill=\"#e6dccb\" d=\"M0.1 -3C-0.1 -2.6 -9.2 -2.8 -13.2 -3.2C-17.2 -3.7 -21.7 -5 -21.4 -5.4C-21.2 -5.8 -16 -5.8 -12 -5.3C-8 -4.9 0.3 -3.4 0.1 -3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-6.8 -3.8L-16.5 -4.9\"/><path fill=\"#c4b596\" d=\"M0.3 -3C-0.3 -2.7 -8 -5.5 -11 -6.8C-14.1 -8.1 -16.8 -9.6 -16.2 -9.8C-15.7 -10.1 -11.3 -9.5 -8.2 -8.2C-5.1 -6.9 0.8 -3.3 0.3 -3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-5.2 -5.3L-12.7 -8.2\"/><path fill=\"#e6dccb\" d=\"M-0.1 -3.1C-0.9 -3 -5.2 -7.3 -6.7 -9C-8.1 -10.7 -8.6 -12.1 -7.8 -12.2C-7 -12.3 -4 -11.3 -2.5 -9.6C-1.1 -7.9 0.7 -3.2 -0.1 -3.1Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-2.5 -6.2L-6 -10.3\"/><path fill=\"#c4b596\" d=\"M0.1 -3.3C-0.7 -3.3 -1.1 -7.6 -0.6 -9.4C-0 -11.2 2.1 -13 2.9 -13C3.7 -12.9 4.3 -11.1 3.8 -9.3C3.3 -7.5 0.9 -3.3 0.1 -3.3Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M0.8 -6.4L2 -10.7\"/><path fill=\"#e6dccb\" d=\"M0 -2.9C-0.6 -3.1 3.6 -7.3 5.9 -8.8C8.2 -10.3 11.9 -11.3 12.5 -11.1C13.1 -10.9 11.4 -9.4 9.1 -7.9C6.8 -6.3 0.6 -2.8 0 -2.9Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M4 -5.8L9.7 -9.4\"/><path fill=\"#c4b596\" d=\"M0.2 -2.8C-0.2 -3.1 6.9 -5.8 10.5 -6.7C14 -7.6 18.8 -7.9 19.2 -7.6C19.6 -7.4 16 -6.1 12.4 -5.2C8.9 -4.3 0.5 -2.5 0.2 -2.8Z\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M6.2 -4.6L15.1 -6.6\"/><path fill=\"#a98a55\" d=\"M4.8 -3.3C4.8 -2.5 4.4 -2 3.5 -1.4C2.5 -0.8 1.1 -0.1 -0.3 -0.1C-1.6 -0.1 -2.7 -0.9 -3.6 -1.5C-4.5 -2.1 -5.2 -2.8 -5.2 -3.5C-5.1 -4.3 -4.3 -5.1 -3.3 -5.7C-2.4 -6.3 -1.4 -6.6 -0.1 -6.6C1.1 -6.6 2.6 -6.3 3.5 -5.7C4.4 -5.1 4.8 -4.1 4.8 -3.3Z\"/><path fill=\"#c4b596\" d=\"M-39.1 2.1C-39.1 1.3 -35 -0.2 -32.7 -0.2C-30.5 -0.2 -27.3 1.1 -27.3 1.9C-27.3 2.7 -30.6 4.1 -32.8 4.1C-35 4.2 -39.1 2.9 -39.1 2.1Z\"/><path fill=\"#c4b596\" d=\"M25.8 3C25.8 2.2 29.6 0.8 31.9 0.8C34.2 0.7 38.1 2.1 38.1 3C38.1 3.8 34.1 5.2 31.8 5.2C29.6 5.2 25.8 3.8 25.8 3Z\"/>", "i3": "<path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M18 4C15 0.3 6.5 -7 2 -16C-2.5 -25 -4.5 -38.8 -6 -44\"/><path fill=\"#2b2422\" d=\"M13.2 -5.8C13.9 -5.3 17.9 -9 18.9 -10.2C19.9 -11.5 17.8 -11.5 18.6 -12.7C19.5 -13.9 22.7 -15.3 23.4 -16.6C24 -17.9 23.1 -19 22.2 -19.5C21.4 -20.1 19.6 -20.5 18.6 -19.4C17.7 -18.4 17.9 -15.1 17.2 -13.9C16.5 -12.7 15.8 -14.4 15.1 -12.8C14.3 -11.3 12.5 -6.3 13.2 -5.8Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M15.2 -8.8L20.1 -16.3\"/><path fill=\"#5f6b57\" d=\"M9.7 -12.7C10.1 -13.6 5.3 -17.1 3.7 -17.9C2.1 -18.7 2.5 -16.4 1.1 -17C-0.4 -17.5 -2.5 -20.6 -4.1 -21C-5.6 -21.3 -6.7 -20.1 -7.1 -18.9C-7.5 -17.8 -7.6 -15.6 -6.3 -14.9C-4.9 -14.2 -1.1 -15.5 0.3 -15.1C1.8 -14.8 -0.1 -13.5 1.7 -13C3.4 -12.6 9.3 -11.8 9.7 -12.7Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M5.8 -14.1L-3.2 -17.4\"/><path fill=\"#2b2422\" d=\"M5.8 -20.1C6.5 -19.7 10.8 -23.2 11.7 -24.5C12.7 -25.7 10.3 -25.8 11 -26.8C11.7 -27.9 14.8 -29.1 15.5 -30.2C16.1 -31.3 15.2 -32.2 14.4 -32.8C13.5 -33.3 11.8 -34.1 11 -33.1C10.1 -32.2 10.3 -28.8 9.7 -27.6C9.1 -26.4 8.5 -28.2 7.8 -26.8C7 -25.4 5.1 -20.5 5.8 -20.1Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M7.9 -22.9L12.4 -30\"/><path fill=\"#5f6b57\" d=\"M2.3 -27.4C2.6 -28.2 -1.2 -30.6 -2.5 -31.2C-3.7 -31.8 -3.3 -30.2 -4.5 -30.7C-5.6 -31.2 -7.5 -33.5 -8.7 -33.7C-9.9 -33.8 -10.7 -32.6 -11 -31.7C-11.4 -30.8 -11.7 -29.2 -10.7 -28.7C-9.6 -28.3 -6.6 -29.4 -5.4 -29.1C-4.3 -28.8 -5.8 -27.3 -4.4 -27C-2.9 -26.7 1.9 -26.7 2.3 -27.4Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-0.7 -28.3L-8 -30.9\"/><path fill=\"#2b2422\" d=\"M-1.1 -34.1C-0.6 -33.8 2.3 -36.3 2.9 -37.2C3.6 -38.1 2 -38 2.6 -38.8C3.1 -39.6 5.5 -40.7 5.9 -41.7C6.4 -42.6 5.7 -43.3 5 -43.7C4.3 -44.2 2.9 -44.7 2.2 -44C1.6 -43.3 1.9 -40.9 1.5 -39.9C1.1 -39 0.7 -40.1 0.2 -39C-0.3 -37.9 -1.6 -34.5 -1.1 -34.1Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M0.2 -36.5L3.4 -41.6\"/><path fill=\"#5f6b57\" d=\"M-5 -41.8C-4.8 -42.4 -7.4 -44.3 -8.3 -44.6C-9.2 -45 -8.8 -43.4 -9.7 -43.7C-10.5 -44 -11.9 -46.1 -12.7 -46.3C-13.5 -46.5 -13.7 -45.6 -13.9 -44.9C-14.1 -44.3 -14.6 -43.1 -13.8 -42.6C-13.1 -42.2 -10.7 -42.8 -9.9 -42.7C-9 -42.5 -10.1 -41.8 -9.2 -41.7C-8.3 -41.5 -5.1 -41.3 -5 -41.8Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1\" stroke-linecap=\"round\" d=\"M-6.9 -42.4L-12 -44.2\"/><path fill=\"#8f4f38\" d=\"M-15.9 -32.8C-16.2 -33.6 -14.6 -37.6 -13.9 -37.8C-13.2 -37.9 -11.8 -34.4 -12.1 -33.5C-12.5 -32.5 -15.5 -32 -15.9 -32.8Z\"/><path fill=\"#8f4f38\" d=\"M4.2 -37C3.8 -37.7 5.4 -41.3 6 -41.4C6.7 -41.5 8.1 -38.1 7.8 -37.3C7.4 -36.5 4.5 -36.2 4.2 -37Z\"/><path fill=\"#8f4f38\" d=\"M17.9 -15C17.5 -15.7 19.4 -19.6 20.2 -19.8C21 -19.9 22.7 -16.5 22.3 -15.7C21.8 -14.8 18.3 -14.2 17.9 -15Z\"/>", "i4": "<path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M12.9 1C12.4 1.2 11.3 1.6 9.9 1.9C8.5 2.1 7.2 2.3 5.4 2.5C3.5 2.6 2 2.7 0 2.7C-2 2.7 -3.5 2.6 -5.4 2.5C-7.2 2.3 -8.5 2.1 -9.9 1.9C-11.3 1.6 -12.4 1.2 -12.9 1\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M22.9 1.8C21.9 2.1 20 2.9 17.5 3.3C15 3.8 12.8 4.1 9.5 4.4C6.2 4.6 3.5 4.7 0 4.7C-3.5 4.7 -6.2 4.6 -9.5 4.4C-12.8 4.1 -15 3.8 -17.5 3.3C-20 2.9 -21.9 2.1 -22.9 1.8\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M33.3 2.6C31.8 3 29.1 4.1 25.5 4.8C21.8 5.5 18.5 5.9 13.8 6.3C9 6.7 5.1 6.8 0 6.8C-5.1 6.8 -9 6.7 -13.8 6.3C-18.5 5.9 -21.8 5.5 -25.5 4.8C-29.1 4.1 -31.8 3 -33.3 2.6\"/><path fill=\"#566873\" d=\"M0.1 -32.8C1.6 -32.8 3.9 -26.4 3.8 -23.5C3.8 -20.6 1.3 -17.2 -0.1 -17.1C-1.6 -17.1 -4.1 -20.5 -4 -23.4C-4 -26.4 -1.4 -32.8 0.1 -32.8Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.2\" stroke-linecap=\"round\" d=\"M-1.4 -24.8L-1.4 -20.9\"/><path fill=\"#566873\" d=\"M-15.8 -49.1C-14.3 -49.1 -12 -43.3 -12 -40.8C-12 -38.3 -14.4 -36 -15.9 -36C-17.4 -36 -20.1 -38.5 -20.1 -40.9C-20.1 -43.4 -17.3 -49.2 -15.8 -49.1Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.2\" stroke-linecap=\"round\" d=\"M-17.4 -42L-17.4 -39\"/><path fill=\"#566873\" d=\"M14.9 -54.9C16.4 -55 19 -49.5 19.1 -47C19.1 -44.6 16.6 -42.1 15.1 -42C13.6 -42 11 -44.5 11 -46.9C10.9 -49.3 13.4 -54.9 14.9 -54.9Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.2\" stroke-linecap=\"round\" d=\"M13.6 -48L13.6 -45\"/>", "i5": "<path fill=\"#1d1918\" d=\"M-38.1 0.3C-36.9 -1.8 -27.8 -5 -21.7 -5.2C-15.7 -5.5 -11.2 -0.8 -5.7 -0.9C-0.2 -1 1.4 -4.8 7.6 -5.6C13.9 -6.4 21.8 -6.2 27.8 -5.2C33.8 -4.1 39.6 -1.9 39.9 0.1C40.3 2 34.5 4.8 29.7 5.1C24.9 5.5 19.8 1.6 14.3 2C8.8 2.4 5.8 7 0.2 7.1C-5.4 7.2 -10.4 3 -15.7 2.7C-21 2.5 -23.9 6.4 -28.1 6C-32.3 5.5 -39.3 2.4 -38.1 0.3Z\"/><path fill=\"#1d1918\" d=\"M-18.3 4.4C-16 1.5 -11.1 1.8 -9.9 4.7C-8.7 7.6 -12.6 14.5 -11.9 19.9C-11.3 25.4 -5.9 27.8 -6.2 33.7C-6.6 39.7 -11.8 50.9 -14 51.7C-16.2 52.5 -16.4 43.9 -17.9 38C-19.5 32.2 -22.2 26.6 -22.3 20.3C-22.4 14 -20.6 7.3 -18.3 4.4Z\"/><path fill=\"#1d1918\" d=\"M11.6 3.7C13.6 1.5 19.1 1.1 20.3 3.8C21.4 6.4 17.2 13.5 17.9 18C18.6 22.6 23.9 23.5 23.9 28C24 32.5 19.9 41.9 18 42C16.1 42 15.2 33.2 13.6 28.3C12.1 23.3 10.2 20.2 9.8 15.6C9.5 11.1 9.7 6 11.6 3.7Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-20 -1C-17.8 -0.6 -10.2 0.6 -8 1\"/>", "i6": "<path fill=\"#2b2422\" d=\"M-19.2 2.5C-19.6 3.5 -24.7 4.5 -28 3.9C-31.3 3.4 -37.3 0.6 -36.9 -0.5C-36.5 -1.5 -29.2 -2.2 -25.9 -1.7C-22.6 -1.1 -18.8 1.4 -19.2 2.5Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.3\" stroke-linecap=\"round\" d=\"M-23.2 1.9L-31.9 0.3\"/><path fill=\"#8f4f38\" d=\"M-2.6 -6.5C-2.1 -5.6 -5.4 -2.5 -8.5 -1.6C-11.5 -0.6 -18.5 -0.5 -19.1 -1.5C-19.6 -2.5 -14.4 -5.8 -11.4 -6.7C-8.3 -7.7 -3.2 -7.5 -2.6 -6.5Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.3\" stroke-linecap=\"round\" d=\"M-6.4 -5.4L-14.7 -2.9\"/><path fill=\"#2b2422\" d=\"M13.6 5C13.2 6 8.1 6.5 4.9 5.8C1.6 5 -4.1 1.7 -3.6 0.8C-3.1 -0.1 4.2 0.1 7.5 0.8C10.7 1.6 14.1 4.1 13.6 5Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.3\" stroke-linecap=\"round\" d=\"M9.7 4.2L1.2 2\"/><path fill=\"#8f4f38\" d=\"M28.8 -3.8C29.1 -2.7 24.8 -0.5 21.4 -0.2C18.1 0.2 11.2 -0.9 11 -2C10.8 -3.1 17 -5.7 20.3 -6C23.7 -6.4 28.6 -4.9 28.8 -3.8Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.3\" stroke-linecap=\"round\" d=\"M24.9 -3.5L16 -2.6\"/><path fill=\"#2b2422\" d=\"M40.2 5.7C39.4 6.6 34.4 6.2 31.7 4.9C29 3.5 24.9 -0.8 25.7 -1.7C26.5 -2.6 33.5 -1.4 36.2 0C38.9 1.4 41.1 4.8 40.2 5.7Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.3\" stroke-linecap=\"round\" d=\"M37.1 4L29.7 0.4\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-4 -5C-5.1 -8.5 -10 -17.5 -10 -24C-10 -30.5 -5.1 -37 -4 -40\"/><path fill=\"#5f6b57\" d=\"M-8.3 -22.3C-10.7 -22.6 -19.7 -27.3 -22 -29.9C-24.2 -32.4 -22.7 -36.4 -20.3 -36.1C-17.9 -35.7 -11.3 -30.4 -9.1 -27.8C-6.8 -25.3 -5.9 -21.9 -8.3 -22.3Z\"/><path fill=\"#5f6b57\" d=\"M-5.7 -34.2C-3.9 -36.7 3.2 -41.8 6 -42.2C8.8 -42.7 11 -39.2 9.2 -36.7C7.3 -34.3 -1.1 -29.4 -3.9 -29C-6.7 -28.5 -7.6 -31.8 -5.7 -34.2Z\"/>", "i7": "<path fill=\"#8f4f38\" d=\"M-26.3 0.1C-26.3 0.9 -26.6 1.5 -27.3 2.1C-28 2.7 -29.2 3.3 -30.2 3.3C-31.2 3.3 -32 2.9 -32.6 2.2C-33.2 1.6 -33.5 0.7 -33.5 -0.1C-33.4 -1 -33 -1.7 -32.4 -2.3C-31.8 -2.8 -31.1 -3 -30.2 -3C-29.2 -3.1 -28.1 -3 -27.4 -2.4C-26.7 -1.9 -26.4 -0.8 -26.3 0.1Z\"/><circle cx=\"-31\" cy=\"-1.2\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#2b2422\" d=\"M-16.3 -3.9C-16.2 -3 -16.7 -2.2 -17.4 -1.7C-18 -1.1 -18.9 -1 -19.8 -1C-20.7 -1 -21.6 -1.1 -22.4 -1.7C-23.1 -2.2 -23.7 -3.1 -23.7 -4C-23.7 -4.8 -23.3 -5.6 -22.6 -6.2C-21.9 -6.8 -20.9 -7.2 -19.9 -7.2C-19 -7.2 -18.3 -6.9 -17.6 -6.3C-16.9 -5.7 -16.3 -4.8 -16.3 -3.9Z\"/><circle cx=\"-21\" cy=\"-5.2\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#2b2422\" d=\"M-8.5 3.1C-8.5 4 -8.6 4.8 -9.3 5.4C-9.9 5.9 -11 6.1 -12 6.1C-13 6 -13.8 5.8 -14.5 5.2C-15.1 4.6 -15.4 3.7 -15.4 2.9C-15.4 2 -15 1.1 -14.4 0.5C-13.7 -0 -12.8 -0.3 -11.9 -0.3C-11 -0.2 -10.1 0.1 -9.4 0.7C-8.8 1.3 -8.5 2.2 -8.5 3.1Z\"/><circle cx=\"-13\" cy=\"1.8\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#8f4f38\" d=\"M1.5 -3C1.6 -2.2 1.3 -1.4 0.7 -0.8C0 -0.2 -1.1 0.3 -2.1 0.3C-3.1 0.3 -4 -0.2 -4.7 -0.8C-5.3 -1.4 -5.6 -2.2 -5.6 -3C-5.6 -3.8 -5.3 -4.5 -4.7 -5.2C-4 -5.8 -3 -6.3 -2 -6.4C-1 -6.4 -0.2 -6.1 0.5 -5.4C1.1 -4.8 1.5 -3.9 1.5 -3Z\"/><circle cx=\"-3\" cy=\"-4.2\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#2b2422\" d=\"M11.5 3.8C11.5 4.7 11.1 5.7 10.4 6.3C9.8 6.9 9 7.1 8.1 7.1C7.1 7.1 6.1 6.8 5.4 6.3C4.8 5.7 4.5 5 4.4 4.2C4.4 3.3 4.7 2.4 5.3 1.8C6 1.2 7 1 8 1C9 0.9 10 1 10.6 1.5C11.3 2.1 11.6 3 11.5 3.8Z\"/><circle cx=\"7\" cy=\"2.8\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#2b2422\" d=\"M19.4 -2.9C19.4 -2.1 19.1 -1.3 18.5 -0.7C17.8 -0.1 16.8 0.2 15.8 0.2C14.9 0.2 14.1 -0.2 13.4 -0.8C12.7 -1.3 12.2 -2 12.2 -2.8C12.2 -3.7 12.9 -4.5 13.6 -5.2C14.3 -5.8 15.1 -6.3 16 -6.3C17 -6.3 17.8 -5.8 18.4 -5.1C19.1 -4.5 19.4 -3.7 19.4 -2.9Z\"/><circle cx=\"15\" cy=\"-4.2\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#8f4f38\" d=\"M29.5 2C29.6 2.8 29.3 3.6 28.7 4.2C28.1 4.8 27.1 5.1 26.2 5.1C25.2 5.1 24.3 4.8 23.6 4.2C22.9 3.6 22.3 2.8 22.3 2C22.3 1.1 22.9 0.1 23.6 -0.4C24.3 -1 25.1 -1.1 26 -1.1C26.9 -1 27.7 -0.8 28.4 -0.3C29 0.3 29.5 1.1 29.5 2Z\"/><circle cx=\"25\" cy=\"0.8\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"#8f4f38\" d=\"M37.5 -1C37.5 -0.1 37.4 0.7 36.7 1.2C36 1.8 34.9 2.1 33.9 2.1C33 2.1 32.2 1.7 31.6 1.1C30.9 0.6 30.5 -0 30.5 -0.8C30.5 -1.6 30.9 -2.5 31.5 -3.1C32.2 -3.7 32.9 -4.1 33.8 -4.2C34.8 -4.2 35.9 -4 36.6 -3.4C37.3 -2.8 37.5 -1.9 37.5 -1Z\"/><circle cx=\"33\" cy=\"-2.2\" r=\".9\" fill=\"#e6dccb\"/><path fill=\"none\" stroke=\"#2b2422\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M30 -4C31.5 -7.4 36.9 -15.3 38 -22C39.1 -28.7 36.4 -36.6 36 -40\"/><path fill=\"#5f6b57\" d=\"M36.8 -24C37.2 -26.1 43.6 -31.6 46.1 -32.3C48.6 -33 50.7 -29.9 50.3 -27.7C49.9 -25.6 46.6 -21.7 44 -21C41.5 -20.3 36.4 -21.9 36.8 -24Z\"/><path fill=\"#5f6b57\" d=\"M37.2 -33.9C36.4 -36 30 -41.2 27.8 -41.7C25.7 -42.3 25 -39 25.8 -37C26.6 -34.9 29.9 -31.4 32 -30.8C34.2 -30.3 38 -31.9 37.2 -33.9Z\"/>", "i8": "<path fill=\"#a98a55\" d=\"M-4.2 1.8C-6.4 -2.4 -6.1 -11.3 -5.9 -20.2C-5.8 -29.1 -2.8 -38.2 -3.2 -46C-3.6 -53.9 -9.8 -59.2 -8 -62.2C-6.3 -65.1 3.9 -65.2 5.9 -61.8C8 -58.4 3 -52 2.8 -44.2C2.6 -36.4 4.2 -28.8 4.7 -20.2C5.3 -11.5 7.4 -1.8 5.8 2.3C4.1 6.4 -2 6 -4.2 1.8Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-1.6 -50C-1.5 -43.3 -1.1 -20.7 -1 -14\"/><path fill=\"#a98a55\" d=\"M22 1.2C22 2 21.5 2.3 20 3C18.4 3.7 16.4 4.6 13.5 5.1C10.6 5.5 8 5.3 4.6 5.5C1.2 5.7 -1.2 6.1 -4.7 6C-8.1 5.9 -11.1 5.5 -13.9 4.9C-16.7 4.4 -17.9 3.7 -19.5 3C-21.1 2.2 -22.2 1.7 -22.3 0.9C-22.4 0.1 -21.6 -0.6 -20.1 -1.3C-18.6 -2 -17 -2.2 -14.1 -2.7C-11.2 -3.2 -8.2 -3.7 -4.7 -4C-1.1 -4.2 1.3 -4.3 4.8 -4.1C8.3 -3.8 11.3 -3.1 14.1 -2.6C16.9 -2.1 18.5 -2.1 20 -1.4C21.4 -0.7 22 0.3 22 1.2Z\"/><path fill=\"#8f4f38\" d=\"M13.8 1.2C13.8 1.7 13.3 2.1 12.1 2.4C10.9 2.8 9.6 2.7 7.5 3C5.4 3.2 3.3 3.8 0.8 3.8C-1.6 3.9 -3.6 3.7 -5.6 3.4C-7.6 3.1 -8.9 2.6 -10.1 2.2C-11.3 1.8 -12 1.7 -12 1.2C-12 0.7 -11.3 0.2 -10.1 -0.3C-8.9 -0.8 -7.5 -1.1 -5.5 -1.3C-3.4 -1.5 -1.4 -1.5 1 -1.5C3.3 -1.5 5.3 -1.2 7.3 -1C9.4 -0.8 10.9 -0.9 12.1 -0.5C13.3 -0.1 13.8 0.6 13.8 1.2Z\"/><path fill=\"none\" stroke=\"#e6dccb\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-14 0C-12.5 -0.4 -7.5 -1.6 -6 -2\"/>", "i9": "<path fill=\"none\" stroke=\"#793a38\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-16 1C-13 0.1 -5.6 -4.2 0 -4C5.6 -3.8 13.6 0.1 14 2C14.4 3.9 6.5 5.8 2 6C-2.5 6.2 -10.7 4.3 -10 3C-9.3 1.7 -0.7 -0.4 6 -1C12.7 -1.6 19.7 0.7 26 0C32.3 -0.7 35.7 -4.6 40 -5C44.3 -5.4 46.9 -5.9 49 -2C51.1 1.9 51.4 9.7 51 16C50.6 22.3 46.8 25.7 47 32C47.2 38.3 52.2 44 52 50C51.8 56 47.1 61.4 46 64\"/><path fill=\"#5a2a2a\" d=\"M44 61.9C45 60.2 48.2 60.2 49 62.1C49.7 64 48.6 69.5 48 72.1C47.4 74.7 46.6 76.2 45.7 76C44.9 75.8 43.8 73.6 43.5 71C43.1 68.3 43 63.5 44 61.9Z\"/><path fill=\"none\" stroke=\"#793a38\" stroke-width=\"2.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" d=\"M-30 -2C-28.5 -1.1 -24.6 2.4 -22 3C-19.4 3.6 -17.1 1.4 -16 1\"/><path fill=\"#5a2a2a\" d=\"M44.1 81C43.4 81.8 44.4 84.2 44.4 85.5C44.3 86.7 43.4 87 43.7 87.6C44 88.3 45.1 89.1 46 89.1C46.8 89.1 48 88.2 48.3 87.5C48.6 86.9 47.7 86.8 47.6 85.6C47.6 84.4 48.6 81.9 47.9 81.1C47.3 80.2 44.8 80.1 44.1 81Z\"/>"};
var SUP=[[100,84,1],[100,82.6,.92],[100,86.4,1.36],[100,82,.9]];
function vaso(m){
  var b=m[0],i=m[1],r=m[2]<0?0:m[2],s=SUP[r],c=b<0?0:BA[b][3],t=i<0?0:FR[i][3],g=function(k){return'<g transform="translate('+s[0]+' '+s[1]+') scale('+s[2]+')">'+(PIEZA[k]||(k[0]==='b'?PIEZA.b2:'<image href="'+IMG+'estante-'+k+'.svg" x="-62" y="-60" width="66" height="66" transform="rotate(-9)"/>'))+'</g>'};
  var col=c?c.map(function(x){return t?'color-mix(in srgb,'+t[0]+' '+t[1]+'%,'+x+')':x}):['transparent','transparent','transparent'];
  return'<svg viewBox="0 -18 200 212" aria-hidden="true" style="--li:'+col[0]+';--ls:'+col[1]+';--lt:'+col[2]+'">'+PIEZA['r'+r]+(b<0?'':g('b'+b))+(m[2]===3?PIEZA.t3:'')+(i<0?'':g('i'+i))+'</svg>';
}
function apodo(m){return BA[m[0]][0]+' '+FR[m[1]][0]}
/* mientras dura el efecto de la barra, los nombres también se esconden aquí */
function tapado(i){return caja&&caja.classList.contains('con')&&caja.classList.contains('e'+(i+2))}
function receta(m){return[0,1,2].map(function(i){return tapado(i)?['Botella','Frasco','Forma de servir'][i]+' sin nombre':nom[i][m[i]]}).join(' + ')}

/* ---------- leer los mensajes ---------- */
function cifra(s){return encodeURIComponent(s).replace(/[^A-Za-z0-9%]/g,function(c){return'%'+c.charCodeAt(0).toString(16)}).replace(/%/g,'_')}
function descifra(s){try{return decodeURIComponent(s.replace(/_/g,'%'))}catch(x){return s}}
function anota(id,n,e,g,m){if(!gente[id]||gente[id].e.p<=e.p)gente[id]={n:n,e:e,g:+g||0,m:+m||0}}
function lee(a,pg){
  var n=$('.ep-nom a[href^="/u"]',a),j=$('.jmk-j',a),r={id:n?n.getAttribute('href').replace(/\D/g,''):'',n:n?n.textContent.trim():'',j:j},m=(a.id.match(/\d+/)||[0])[0],d;
  if(!j)return r;
  (j.getAttribute('class')||'').split(/\s+/).forEach(function(x){
    if(x.indexOf('jmk-e-')===0)r.e=abre(x.slice(6));
    if(x.indexOf('jmk-u-')===0){var v=x.slice(6).split('-'),e=abre(v.slice(4).join('-'));if(e)anota(v[0],descifra(v[1]),e,v[2],v[3])}
  });
  d=$('dd',j);r.cara=d?parseInt(d.textContent,10)||0:0;
  if(r.e){r.f=sigue(r.e,r.cara);anota(r.id,r.n,r.f,pg,m)}
  return r;
}
function revisa(doc,pg){
  var l=$$('article.ep',doc).filter(function(a){return!$('.jmk',a)}).map(function(a){return lee(a,pg)}),i;
  for(i=l.length-1;i>-1;i--)if(l[i].id&&(!l[i].j||l[i].e)){ult=l[i];break}
  return l;
}

/* ---------- la comanda de cada mensaje ---------- */
function luces(n){return'<span class="jmk-lu" title="'+ESTADO[n]+'">'+[1,2,3].map(function(i){return'<i'+(i<=n?' class="on"':'')+'></i>'}).join('')+'</span>'}
function formula(m){return[0,1,2].map(function(i){return nom[i][m[i]]}).join(' + ')}
function cuento(r){
  var e=r.e,f=r.f,c,j,m,t={},it,baja=f.n<e.n;
  if(e.k==='i')return{c:'',h:'Empiezas tu turno',i:foto('sala','delantal'),b:'00',s:'Turno',t:'<p>'+(e.o&SEGUNDO?'Despiertas detrás de la barra con el delantal puesto. Esta es tu última oportunidad.':'Te pones el delantal y la puerta se cierra. Ya llegó tu primer cliente.')+'</p>',p:e.o&SEGUNDO?'Sigues donde ibas: '+(e.s===1?'1 trago servido':e.s+' tragos servidos')+' y '+miles(sueldo(f))+'.':'Tu sueldo de esta noche es de '+miles(SUELDO)+'.'};
  c=cliente(e.v);t={i:foto('gente',c.i),b:c.i,s:c.n};
  if(e.k==='b'){it=ECHA[(r.cara-1)>>3];
    t.c='bebe';t.h=it[0];t.d=foto('echado',dos((r.cara-1)>>3));t.s=c.n+' te hizo beber';t.t='<p class="jmk-q">Esto tenía tu vaso</p><p>'+it[1]+'</p>';
    t.p=it[2]>0?(f.n>e.n?'Te emborrachas más: ahora tienes '+ESTADO[f.n].toLowerCase()+'.':'Sigues a punto de caer.'):it[2]<0?(baja?'Se te pasa un poco: ahora estás '+(f.n?'con '+ESTADO[f.n].toLowerCase():'sin mareo')+'.':'No tenías mareo, así que no cambia nada.'):EFECTO[it[3]];
    return t}
  j=juzga(e);m=mezcla(e.g);t.v=m;
  t.c=['mal','tur','bien'][j.t];t.h=['El cliente se ofendió','Trago a medias','Trago perfecto'][j.t];
  t.t='<p class="jmk-q">'+formula(m)+'</p><p>';
  if(c.f){
    t.t+=j.t===2?'Se lo toma todo, se saca la llave del cuello y te la da. Ya es de día y la puerta está abierta.':j.t?'Te equivocaste en '+FALLA[j.m]+'. Se toma la mitad y te abre la puerta de mala gana.':f.o&RODILLAS?'Te equivocaste y te hace tomarte el trago entero. Sales gateando, pero sales.':'Te equivocaste y te hace tomarte el trago entero. Te desmayas y, cuando despiertas, la puerta está cerrada por fuera.';
    t.p=(j.t===2?'Propina: '+miles(propina(f))+'. ':'Pierdes '+miles(j.t?MEDIAS:MAL)+'. ')+(f.o&ATRAPADO?'Te quedas dentro del bar.':'Terminaste tu turno y cobras '+miles(sueldo(f))+'.');
  }else if(j.t===2){
    it=Math.floor((r.cara-1)/3)%3;if(it===1&&!e.n)it=0;
    t.t+='<b>'+QUE[j.q].replace('@',/^La /.test(c.n)?'a':'o')+'.</b> Se lo toma todo y te cuenta su historia. '+c.d[6];
    t.p='Propina: '+miles(propina(f))+' y '+REGALO[f.q===5?0:f.o&MONEDA&&it===2?2:1]+(f.r%2===0&&baja?' También se te pasa por hacer dos tragos perfectos seguidos.':'');
  }else if(j.t){
    t.t+='Te equivocaste en '+FALLA[j.m]+'. '+(f.q?EXIGE[f.q]:'Le das tu moneda de la suerte y se va tranquilo.');
    t.p='Pierdes '+miles(MEDIAS)+'. '+(f.q?EFECTO[f.q]:'');
  }else{
    t.t+=OFENSA[j.c]+' Te obliga a tomarte el trago que le hiciste mal.';
    t.p=f.o&ATRAPADO?'Pierdes '+miles(MAL)+', te caes detrás de la barra y el bar cierra contigo adentro.':'Pierdes '+miles(MAL)+' y te emborrachas: ahora '+(f.n>2?'estás a punto de caer':'tienes '+ESTADO[f.n].toLowerCase())+'. Este trago no cuenta.';
  }
  t.t+='</p>';if(f.j)t.p+=' Antes de irse te prepara un vaso.';
  return t;
}
function dibuja(r){
  var t,f=r.f;
  if(!r.cara&&!r.j.textContent.trim())return;
  if(!r.cara){r.j.classList.add('ya');return}
  t=cuento(r);
  r.j.innerHTML='<div class="jmk-v jh '+t.c+'"><div class="jmk-vf" style="background-image:url('+foto('fondo',t.b)+')"><img src="'+t.i+'" alt="" width="104" height="130"></div><div class="jmk-vt"><p class="jmk-l">'+t.s+'</p><h4>'+t.h+'</h4>'+t.t+(t.p?'<p class="jmk-ef">'+t.p+'</p>':'')+'</div><div class="jmk-vv">'+(t.v?vaso(t.v):t.d?'<img src="'+t.d+'" alt="" width="96" height="96">':'')+'<b>'+(f.o&CERRO?'Turno terminado':f.o&ATRAPADO?'Dentro del bar':'Trago '+f.s+' de '+TRAGOS)+'</b><span>'+miles(sueldo(f))+'</span><span>'+ESTADO[f.n]+'</span>'+luces(f.n)+'</div></div>';
  r.j.classList.add('ya');
}

/* ---------- premios ---------- */
function tipo(e,t){return Math.floor(e.e/Math.pow(32,t))%32}
function premia(e){
  var s=e.o&CERRO,g={llave:s,gota:s&&e.x===TRAGOS&&!e.z&&e.o&PROHIBIDO,sorbos:s&&e.z>2,taburete:e.o&PROHIBIDO,duelo:s&&e.o&RITO,planta:e.o&(ATRAPADO|SEGUNDO),
  posavasos:s&&tipo(e,3),botellita:s&&e.i>1,cuchara:s&&e.y>1,moneda:s&&tipo(e,1)>1,hilo:s&&e.o&ULTIMA};
  return $$('.jmk-pr li',caja).filter(function(li){return!!g[li.dataset.r]});
}

/* ---------- tu turno ---------- */
function mio(){var g=gente[yo.user_id];return g?abre(guarda(g.e)):nuevo()}
function traba(e){
  if(!+yo.session_logged_in)return'Conéctate para poder jugar.';
  if(e.o&CERRO)return'Ya terminaste tu turno. Pide tu sueldo y tus premios más abajo.';
  if(e.o&ATRAPADO&&e.o&SEGUNDO)return'Te quedaste dentro del bar otra vez. El evento termina aquí para ti.';
  if(ult&&ult.id===String(yo.user_id))return'El último mensaje es tuyo. Espera a que publique otra persona.';
  if(e.d===hoy()&&e.m>=TOPE)return'Ya publicaste '+TOPE+' veces hoy. Puedes volver mañana.';
  return'';
}
function etapa(e){return e.p&&!(e.o&ATRAPADO&&!(e.o&SEGUNDO))?e.o&(CERRO|ATRAPADO)?'':e.j?'b':e.v<0?'':e.v>39?'u':'t':'i'}
function pinta(){
  var e=mio(),k=etapa(e),no=traba(e),t=$('.jmk-tu',caja),h=$('h3',t),q=$('.jmk-pe',t),d,im,tx,a,b0='00',b=$('.jmk-ac button',caja);
  function pista(a,b,t){return'<li><b>'+a+'<small>'+b+'</small></b><div>'+t+'</div></li>'}
  if(k==='i'){
    im=foto('sala','delantal');
    if(e.p){h.textContent='Te quedaste dentro del bar';tx='<p>Despiertas detrás de la barra y el bar vuelve a abrir. Tienes una segunda oportunidad, y es la última. Sigues donde ibas, con tus tragos y tus wones, y ya no tienes mareo.</p><p><b>Qué escribir:</b> cómo despiertas y cómo te pones a trabajar otra vez.</p>'}
    else{h.textContent='Tu turno empieza';tx='<p>Hoy tu personaje trabaja en el bar. Le pagan '+miles(SUELDO)+' por la noche y no le explicaron nada más.</p><p><b>Qué escribir:</b> cómo llegó al bar y cómo se pone detrás de la barra. Tú eliges el motivo: necesita dinero, le hace un favor a un amigo o se equivocó de puerta.</p><p>Todavía no eliges nada de la estantería. Cuando publiques, llega tu primer cliente con sus tres pistas.</p>'}
  }else if(k==='b'){
    d=cliente(e.v);im=foto('gente',d.i);b0=d.i;h.textContent=d.n;tx='<p class="jmk-di">'+OBLIGA[d.d[0]][azar(e,21,2)]+'</p><p><b>Qué escribir:</b> cómo te lo tomas. No eliges nada de la estantería. Cuando publicas, el dado dice qué tenía el vaso y qué te pasa.</p>';
  }else if(k){
    d=detalles(e);im=foto('gente',d.c.i);b0=d.c.i;h.textContent=d.c.n;
    tx='<p>'+d.c.l+'</p><p class="jmk-ad">Adivina qué trago necesita. Lee sus pistas y busca en la estantería la respuesta de cada una.</p><ul>'+(d.c.f?pista('Qué te pide','Elige la botella y el frasco','«'+limpia(d.pide)+'»'):pista('Cómo se siente','Elige la botella','«'+limpia(d.siente)+'»')+pista('Qué te pide','Elige el frasco','«'+limpia(d.pide)+'»'))+pista('Qué ves en '+(/^La /.test(d.c.n)?'ella':'él'),'Elige cómo servir',d.ve.map(function(x){return'<p>'+limpia(x)+'</p>'}).join(''))+'</ul>';
    a=[];
    if(d.c.f)a.push('Busca en tus mensajes qué usaste en cada trago. Cuentan los perfectos y los que salieron a medias.');
    if(d.falsos)a.push((d.falsos>2?'Tres de las cosas que ves son mentira':d.falsos>1?'Dos de las cosas que ves son mentira':'Una de las cosas que ves es mentira')+', por el mareo. La mentira siempre habla de una sombra o de un reflejo.');
    if(AVISO[e.q])a.push(AVISO[e.q]);
    if(e.q===5)a.push('El papel de la propina dice: «'+QUE[d.c.d[0]].replace('@',/^La /.test(d.c.n)?'a':'o')+'».');
    if(a.length)tx+='<p class="jmk-oj">'+a.join(' ')+'</p>';
  }else if(e.o&CERRO){im=foto('premio','llave-del-ogyeong');h.textContent='Terminaste tu turno';tx='<p>Sales del bar con la llave en la mano. Ya es de día.</p><p>Ganaste <b>'+miles(sueldo(e))+'</b>, con propinas incluidas.</p>'}
  else if(e.o&ATRAPADO){im=foto('premio','personal-de-planta');h.textContent='Te quedaste dentro del bar';tx='<p>La puerta ya no se abre para ti y el evento termina aquí.</p><p>Ganaste <b>'+miles(sueldo(e))+'</b>, con propinas incluidas.</p>'}
  else{im=foto('sala','delantal');h.textContent='El dado no salió';tx='<p>Tu último mensaje se publicó sin dado. Avísale a la administración para que lo arregle.</p>'}
  q.innerHTML=tx;$('.jmk-fi img',t).src=im;$('.jmk-fi img',t).style.backgroundImage='url('+foto('fondo',b0)+')';t.classList.toggle('obj',/sala|premio/.test(im));
  $('.jmk-da',t).innerHTML=e.p&&k&&k!=='i'?'<span>'+(k==='u'?'Último cliente':'Trago <b>'+Math.min(TRAGOS,e.s+(k==='t'?1:0))+'</b> de '+TRAGOS)+'</span><span>'+miles(sueldo(e))+'</span><span>'+ESTADO[e.n]+luces(e.n)+'</span>'+(e.o&MONEDA?'<span>Moneda de la suerte</span>':''):'';
  $('.jmk-ob',t).textContent=(k==='t'||k==='u')&&e.n?$$('.jmk-co li p',caja)[e.n].textContent:'';
  caja.className=caja.className.replace(/ ?\b(va[0-3]|e[0-6]|con)\b/g,'')+(e.p?' va'+e.n:'')+(k==='t'||k==='u'?' con e'+e.q:'');
  orden(e,k);
  $('.jmk-ho2',caja).textContent=e.p?(e.o&CERRO?'5:10 AM':HORA[Math.min(5,Math.floor(e.s/TRAGOS*6))]):'12:10 AM';
  $('.jmk-es b',caja).textContent=e.o&CERRO?'Cerrado':'Abierto';
  $('.jmk-ho3',caja).textContent=!e.p?'Abre solo de madrugada':e.o&CERRO?'Terminaste tu turno':e.s>=TRAGOS?'Último cliente':'Te faltan '+(TRAGOS-e.s)+(e.s===TRAGOS-1?' trago':' tragos');
  b.dataset.k=k;b.textContent={i:'Empezar el turno',t:'Servir el trago',u:'Servir el último trago',b:'Beber'}[k]||'';
  $('.jmk-pu',caja).hidden=!k;b.disabled=!!no;$('.jmk-pu textarea',caja).disabled=!+yo.session_logged_in;
  avisa(no);mezclador();
  var g=premia(e);$$('.jmk-pr li',caja).forEach(function(li){li.classList.toggle('on',g.indexOf(li)>-1)});
  $('.jmk-pide',caja).disabled=!(e.o&CERRO)&&!(e.o&ATRAPADO&&e.o&SEGUNDO);bitacora();
}
/* las botellas cambian de lugar */
function orden(e,k){var l=$$('.jmk-re[data-i="0"] button',caja),m=(k==='t'||k==='u')&&e.q===2;l.forEach(function(b,i){b.style.order=m?(i*3+1+azar(e,31,10))%10:''})}
function avisa(s){var n=cuenta($('.jmk-pu textarea',caja).value);$('.jmk-pu .jmk-av',caja).textContent=s||n+' de '+MIN+' palabras'}

/* ---------- mezclador ---------- */
function mezclador(){
  var m=$('.jmk-me',caja),lista=sel.every(function(x){return x>-1}),a=[],o=[];
  $$('.jmk-re',caja).forEach(function(r){var i=+r.dataset.i;$$('button',r).forEach(function(b,j){var s=sel[i]===j;b.classList.toggle('on',s);b.setAttribute('aria-pressed',s)})});
  $('.jmk-va',m).innerHTML=vaso(sel);
  $('h4',m).textContent=sel[0]>-1&&tapado(0)||sel[1]>-1&&tapado(1)?'Trago sin nombre':sel[0]>-1&&sel[1]>-1?apodo(sel):sel[0]>-1?BA[sel[0]][0]:'Tu vaso';
  if(sel[0]>-1){a.push(BA[sel[0]][1]);o.push(BA[sel[0]][2])}if(sel[1]>-1){a.push(FR[sel[1]][1]);o.push(FR[sel[1]][2])}
  $('.jmk-pf',m).innerHTML=['Botella','Frasco','Se sirve'].map(function(x,i){var j=sel[i];return'<dt>'+x+'</dt><dd>'+(j<0?'Falta elegir':tapado(i)?'Sin nombre':'<b>'+nom[i][j]+':</b> '+para[i][j].replace(/^./,function(c){return c.toLowerCase()}))+'</dd>'}).join('')+(a.length?'<dt>Para tu rol</dt><dd>Se ve '+a.join(', ').replace(/^./,function(c){return c.toLowerCase()})+'. Huele a '+o.join(', ')+'.</dd>':'');
  if(etapa(mio())==='b'){ /* el vaso que te preparó el cliente */
    $('.jmk-va',m).innerHTML=vaso([3,-1,0]);$('h4',m).textContent='El vaso de tu cliente';$('.jmk-pf',m).innerHTML='<dt>Dentro</dt><dd>Lo sabes cuando publicas.</dd>';lista=false;
  }
  $('.jmk-cr',m).disabled=!lista;
  codigos(mio());
}

/* ---------- libro de turnos ---------- */
function situa(e){return e.o&CERRO?'Terminó su turno':e.o&ATRAPADO?'Dentro del bar':'En turno'}
function fila(id){
  var g=gente[id],e=g.e,p=+yo.user_level>0?premia(e).map(function(li){return $('b',li).textContent}):[];
  return'<li class="'+(e.o&CERRO?'sa':e.o&ATRAPADO?'at':'')+'"><b>'+esc(g.n)+'</b><span>Trago '+e.s+' de '+TRAGOS+'</span><span>'+miles(sueldo(e))+'</span><span>'+ESTADO[e.n]+luces(e.n)+'</span><em>'+situa(e)+'</em>'+(g.m?'<a href="/t'+tema+(g.g?'p'+g.g:'')+'-#'+g.m+'">Último trago</a>':'<a></a>')+(p.length?'<small>Ganó: '+esc(p.join(', '))+'</small>':'')+'</li>';
}
function bitacora(){
  var u=$('.jmk-au',caja),ids=Object.keys(gente),todos=u.classList.contains('todos'),mano=$$('.jmk-li:not(.jmk-au) li b',caja).map(function(b){return b.textContent.trim().toUpperCase()});
  ids=ids.filter(function(x){return mano.indexOf(gente[x].n.toUpperCase())<0}).sort(function(a,b){return gente[b].e.s-gente[a].e.s});
  if(!todos)ids=ids.filter(function(x){return x===String(yo.user_id)});
  u.innerHTML=ids.length?ids.map(fila).join(''):'<li class="va">'+(todos?'Todavía no empieza ningún turno.':'Todavía no empiezas tu turno.')+'</li>';
  $('.jmk-todos',caja).textContent=todos?'Ver solo el mío':'Ver a todos ('+Object.keys(gente).length+')';
}

/* ---------- publicar ---------- */
/* la segunda oportunidad: sigue donde iba, sin mareo */
function regresa(e){e.k='i';e.o=e.o&~ATRAPADO|SEGUNDO;e.n=e.r=e.q=e.j=0;e.v=-1;return e}
function ficha(e,k){
  var d=hoy(),t,c,h;
  if(k==='i'){if(e.o&ATRAPADO)regresa(e);else{t=e.d;h=e.m;e=nuevo();e.d=t;e.m=h}}
  e.m=e.d===d?e.m+1:1;e.d=d;e.p=ahora();e.k=k;e.g=k==='t'||k==='u'?sel[0]*144+sel[1]*4+sel[2]:0;
  c=e.v<0?0:cliente(e.v);
  t=k==='i'?'<b>Turno:</b> empieza':k==='b'?'<b>Cliente:</b> '+c.n+' <b>Bebes:</b> lo que te preparó':'<b>Cliente:</b> '+c.n+' <b>Trago:</b> '+receta(sel);
  return'<div class="jmk-j jmk-e-'+guarda(e)+Object.keys(gente).filter(function(x){return x!==String(yo.user_id)}).map(function(x){return' jmk-u-'+x+'-'+cifra(gente[x].n)+'-'+gente[x].g+'-'+gente[x].m+'-'+guarda(gente[x].e)}).join('')+'">'+t+' <b>Estado:</b> '+ESTADO[e.n]+' [roll="Barra"]1[/roll]</div>';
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
  var t=$('.jmk-pu textarea',caja),rol=t.value.trim(),antes=guarda(mio());
  if((k==='t'||k==='u')&&sel.some(function(x){return x<0})){avisa('Te falta elegir '+FALLA[sel.indexOf(-1)]+'.');return}
  if(cuenta(rol)<MIN){avisa('Te faltan '+(MIN-cuenta(rol))+' palabras.');t.focus();return}
  $('.jmk-ac button',caja).disabled=true;avisa('Publicando…');
  ultima(true).then(function(){
    var e=mio(),no=traba(e),txt;
    if(no||guarda(e)!==antes){pinta();if(!no)avisa('Tu cliente cambió. Míralo otra vez antes de servir.');return}
    txt=rol+'\n\n'+ficha(e,k);
    return trae('/post?t='+tema+'&mode=reply').then(function(p){
      var f=($('textarea[name=message]',p)||{}).form;if(!f)throw 0;
      var fd=new FormData(f);fd.set('message',txt);fd.set('post','Enviar');fd.delete('preview');fd.delete('draft');
      return trae(f.getAttribute('action')||'/post',{method:'POST',body:fd})
    }).then(function(p){
      var a=$('a[href^="/t'+tema+'"][href*="#"]',p),u;if(!a)throw 0;
      try{localStorage.removeItem('jumak-rol')}catch(x){}
      t.value='';u=a.getAttribute('href');location.href=u;if(u.split('#')[0]===location.pathname)location.reload();
    });
  }).catch(function(){pinta();avisa('No se pudo publicar. Tu rol sigue aquí: espera un momento y vuelve a intentarlo, o usa los botones de Comandas.')});
}
/* códigos de respaldo, ya llenos con los datos de quien mira */
var ROL='Escribe aquí tu rol, con 50 palabras o más.\n\n';
function codigos(e){var k=etapa(e);$('.jmk-c2',caja).disabled=!(k==='b'||(k==='t'||k==='u')&&sel.every(function(x){return x>-1}))}
function copia(b,v){
  var o=b.textContent,ok=function(){b.textContent='Copiado';setTimeout(function(){b.textContent=o},1800)},viejo=function(){var x=document.createElement('textarea');x.value=v;document.body.appendChild(x);x.select();document.execCommand('copy');x.remove();ok()};
  if(navigator.clipboard)navigator.clipboard.writeText(v).then(ok,viejo);else viejo();
}
function reclama(){
  var e=mio(),l=premia(e).map(function(li){return $('b',li).textContent}),q=$('#quickreply textarea[name=message]')||$('form textarea[name=message]'),i=null,
  txt='<div class="jmk-fin"><b>Mi sueldo</b> '+miles(sueldo(e))+'<br><b>Mis premios</b> '+(l.join(', ')||'Ninguno')+'<br><b>Cómo terminó</b> '+situa(e)+', con '+e.x+(e.x===1?' trago perfecto':' tragos perfectos')+'</div>';
  if(!q)return;try{i=jQuery(q).sceditor('instance')}catch(x){}
  if(i&&i.val)i.val(txt);else q.value=txt;
  (q.closest('form')||q).scrollIntoView({behavior:'smooth',block:'center'});
  $('.jmk-pav',caja).textContent='Ya está escrito en tu respuesta, más abajo. Revísalo y envíalo.';
}

/* ---------- arranque ---------- */
function empieza(){
  caja=$('.jmk');if(!tema)return;
  /* desde la página 2 la barra se trae del primer mensaje */
  if(!caja){if(pagina())trae('/t'+tema+'-').then(function(d){var a=$('article.ep:has(.jmk)',d),b=$('article.ep');if(a&&b){b.parentNode.insertBefore(document.adoptNode(a),b);empieza()}});return}
  IMG=caja.dataset.img;
  $$('.jmk-re',caja).forEach(function(r){var i=+r.dataset.i;$$('button',r).forEach(function(b,j){nom[i][j]=$('b',b).textContent;para[i][j]=(i?b.lastChild.textContent:$('small',b).innerHTML.split('<br>')[0].replace(/<[^>]+>/g,''));b.onclick=function(){sel[i]=sel[i]===j?-1:j;mezclador()}})});
  $('.jmk-c1',caja).onclick=function(){var e=mio();copia(this,ROL+ficha(etapa(e)==='i'?e:nuevo(),'i'))};
  $('.jmk-c2',caja).onclick=function(){copia(this,ROL+ficha(mio(),etapa(mio())))};
  $('.jmk-cr',caja).onclick=function(){copia(this,(tapado(0)||tapado(1)?'':apodo(sel)+'\n')+receta(sel))};
  $('.jmk-ac button',caja).onclick=function(){publica(this.dataset.k)};
  revisa(document,pagina()).forEach(function(r){if(r.e)dibuja(r);else if(r.j)r.j.classList.add('ya')});
  var t=$('.jmk-pu textarea',caja);
  try{t.value=localStorage.getItem('jumak-rol')||''}catch(x){}
  t.oninput=function(){avisa(traba(mio()));try{localStorage.setItem('jumak-rol',t.value)}catch(x){}};
  $('.jmk-pide',caja).onclick=reclama;
  $('.jmk-todos',caja).onclick=function(){$('.jmk-au',caja).classList.toggle('todos');bitacora()};
  pinta();ultima().then(pinta,function(){});
}
window.jumakPrueba={sueldo:sueldo,regresa:regresa,sigue:sigue,nuevo:nuevo,juzga:juzga,pide:pide,detalles:detalles,abre:abre,guarda:guarda,cuento:cuento,premia:premia,G:G,ECHA:ECHA,vaso:vaso,cliente:cliente,trago:trago,nom:nom,pon:function(e){gente[yo.user_id]={n:yo.username||'Prueba',e:e,g:0,m:1};ult=null;pinta()},lee:lee,dibuja:dibuja,sel:function(a){sel=a;mezclador()},ficha:ficha};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',empieza);else empieza();
})();

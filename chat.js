/* Chat de Hwangcheon. Lo usan el índice y la página del chat en grande */
(function(){
var sala=document.getElementById('sala'),raiz=document.documentElement,w,d,caja;
var LIMITE=15*60*1000;

/* sigue el botón Movimiento del foro */
function quieta(){
	if(d)d.documentElement.classList.toggle('quies',raiz.classList.contains('quies'));
}

/* cajitas: color, caritas y ayuda */
function cerrar(){if(caja)caja.remove();caja=null}
function abrir(nombre,titulo){
	var misma=caja&&caja.id==='caja-'+nombre;
	cerrar();
	if(misma)return null;
	caja=d.createElement('section');
	caja.id='caja-'+nombre;
	caja.className='caja';
	caja.innerHTML='<h5>'+titulo+'</h5><button type="button" class="caja-x" title="Cerrar">close</button>';
	caja.lastChild.onclick=cerrar;
	d.body.append(caja);
	return caja;
}

/* rueda de color */
function aHex(h,s,v){
	return '#'+[0,1,2].map(function(i){
		var k=((i===0?0:i===1?4:2)*60+h)%360/60,c=Math.min(1,Math.max(0,Math.abs(k-3)-1));
		return ('0'+Math.round(255*v*(1-s+s*c)).toString(16)).slice(-2);
	}).join('');
}
function aTono(x){
	var c=[1,3,5].map(function(i){return parseInt(x.substr(i,2),16)/255}),m=Math.max.apply(0,c),r=m-Math.min.apply(0,c),h=0;
	if(r)h=m===c[0]?(c[1]-c[2])/r:m===c[1]?2+(c[2]-c[0])/r:4+(c[0]-c[1])/r;
	return [(h*60+360)%360,m?r/m:0,m];
}
var TINTAS=['#e6e0d6','#b9b2a8','#c98079','#b0605c','#c4a06a','#9fae7c','#7fa8a0','#7f9cc0','#a08fc4','#c08aae'];
function rueda(){
	var c=abrir('color','Color de tu voz');
	if(!c)return;
	c.insertAdjacentHTML('beforeend','<div class="rueda"><i></i></div><label class="luz">Luz<input type="range" min="15" max="100"></label><p class="muestra">Así se leerá tu susurro</p><div class="tintas">'+TINTAS.map(function(t){return '<button type="button" value="'+t+'" title="'+t+'" style="background:'+t+'"></button>'}).join('')+'</div><div class="hex"><input maxlength="7" spellcheck="false" aria-label="Código del color"><button type="button" class="usar">Usar</button></div>');
	var aro=c.querySelector('.rueda'),pto=aro.firstChild,luz=c.querySelector('.luz input'),hex=c.querySelector('.hex input'),mu=c.querySelector('.muestra');
	var ya=d.getElementById('scolor').value,n=aTono(/^#[\da-f]{6}$/i.test(ya)&&ya.toLowerCase()!==String(w.chatbox.defaultColor).toLowerCase()?ya:'#e6e0d6');
	function pinta(sinHex){
		var x=aHex(n[0],n[1],n[2]),a=n[0]*Math.PI/180;
		pto.style.cssText='left:'+(50+Math.sin(a)*n[1]*50)+'%;top:'+(50-Math.cos(a)*n[1]*50)+'%;background:'+x;
		aro.style.setProperty('--sombra',1-n[2]);
		luz.value=n[2]*100;mu.style.color=x;
		luz.style.setProperty('--tono',aHex(n[0],n[1],1));
		if(!sinHex)hex.value=x;
	}
	function lee(e){
		var b=aro.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*2-1,y=(e.clientY-b.top)/b.height*2-1;
		n[0]=(Math.atan2(x,-y)*180/Math.PI+360)%360;n[1]=Math.min(1,Math.hypot(x,y));pinta();
	}
	aro.onpointerdown=function(e){aro.setPointerCapture(e.pointerId);lee(e)};
	aro.onpointermove=function(e){if(e.buttons)lee(e)};
	luz.oninput=function(){n[2]=luz.value/100;pinta()};
	hex.oninput=function(){if(/^#[\da-f]{6}$/i.test(hex.value)){n=aTono(hex.value);pinta(true)}};
	c.querySelector('.tintas').onclick=function(e){if(e.target.value){n=aTono(e.target.value);pinta()}};
	c.querySelector('.usar').onclick=function(){
		w.my_setcookie('CB_color',aHex(n[0],n[1],n[2]));
		w.chatbox.format();cerrar();d.getElementById('message').focus();
	};
	pinta();
}

/* letras: las mismas de la caja de escribir del foro, más la de los títulos */
var LETRAS=['Arial','Arial Black','Comic Sans MS','Courier New','Georgia','Impact','Sans-serif','Serif','Times New Roman','Trebuchet MS','Verdana','Hwangcheon'];
function familia(f){return /^(sans-)?serif$/i.test(f)?f.toLowerCase():"'"+f+"'"}
function letra(){
	var f;
	try{f=localStorage.getItem('cb-letra')}catch(e){}
	return LETRAS.indexOf(f)>0?f:LETRAS[0];
}
function ponLetra(){
	var f=letra(),m=d.getElementById('message');
	m.style.setProperty('font-family',familia(f),'important');
	m.maxLength=f===LETRAS[0]?1024:1024-f.length-14;
	d.getElementById('letra').classList.toggle('puesta',f!==LETRAS[0]);
}
function letras(){
	var c=abrir('letras','Letra de tu voz');
	if(!c)return;
	c.insertAdjacentHTML('beforeend','<div class="lista">'+LETRAS.map(function(f){return '<button type="button" value="'+f+'"'+(f===letra()?' class="esta"':'')+' style="font-family:'+familia(f)+'">'+f+'</button>'}).join('')+'</div>');
	c.querySelector('.lista').onclick=function(e){
		if(!e.target.value)return;
		try{localStorage.setItem('cb-letra',e.target.value)}catch(x){}
		ponLetra();cerrar();d.getElementById('message').focus();
	};
}
/* al enviar, el mensaje lleva su letra; los comandos no */
function conLetra(){
	var m=d.getElementById('message'),f=letra();
	if(/^\/exit/.test(m.value))pide=true;
	if(f!==LETRAS[0]&&m.value.trim()&&m.value.charAt(0)!=='/')m.value='[font='+f+']'+m.value+'[/font]';
}
/* el contorno sigue el alto real de cada avatar */
function viste(){
	d.querySelectorAll('#chatbox .cb-avatar img').forEach(function(i){
		function mide(){if(i.naturalWidth)i.closest('.user-msg').style.setProperty('--a',50*i.naturalHeight/i.naturalWidth+'px')}
		if(i.complete)mide();else i.onload=mide;
	});
}

/* caritas y ayuda: la misma ventana de siempre, dentro de una cajita */
function ventana(u,nombre){
	if(nombre==='color'){rueda();return null}
	var c=abrir(nombre==='chatbox_smilies'?'caritas':'ayuda',nombre==='chatbox_smilies'?'Caritas':'Comandos');
	if(!c)return null;
	var m=d.createElement('iframe');
	m.onload=function(){m.contentWindow.opener=w;m.contentWindow.close=cerrar};
	m.src=u;c.append(m);
	return m.contentWindow;
}

/* 15 minutos sin escribir ni responder: sale del chat por ausente */
function anota(){try{localStorage.setItem('cb-voz',Date.now())}catch(e){}}
function ultima(){
	var c=w.chatbox,t=0,yo='',k;
	try{t=+localStorage.getItem('cb-voz')||0}catch(e){}
	for(k in c.users)if(c.users[k].id==c.userId)yo=c.users[k].username;
	for(k in c.messages)if(yo&&c.messages[k].username===yo&&c.messages[k].action!=='disconnect')t=Math.max(t,c.messages[k].time*1000);
	return t;
}
function revisa(){
	var c=w&&w.chatbox;
	if(!c||!c.connected)return;
	hora(Date.now());
	d.documentElement.classList.remove('ausente');
	if(!ultima()||Date.now()-ultima()<LIMITE)return;
	var m=d.getElementById('message'),texto=m.value;
	anota();
	m.value='/exit por ausente';
	w.jQuery(m.form).submit();
	d.documentElement.classList.add('ausente');
	setTimeout(function(){m.value=texto},400);
}

/* al actualizar o cambiar de página sigue dentro; solo sale si la persona lo pide */
var recien,estaba,yendose,pide,pinta,corte=0,borrador='';
function hora(v){
	try{if(v===undefined)return +localStorage.getItem('cb-dentro')||0;localStorage.setItem('cb-dentro',v)}catch(e){return 0}
}
function sigue(){
	var c=w.chatbox;
	if(yendose)return;
	if(c.connected){
		if(!estaba){anota();pide=false}
		hora(Date.now());
	}else if(recien&&Date.now()-hora()<LIMITE){
		recien=false;anota();c.connect();abre();
		return;
	}else{
		if(estaba)hora(0);
		if(!d.getElementById('cb_connect_option'))pinta();
	}
	estaba=c.connected;recien=false;
}
/* mientras el servidor contesta: la sala abierta si estaba dentro, o cerrada con su botón */
function abre(){
	d.getElementById('chatbox').textContent='';
	d.getElementById('chatbox_footer').style.display='block';
	d.getElementById('chatbox_messenger_form').style.visibility='visible';
}
function cierra(){
	pinta();
	d.getElementById('chatbox').insertAdjacentHTML('afterbegin','<p><span class="msg"><strong><em>Está desconectado.</em></strong></span></p>');
}
function recarga(){borrador=d.getElementById('message').value;w.location.reload()}
function vigila(){
	var c=w.chatbox,sale=c.disconnect,lee=c.refresh,m=d.getElementById('message'),fuera=true;
	recien=true;estaba=yendose=pide=false;
	m.value=borrador;borrador='';
	d.addEventListener('click',function(e){pide=!!e.target.closest('#chatbox_option_disco')},true);
	pinta=function(){lee.call(c,{connected:false})};
	c.disconnect=function(){
		if(yendose||fuera)return;
		/* fue un corte de la conexión, no la persona: se recarga la sala una vez */
		if(!pide&&Date.now()-corte>60000){corte=Date.now();setTimeout(recarga,4000);return}
		return sale.apply(c,arguments);
	};
	c.refresh=function(x){
		var o=d.getElementById('cb_connect_option');
		if(x&&'connected' in x)fuera=!x.connected;
		if(o&&fuera)o.remove();
		lee.apply(c,arguments);
		sigue();
	};
	w.addEventListener('beforeunload',seVa);
	if(d.querySelector('#chatbox>p'))sigue();
	else if(Date.now()-hora()<LIMITE)abre();
	else cierra();
}
function seVa(){yendose=true;setTimeout(function(){yendose=false},4000)}
addEventListener('beforeunload',seVa);
/* si entra desde otra pestaña, esta también */
addEventListener('storage',function(e){
	if(e.key==='cb-dentro'&&+e.newValue&&e.newValue-e.oldValue>300000&&w&&w.chatbox&&!w.chatbox.connected)recarga();
});
if(Date.now()-hora()<LIMITE)sala.loading='eager';

/* menú de cada usuario: suma el mensaje privado */
function menu(){
	var m=d.getElementById('chatbox_contextmenu'),p=m&&m.querySelector('a[href^="/u"]'),id=p&&p.getAttribute('href').match(/\d+/);
	if(!id||id[0]==w.chatbox.userId||m.querySelector('a[href*="privmsg"]'))return;
	p.parentNode.insertAdjacentHTML('afterend','<p class="cb-menu-item"><a href="/privmsg?mode=post&amp;u='+id[0]+'" target="_blank">Mensaje privado</a></p>');
}

var CSS='.caja{position:absolute;z-index:9;right:28px;bottom:96px;width:300px;box-sizing:border-box;padding:16px 18px 18px;background:linear-gradient(rgba(14,13,13,.5),rgba(14,13,13,.5)),var(--papel);color:var(--hueso);filter:drop-shadow(0 10px 16px rgba(0,0,0,.7));mask:linear-gradient(#000,#000) 50%/calc(100% - 20px) calc(100% - 20px) no-repeat,url(BASEorilla-h.webp) repeat-x,url(BASEorilla-v.webp) repeat-y,url(BASEorilla-d.webp) 100% 0 repeat-y,linear-gradient(#000,#000) 50% 100%/calc(100% - 20px) 11px no-repeat}'
+'.caja h5{margin:0 0 12px;font:22px/1 Hwangcheon,Arial;color:var(--hueso)}'
+'.caja-x{position:absolute;top:14px;right:14px;width:22px;height:22px;padding:0;border:0;background:var(--rojo);color:#f3e7dc;font:14px/22px "Material Symbols Outlined";cursor:pointer}'
+'.caja iframe{display:block;width:100%;height:236px;border:0}'
+'.rueda{--sombra:0;position:relative;width:176px;height:176px;margin:4px auto 14px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,0) 97%,#0c0b0b),radial-gradient(closest-side,#fff,rgba(255,255,255,0)),conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red);cursor:crosshair;touch-action:none}'
+'.rueda::before{content:"";position:absolute;inset:-9px;border-radius:50%;padding:9px;background:var(--papel);filter:brightness(1.5);mask:radial-gradient(closest-side,transparent calc(100% - 9px),#000 calc(100% - 8px));pointer-events:none}'
+'.rueda::after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(rgba(12,11,11,var(--sombra)),rgba(12,11,11,var(--sombra)));pointer-events:none}'
+'.rueda i{position:absolute;z-index:1;width:16px;height:16px;margin:-10px 0 0 -10px;border:2px solid #f6f1e8;border-radius:50%;box-shadow:0 0 0 2px #121110;pointer-events:none}'
+'.caja label,.caja button.usar{font:700 9px/1.6 Arial;letter-spacing:1.3px;text-transform:uppercase}'
+'.luz{display:flex;align-items:center;gap:12px}.luz input{flex:1;height:12px;margin:0;appearance:none;background:linear-gradient(90deg,#0c0b0b,var(--tono));border-radius:2px;cursor:pointer}.luz input::-webkit-slider-thumb{appearance:none;width:12px;height:22px;background:#e6e0d6;border:2px solid #121110}.luz input::-moz-range-thumb{width:8px;height:18px;border-radius:0;background:#e6e0d6;border:2px solid #121110}'
+'.muestra{margin:12px 0;padding:9px 12px;background:var(--tinta);font:14px/1.4 Arial}'
+'.tintas{display:grid;grid-template-columns:repeat(10,1fr);gap:5px;margin-bottom:12px}.tintas button{height:20px;padding:0;border:0;cursor:pointer}.tintas button:hover{translate:0 -2px}'
+'.hex{display:flex;gap:8px}.hex input{flex:1;min-width:0;height:36px;box-sizing:border-box;padding:0 12px;border:0;outline:0;background:var(--tinta);color:var(--hueso);font:14px Arial}.usar{width:104px;height:36px;padding:0;border:0;background:url(BASEpapeleta.webp) 0/100% 100%;color:#1c1a19;cursor:pointer}.usar:hover{rotate:-1.5deg}'
+'.chatbox #letra{order:0;--i:"text_fields"}'
+'.lista{display:grid;grid-template-columns:1fr 1fr;gap:5px}.lista button{height:36px;padding:0 10px;border:0;background:rgba(230,224,214,.1);color:#f6f1e8;font-size:13px;text-align:left;white-space:nowrap;overflow:hidden;cursor:pointer}.lista button[value=Hwangcheon]{font-size:20px}.lista button:hover,.lista .esta{background:var(--rojo)}'
+'@media (max-width:760px){.chatbox #chatbox>p:not(:has(.user-msg)) .msg{padding:0;text-align:center}.chatbox #chatbox>p:not(:has(.user-msg)) .date-and-time{display:none}}'
+'.ausente #chatbox:has(#cb_connect_option)>p .msg::before{content:"Cerrado por ausencia"}';

function entrar(){
	w=sala.contentWindow;
	if(!w||!w.chatbox||w.document===d||w.document.readyState==='loading')return;
	d=w.document;caja=null;
	d.documentElement.classList.add('viva');
	quieta();
	var e=d.createElement('style');
	e.textContent=CSS.replace(/BASE/g,'//cdn.jsdelivr.net/gh/hwangcheonrpg/hwangcheon@main/cb/');
	d.head.append(e);
	var barra=document.getElementById('barra');
	if(barra)d.head.append(barra.cloneNode());
	w.open=ventana;
	d.getElementById('divcolor').title='Color';
	d.getElementById('divcolor').insertAdjacentHTML('afterend','<div id="letra" class="fontbutton" title="Letra"></div>');
	d.getElementById('letra').onclick=letras;
	ponLetra();
	d.addEventListener('submit',conLetra,true);
	new MutationObserver(viste).observe(d.getElementById('chatbox'),{childList:true});
	viste();
	d.getElementById('chatbox').addEventListener('click',cerrar);
	d.addEventListener('keydown',function(e){if(e.key==='Escape')cerrar()});
	d.getElementById('message').addEventListener('input',anota);
	new MutationObserver(menu).observe(d.body,{childList:true});
	vigila();
	revisa();
}
new MutationObserver(quieta).observe(raiz,{attributeFilter:['class']});
sala.addEventListener('load',entrar);
(function espera(){entrar();if(!d)setTimeout(espera,50)})();
setInterval(revisa,30000);
})();

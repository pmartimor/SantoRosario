/* Todo ocurre en el móvil del visitante: no hay cookies, no se guarda nada y no se envía nada. */
(function(){
  // 1) Misterios de hoy, según el día de la semana del propio móvil
  var M = {
    gozosos:{n:"Misterios Gozosos",img:["i_ls1","i_ls2"],l:["La Encarnación del Hijo de Dios","La Visitación de Nuestra Señora a su prima santa Isabel","El Nacimiento del Hijo de Dios en Belén","La Presentación de Jesús en el Templo","El Niño Jesús perdido y hallado en el Templo"]},
    dolorosos:{n:"Misterios Dolorosos",img:["i_mv1","i_mv2"],l:["La Oración de Jesús en el Huerto","La Flagelación del Señor","La Coronación de espinas","Jesús con la Cruz a cuestas camino del Calvario","La Crucifixión y Muerte de Nuestro Señor"]},
    gloriosos:{n:"Misterios Gloriosos",img:["i_xd1","i_xd2"],l:["La Resurrección del Hijo de Dios","La Ascensión del Señor a los Cielos","La Venida del Espíritu Santo","La Asunción de Nuestra Señora a los Cielos","La Coronación de la Santísima Virgen"]},
    luminosos:{n:"Misterios Luminosos",img:["i_ju1","i_ju1"],l:["El Bautismo de Jesús en el Jordán","Las bodas de Caná","El anuncio del Reino de Dios","La Transfiguración del Señor","La institución de la Eucaristía"]}
  };
  //      dom          lun         mar          mié          jue          vie          sáb
  var D = [["domingo","gloriosos",1],["lunes","gozosos",0],["martes","dolorosos",0],["miércoles","gloriosos",0],["jueves","luminosos",0],["viernes","dolorosos",1],["sábado","gozosos",1]];
  var d = D[new Date().getDay()], m = M[d[1]];
  document.getElementById("hoy-dia").textContent = "Hoy, " + d[0];
  document.getElementById("hoy-titulo").textContent = "Se rezan los " + m.n;
  document.getElementById("hoy-img").src = "misterios/" + m.img[d[2]] + ".webp";
  document.getElementById("hoy").hidden = false;
  document.getElementById("hoy-img").alt = m.n;
  var ol = document.getElementById("hoy-lista");
  m.l.forEach(function(t){ var li=document.createElement("li"); li.textContent=t; ol.appendChild(li); });
  // (14-12-2026) Enlaces de la tarjeta: la página de su grupo de misterios y el vídeo de ese día.
  // Los ID salen de _data/videos.yml (0 = domingo … 6 = sábado). Son enlaces normales: no se carga nada.
  var V = [{% for v in site.data.videos.dias %}"{{ v.id }}"{% unless forloop.last %},{% endunless %}{% endfor %}];
  document.getElementById("hoy-enlace").href = "/misterios-" + d[1] + "/";
  document.getElementById("hoy-video").href = "https://www.youtube.com/watch?v=" + V[new Date().getDay()];

  // 2) iPhone: igual que ahora (aviso abierto si entra desde iPhone o iPad)
  var boton=document.getElementById("boton-iphone"), aviso=document.getElementById("aviso-iphone");
  boton.addEventListener("click",function(){ var a=aviso.hidden; aviso.hidden=!a; boton.setAttribute("aria-expanded",a?"true":"false"); });
  var esIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  if(esIOS){ var b=document.getElementById("botones"); b.insertBefore(aviso,b.firstElementChild); aviso.hidden=false; boton.hidden=true; }

  // 3) NUEVO: móvil Huawei -> AppGallery pasa a ser el botón grande
  if(/HUAWEI|HONOR|HarmonyOS|HMSCore/i.test(navigator.userAgent)){
    var play=document.getElementById("btn-play"), hw=document.getElementById("btn-huawei");
    hw.className="btn btn-principal"; hw.innerHTML='<span class="btn-texto">Descargar gratis en AppGallery<small>Para tu móvil Huawei</small></span>';
    play.className="btn btn-borde"; play.innerHTML="Google Play";
    document.getElementById("botones").insertBefore(hw,document.getElementById("botones").firstElementChild);
    document.getElementById("otros").appendChild(play);
    document.querySelector(".otros-titulo").textContent = "También en:";
  }

  // 4) NUEVO: compartir con el menú del propio móvil (WhatsApp, Telegram...)
  var url="https://rezoelsantorosario.app/";
  document.getElementById("compartir").addEventListener("click",function(){
    var datos={title:"Santo Rosario sin Internet",text:"Te regalo esta App para rezar el Santo Rosario: gratis, sin anuncios y sin internet 📿",url:url};
    if(navigator.share){ navigator.share(datos).catch(function(){}); }
    else if(navigator.clipboard){ navigator.clipboard.writeText(url).then(function(){ document.getElementById("compartir-ok").textContent="Enlace copiado. Pégalo donde quieras."; }); }
  });

  // 5) Aparición suave de cada bloque al bajar
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("visto"); io.unobserve(e.target);} }); },{threshold:.12});
    document.querySelectorAll(".aparece").forEach(function(el){ io.observe(el); });
  } else { document.querySelectorAll(".aparece").forEach(function(el){ el.classList.add("visto"); }); }
})();

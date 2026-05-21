// =========================
// JAVA SCRIPT
// =========================
// PANTALLA DE CARGA
window.addEventListener("load", () => {
setTimeout(() => {
document.getElementById("loader").style.display = "none";

// animar primera sección
const primera = document.querySelector(".seccion.activa");
if (primera) aplicarAnimaciones(primera);

}, 1200);
});


// =========================
// FUNCIÓN DE ANIMACIONES PRO
// =========================

function aplicarAnimaciones(seccion) {

// CONTENEDOR
const tarjeta = seccion.querySelector(".info");
if (tarjeta) {
tarjeta.classList.remove("animar-seccion");
void tarjeta.offsetWidth;
tarjeta.classList.add("animar-seccion");
}

// TÍTULO (typewriter)
const titulo = seccion.querySelector("h2");

if (titulo) {

titulo.classList.remove("typewriter", "escribiendo", "fin");
void titulo.offsetWidth;

// iniciar animación
titulo.classList.add("typewriter", "escribiendo");

// terminar animación
setTimeout(() => {
titulo.classList.remove("escribiendo");
titulo.classList.add("fin");
}, 1500);

}

// PÁRRAFOS
const parrafos = seccion.querySelectorAll("p");
parrafos.forEach((p, i) => {
p.classList.remove("fade-in");
void p.offsetWidth;
p.style.animationDelay = (i * 0.2) + "s";
p.classList.add("fade-in");
});

// LISTAS (FAQ)
const listas = seccion.querySelectorAll("ul");
listas.forEach(ul => {

ul.classList.add("stagger");

const items = ul.querySelectorAll("li");

items.forEach((li, i) => {
li.style.animationDelay = (i * 0.15) + "s";
});

});

}


// =========================
// CAMBIO DE SECCIONES
// =========================

document.querySelectorAll('.menu a').forEach(link => {

link.addEventListener('click', function(e){

const href = this.getAttribute('href');

if(href.startsWith("#") && href.length > 1){

e.preventDefault();

const target = document.querySelector(href);
if(!target) return;

const activa = document.querySelector('.seccion.activa');

if(activa){

activa.classList.add("saliendo");

setTimeout(()=>{

activa.classList.remove("activa","saliendo");

target.classList.add("activa");

// APLICAR ANIMACIONES 
aplicarAnimaciones(target);

window.scrollTo({
top:target.offsetTop-80,
behavior:"smooth"
});

},300);

}

}

});

});


// =========================
// DROPDOWN SUAVE
// =========================

document.querySelectorAll('.submenu').forEach(menu => {

let timeout;

menu.addEventListener('mouseenter', ()=>{
clearTimeout(timeout);
menu.classList.add('hover');
});

menu.addEventListener('mouseleave', ()=>{
timeout = setTimeout(()=>{
menu.classList.remove('hover');
},200);
});

});


// =========================
// EMAILJS
// =========================

emailjs.init("3vTJLbnXY43n-XSqu");


// =========================
// FORMULARIO
// =========================

document.querySelector(".formulario-sugerencias")
.addEventListener("submit", function(e){

e.preventDefault();

emailjs.sendForm(
"service_ckioyw7",
"template_qssy1mj",
this
)

.then(() => {

alert("Gracias por enviar tu sugerencia 🚍");

this.reset();

})

.catch((error) => {

alert("Error al enviar la sugerencia");

console.log(error);

});

});
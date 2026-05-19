// =========================
// index.js
// =========================


// =========================
// BOTÓN EXPLORAR
// =========================

const btnExplorar = document.getElementById("btnExplorar");

if(btnExplorar){

btnExplorar.addEventListener("click", ()=>{

window.location.href = "productos.html";

});

}


// =========================
// BOTÓN APRENDER
// =========================

const btnAprender = document.getElementById("btnAprender");

if(btnAprender){

btnAprender.addEventListener("click", ()=>{

window.location.href = "capacitaciones.html";

});

}


// =========================
// BOTONES PRODUCTOS
// =========================

document.querySelectorAll(".producto-card button").forEach(btn=>{

btn.addEventListener("click", ()=>{

btn.innerHTML = "✔ Agregado";
btn.style.background = "#22c55e";
btn.style.color = "white";

setTimeout(()=>{

btn.innerHTML = "Agregar";
btn.style.background = "";
btn.style.color = "";

},2000);

});

});


// =========================
// FORMULARIO CONTACTO
// =========================

const form = document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Mensaje enviado correctamente ✅");

form.reset();

});

}


// =========================
// CURSOS
// =========================

document.querySelectorAll(".curso-card button").forEach(btn=>{

btn.addEventListener("click", ()=>{

btn.innerHTML = "✔ Inscrito";
btn.style.background = "#22c55e";
btn.style.color = "white";

setTimeout(()=>{

btn.innerHTML = "Inscribirse";
btn.style.background = "";
btn.style.color = "";

},2000);

});

});


// =========================
// EFECTO GALERIA
// =========================

document.querySelectorAll(".galeria-grid img").forEach(img=>{

img.addEventListener("mouseover", ()=>{

img.style.transform = "scale(1.05)";
img.style.transition = "0.4s";

});

img.addEventListener("mouseout", ()=>{

img.style.transform = "scale(1)";

});

});
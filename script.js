/*======================================================
                MODO OSCURO
======================================================*/

const botonModo = document.getElementById("modoOscuro");

botonModo.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icono = botonModo.querySelector("i");

    if (document.body.classList.contains("light")) {

        icono.classList.remove("fa-moon");

        icono.classList.add("fa-sun");

    } else {

        icono.classList.remove("fa-sun");

        icono.classList.add("fa-moon");

    }

});


/*======================================================
            BOTÓN VOLVER ARRIBA
======================================================*/

const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        btnTop.style.display = "block";

    } else {

        btnTop.style.display = "none";

    }

});

btnTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


/*======================================================
                MENÚ HAMBURGUESA
======================================================*/

const hamburguesa = document.querySelector(".hamburguesa");

const menu = document.querySelector(".menu");

hamburguesa.addEventListener("click", () => {

    menu.classList.toggle("mostrar");

});


/*======================================================
            CERRAR MENÚ AL HACER CLICK
======================================================*/

document.querySelectorAll(".menu a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        menu.classList.remove("mostrar");

    });

});


/*======================================================
            EFECTO HEADER
======================================================*/

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background = "rgba(5,10,25,.92)";

        header.style.boxShadow = "0 15px 30px rgba(0,0,0,.35)";

    }else{

        header.style.background = "rgba(5,10,25,.65)";

        header.style.boxShadow = "none";

    }

});


/*======================================================
            SCROLL SUAVE BOTONES
======================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute("href"));

        destino.scrollIntoView({

            behavior:"smooth"

        });

    });

});


/*======================================================
            EFECTO HOVER TARJETAS
======================================================*/

const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});


/*======================================================
        EFECTO HOVER COMPARACIÓN
======================================================*/

const comparacion = document.querySelectorAll(".editor-card");

comparacion.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-15px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0)";

    });

});
/*======================================================
                TEST INTERACTIVO
======================================================*/

const btnSi = document.getElementById("btnSi");

const btnNo = document.getElementById("btnNo");

const resultado = document.getElementById("resultado");

btnSi.addEventListener("click", () => {

    resultado.innerHTML = `
        <h3>¡Te recomendamos Visual Studio Code!</h3>
        <p>
            Ya tienes conocimientos de programación, por lo que un editor
            de código te permitirá crear sitios web con total libertad.
        </p>
    `;

});

btnNo.addEventListener("click", () => {

    resultado.innerHTML = `
        <h3>¡Te recomendamos Wix!</h3>
        <p>
            Es un editor visual muy sencillo de utilizar y perfecto
            para comenzar a diseñar páginas web sin escribir código.
        </p>
    `;

});


/*======================================================
                    FAQ
======================================================*/

const preguntas = document.querySelectorAll(".faq-item");

preguntas.forEach(item => {

    const boton = item.querySelector(".faq-btn");

    const respuesta = item.querySelector(".faq-texto");

    boton.addEventListener("click", () => {

        preguntas.forEach(otro => {

            if (otro !== item) {

                otro.querySelector(".faq-texto").style.display = "none";

            }

        });

        if (respuesta.style.display === "block") {

            respuesta.style.display = "none";

        } else {

            respuesta.style.display = "block";

        }

    });

});


/*======================================================
                    MODAL
======================================================*/

const modal = document.getElementById("modal");

const modalTitulo = document.getElementById("modalTitulo");

const modalTexto = document.getElementById("modalTexto");

const cerrar = document.querySelector(".cerrar");

const botones = document.querySelectorAll(".btn-card");

botones.forEach(boton => {

    boton.addEventListener("click", () => {

        const tipo = boton.dataset.editor;

        if(tipo === "visual"){

            modalTitulo.innerText = "Editores Visuales";

            modalTexto.innerHTML = `
                <p>
                    Los editores visuales permiten crear páginas web mediante
                    herramientas gráficas, sin necesidad de escribir código.
                </p>

                <br>

                <strong>Ventajas</strong>

                <ul>

                    <li>✔ Muy fáciles de aprender.</li>

                    <li>✔ Diseño rápido.</li>

                    <li>✔ Ideales para principiantes.</li>

                </ul>

                <br>

                <strong>Ejemplos</strong>

                <p>Wix, Squarespace y Webflow.</p>
            `;

        }

        if(tipo === "codigo"){

            modalTitulo.innerText = "Editores de Código";

            modalTexto.innerHTML = `
                <p>
                    Los editores de código ofrecen mayor control sobre el
                    desarrollo del sitio utilizando HTML, CSS y JavaScript.
                </p>

                <br>

                <strong>Ventajas</strong>

                <ul>

                    <li>✔ Máxima personalización.</li>

                    <li>✔ Mayor rendimiento.</li>

                    <li>✔ Desarrollo profesional.</li>

                </ul>

                <br>

                <strong>Ejemplos</strong>

                <p>Visual Studio Code, Sublime Text y Notepad++.</p>
            `;

        }

        modal.style.display = "flex";

    });

});

cerrar.addEventListener("click", () => {

    modal.style.display = "none";

});

window.addEventListener("click", (e) => {

    if(e.target === modal){

        modal.style.display = "none";

    }

});


/*======================================================
            ANIMACIÓN BARRAS
======================================================*/

const barras = document.querySelectorAll(".valor");

const animarBarras = () => {

    barras.forEach(barra => {

        const ancho = barra.style.width;

        barra.style.width = "0";

        setTimeout(() => {

            barra.style.width = ancho;

        },300);

    });

};

window.addEventListener("load", animarBarras);


/*======================================================
            EFECTO GALERÍA
======================================================*/

const imagenes = document.querySelectorAll(".galeria-item");

imagenes.forEach(imagen => {

    imagen.addEventListener("mouseenter", () => {

        imagen.style.transform = "scale(1.03)";

    });

    imagen.addEventListener("mouseleave", () => {

        imagen.style.transform = "scale(1)";

    });

});


/*======================================================
            EFECTO ESTADÍSTICAS
======================================================*/

const numeros = document.querySelectorAll(".numero");

numeros.forEach(numero => {

    numero.addEventListener("mouseenter", () => {

        numero.style.transform = "translateY(-15px) scale(1.05)";

    });

    numero.addEventListener("mouseleave", () => {

        numero.style.transform = "translateY(0) scale(1)";

    });

});
/*======================================================
            SCROLL REVEAL
======================================================*/

const elementos = document.querySelectorAll(

".titulo, .card, .editor-card, .evento, .galeria-item, .numero, .test-box, .faq-item"

);

const mostrar = new IntersectionObserver((entradas)=>{

    entradas.forEach(entrada=>{

        if(entrada.isIntersecting){

            entrada.target.style.opacity="1";

            entrada.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.20
});

elementos.forEach(el=>{

    el.style.opacity="0";

    el.style.transform="translateY(60px)";

    el.style.transition="all .8s ease";

    mostrar.observe(el);

});


/*======================================================
        CONTADORES ANIMADOS
======================================================*/

const contadores=document.querySelectorAll(".numero h2");

const iniciarContador=()=>{

contadores.forEach(contador=>{

let texto=contador.innerText;

let numero=parseInt(texto);

let actual=0;

let incremento=Math.ceil(numero/60);

const intervalo=setInterval(()=>{

actual+=incremento;

if(actual>=numero){

contador.innerText=texto;

clearInterval(intervalo);

}else{

if(texto.includes("%")){

contador.innerText=actual+"%";

}else if(texto.includes("+")){

contador.innerText=actual+"+";

}else{

contador.innerText=actual;

}

}

},30);

});

}

window.addEventListener("load",iniciarContador);


/*======================================================
            PARALLAX HERO
======================================================*/

const hero=document.querySelector(".hero-imagen img");

window.addEventListener("scroll",()=>{

let desplazamiento=window.scrollY;

hero.style.transform="translateY("+(desplazamiento*0.12)+"px)";

});


/*======================================================
        MENÚ ACTIVO SEGÚN SECCIÓN
======================================================*/

const secciones=document.querySelectorAll("section");

const enlaces=document.querySelectorAll(".menu a");

window.addEventListener("scroll",()=>{

let actual="";

secciones.forEach(seccion=>{

const superior=seccion.offsetTop-180;

const altura=seccion.clientHeight;

if(scrollY>=superior){

actual=seccion.getAttribute("id");

}

});

enlaces.forEach(link=>{

link.classList.remove("activo");

if(link.getAttribute("href")==="#"+actual){

link.classList.add("activo");

}

});

});


/*======================================================
        RECORDAR MODO OSCURO
======================================================*/

if(localStorage.getItem("tema")==="claro"){

document.body.classList.add("light");

const icono=document.querySelector("#modoOscuro i");

icono.classList.remove("fa-moon");

icono.classList.add("fa-sun");

}

botonModo.addEventListener("click",()=>{

if(document.body.classList.contains("light")){

localStorage.setItem("tema","claro");

}else{

localStorage.setItem("tema","oscuro");

}

});


/*======================================================
        EFECTO FLOTANTE HERO
======================================================*/

setInterval(()=>{

hero.animate([

{

transform:"translateY(0px)"

},

{

transform:"translateY(-10px)"

},

{

transform:"translateY(0px)"

}

],{

duration:3500,

iterations:1

});

},3500);


/*======================================================
        DESTELLO BOTONES
======================================================*/

const botonesHover = document.querySelectorAll(
".btn, .btn-secundario, .btn-card"
);

botonesHover.forEach(btn=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.boxShadow="0 0 35px rgba(0,198,255,.7)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.boxShadow="none";

    });

});



/*======================================================
        EFECTO IMÁGENES
======================================================*/

const imagenesHero=document.querySelectorAll("img");

imagenesHero.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.filter="brightness(110%)";

});

img.addEventListener("mouseleave",()=>{

img.style.filter="brightness(100%)";

});

});


/*======================================================
            PRELOADER SIMPLE
======================================================*/

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition="opacity .8s";

document.body.style.opacity="1";

},100);

});


/*======================================================
            MENSAJE CONSOLA
======================================================*/

console.log("=======================================");

console.log(" Proyecto: Editores Web");

console.log(" Desarrollado con HTML, CSS y JavaScript");

console.log(" Diseño Moderno 2.0");

console.log("=======================================");


/*======================================================
                FIN DEL SCRIPT
======================================================*/
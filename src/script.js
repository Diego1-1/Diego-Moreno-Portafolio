const proyectosBootcamp = [
    {
        codigo: "01 / HACKATÓN 1 · E-COMMERCE",
        nombre: "TrendyShop",
        descripcion: "E-commerce de moda y accesorios construido en una hackatón de 7 horas con arquitectura por capas, módulos ES, filtros y buscador, carrito persistente en localStorage y respaldo local ante fallos de API.",
        stack: ["HTML5", "CSS3", "JavaScript ES6+", "Bootstrap 5", "localStorage"],
        repoUrl: "https://github.com/Diego1-1/Hackathon-1-TrendyShop",
        demoUrl: ""
    },
    {
        codigo: "02 / HACKATÓN 2 · ESCRITORIO MVC",
        nombre: "Agenda Telefónica MVC",
        descripcion: "Aplicación de escritorio en Java Swing y Gradle bajo arquitectura estricta Modelo-Vista-Controlador, con validación regex de teléfono, control de capacidad, prevención de duplicados y tabla ordenada alfabéticamente.",
        stack: ["Java", "Swing", "Gradle", "MVC", "JUnit"],
        repoUrl: "https://github.com/Diego1-1/Hackathon-2-Generation-Agenda-Telef-nica-MVC.git",
        demoUrl: ""
    },
    {
        codigo: "03 / FULL-STACK · MY SQL + JAVA + JS",
        nombre: "Raíces del Valle",
        descripcion: "Plataforma web colaborativa para productores agrícolas rurales con integración entre MySQL, Java (Spring Boot) y JavaScript. Incluye API REST con DTOs, controladores de productos, pedidos, detalle de pedido y usuarios, validación de stock y descuento automático al comprar.",
        stack: ["MySQL", "Java", "Spring Boot", "JavaScript", "HTML5 / CSS3", "Scrum"],
        repoUrl: "https://github.com/DwDarwin/Raices-del-valle",
        demoUrl: ""
    },
    {
        codigo: "04 / FRONTEND · PLANIFICADOR",
        nombre: "Planner (Planificador de Tareas)",
        descripcion: "Aplicación web de planificación de tareas y agenda desarrollada en frontend con JavaScript, enfocada en la organización de actividades y validada mediante pruebas unitarias con assert en Node.js.",
        stack: ["JavaScript", "HTML5", "CSS3", "Node.js (assert)"],
        repoUrl: "https://github.com/Diego1-1/Planificador-de-Tareas",
        demoUrl: ""
    }
];

function renderizarProyectos() {
    const contenedor = document.getElementById("proyectos-grid");
    if (!contenedor) return;

    contenedor.innerHTML = proyectosBootcamp.map((proyecto) => {
        const badges = proyecto.stack
            .map((tec) => `<li>${tec}</li>`)
            .join("");

        const demoLink = proyecto.demoUrl
            ? `<a href="${proyecto.demoUrl}" target="_blank" rel="noopener noreferrer">Demo en vivo ↗</a>`
            : "";

        return `
            <article class="proyecto-card">
                <div>
                    <div class="proyecto-top">
                        <span>${proyecto.codigo}</span>
                    </div>
                    <h3>${proyecto.nombre}</h3>
                    <p>${proyecto.descripcion}</p>
                    <ul class="stack-lista">${badges}</ul>
                </div>
                <div class="proyecto-links">
                    <a href="${proyecto.repoUrl}" target="_blank" rel="noopener noreferrer">Ver en GitHub ↗</a>
                    ${demoLink}
                </div>
            </article>
        `;
    }).join("");
}

function resaltarSeccionActiva() {
    const secciones = document.querySelectorAll("main section[id]");
    const enlacesNav = document.querySelectorAll(".nav-numerada a");

    window.addEventListener("scroll", () => {
        let actualId = "inicio";

        secciones.forEach((seccion) => {
            const top = seccion.offsetTop - 140;
            if (window.scrollY >= top) {
                actualId = seccion.getAttribute("id");
            }
        });

        enlacesNav.forEach((enlace) => {
            enlace.classList.toggle("active", enlace.getAttribute("href") === `#${actualId}`);
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarProyectos();
    resaltarSeccionActiva();
});
// Selecciona del DOM el botón con id "btnSubir" y lo guarda en una constante (como un puntero/referencia fija)
const btnSubir = document.getElementById("btnSubir");

// Selecciona del DOM la barra <nav> con id "navegacion" que será el destino del desplazamiento
const destinoNav = document.getElementById("navegacion");

// Registra un "oyente" (listener) en la ventana del navegador para detectar cada vez que el usuario hace scroll
window.addEventListener("scroll", () => {
    // window.scrollY indica cuántos píxeles bajaste verticalmente desde el tope (0 = arriba de todo)
    if (window.scrollY > 300) {
        // Si bajaste más de 300px, muestra el botón en pantalla
        btnSubir.style.display = "block";
    } else {
        // Si estás cerca de arriba, oculta el botón para no ensuciar la vista inicial
        btnSubir.style.display = "none";
    }
});

// Registra un oyente de evento "click" sobre el botón mágico
btnSubir.addEventListener("click", () => {
    // Desplaza la vista suavemente ("smooth") hasta la posición del elemento <nav>
    destinoNav.scrollIntoView({ behavior: "smooth" });
});
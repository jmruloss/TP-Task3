function renderizar() {

    let texto = buscador.value.toLowerCase();

    let categoriasSeleccionadas = [
        ...document.querySelectorAll("input[type='checkbox']:checked")
    ].map(cb => cb.value);

    let eventosFiltrados = eventosBase.filter(evento => {

        let coincideTexto =
            evento.nombre.toLowerCase().includes(texto);

        let coincideCategoria =
            categoriasSeleccionadas.length === 0 ||
            categoriasSeleccionadas.includes(evento.categoria);

        return coincideTexto && coincideCategoria;
    });

    contenedor.innerHTML =
        eventosFiltrados.map(crearCard).join("");
}

buscador.addEventListener("input", renderizar);

document.addEventListener("change", renderizar);

renderizar();
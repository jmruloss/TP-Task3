const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("search");
const checkboxContainer = document.getElementById("checkboxContainer");

const categorias = [...new Set(data.evento.map(e => e.categoria))];

checkboxContainer.innerHTML = categorias.map(cat => `
<label class="me-3">
    <input type="checkbox" value="${cat}">
    ${cat}
</label>
`).join("");

function crearCard(evento){
    return `
    <div class="col-md-4">
        <div class="card h-100">
            <img src="${evento.imagen}" class="card-img-top">
            <div class="card-body">
                <h5>${evento.nombre}</h5>
                <p>${evento.descripcion || "Sin descripción"}</p>
                <p><strong>Fecha:</strong> ${evento.dato}</p>
                <p><strong>Precio:</strong> $${evento.precio}</p>
                <a href="detalle.html?id=${evento.id}" class="btn btn-primary">
                    Detalles
                </a>
            </div>
        </div>
    </div>
    `;
}

function renderizar(){

    let texto = buscador.value.toLowerCase();

    let categoriasSeleccionadas =
    [...document.querySelectorAll("input[type='checkbox']:checked")]
    .map(cb => cb.value);

    let eventosFiltrados = data.evento.filter(evento => {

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
const formulario = document.getElementById("formReserva");
const listaReservas = document.getElementById("listaReservas");

/* MOSTRAR RESERVAS */
window.addEventListener("DOMContentLoaded", mostrarReservas);

/* GUARDAR RESERVA */
formulario.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    const correo = document.getElementById("correo").value;

    const producto = document.getElementById("producto").value;

    const cantidad = document.getElementById("cantidad").value;

    const reserva = {
        nombre,
        correo,
        producto,
        cantidad
    };

    const reservas =
    JSON.parse(localStorage.getItem("reservas")) || [];

    reservas.push(reserva);

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    formulario.reset();

    mostrarReservas();

    alert("Reserva guardada correctamente");
});

/* MOSTRAR EN PANTALLA */
function mostrarReservas(){

    listaReservas.innerHTML = "";

    const reservas =
    JSON.parse(localStorage.getItem("reservas")) || [];

    reservas.forEach((reserva) => {

        listaReservas.innerHTML += `

        <div class="col-md-4">

            <div class="reserva-card">

                <h5>${reserva.nombre}</h5>

                <p>
                    <strong>Correo:</strong>
                    ${reserva.correo}
                </p>

                <p>
                    <strong>Producto:</strong>
                    ${reserva.producto}
                </p>

                <p>
                    <strong>Cantidad:</strong>
                    ${reserva.cantidad}
                </p>

            </div>

        </div>

        `;
    });
}
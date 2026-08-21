function buscarCliente(id) {
    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const clientes = {
                "C001": {
                    id: "C001",
                    nombre: "Ana García",
                    membresia: "gold",
                    activo: true
                },

                "C002": {
                    id: "C002",
                    nombre: "Luis Torres",
                    membresia: "normal",
                    activo: false
                },

                "C003": {
                    id: "C003",
                    nombre: "María López",
                    membresia: "gold",
                    activo: true
                }
            };

            const cliente = clientes[id];

            if (!cliente) {
                reject(new Error(`Cliente "${id}" no encontrado en el sistema.`));

            } else if (!cliente.activo) {
                reject(new Error(`Cliente "${cliente.nombre}" está inactivo.`));

            } else {
                resolve(cliente);
            }

        }, 800);
    });
}


function calcularDescuento(cliente) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            let descuento;

            if (cliente.membresia === "gold") {
                descuento = 0.20;
            } else {
                descuento = 0;
            }

            console.log(
                `Cliente: ${cliente.nombre} | Membresía: ${cliente.membresia} | Descuento: ${descuento * 100}%`
            );

            resolve({
                cliente: cliente,
                descuento: descuento
            });

        }, 500);
    });
}


function procesarPago(datos) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            const monto = 1000000;
            const valorDescuento = monto * datos.descuento;
            const total = monto - valorDescuento;

            const limite = 2000000;

            if (monto > limite) {

                reject(new Error("El monto supera el límite permitido."));

            } else {

                console.log("Procesando pago...");

                resolve({
                    cliente: datos.cliente.nombre,
                    montoOriginal: monto,
                    descuento: valorDescuento,
                    total: total,
                    mensaje: "Pago procesado correctamente"
                });
            }

        }, 3000);
    });
}


buscarCliente("C999")

    .then((cliente) => {

        console.log(`Cliente encontrado, bienvenido ${cliente.nombre}`);

        return calcularDescuento(cliente);

    })

    .then((datos) => {

        console.log("Calculando el descuento");

        return new Promise((resolve) => {

            setTimeout(() => {

                resolve(procesarPago(datos));

            }, 2000);

        });

    })

    .then((resultado) => {

        console.log("Resultado del pago");
        console.log(resultado);

    })

    .catch((error) => {

        console.log("Error");
        console.error(error.message);

    });
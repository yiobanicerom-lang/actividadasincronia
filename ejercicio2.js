function cargarProductos() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fallo = Math.random() < 0.3;
      if (fallo) {
        reject(new Error('No se pudieron cargar los productos'));
      } else {
        resolve([
          { id: 1, nombre: 'Laptop', precio: 2500000 },
          { id: 2, nombre: 'Mouse', precio: 80000 }
        ]);
      }
    }, 1000);
  });
}

function cargarClientes() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fallo = Math.random() < 0.2;
      if (fallo) {
        reject(new Error('Error al cargar la base de clientes'));
      } else {
        resolve([
          { id: 'C001', nombre: 'Ana García' },
          { id: 'C003', nombre: 'Maria López' }
        ]);
      }
    }, 600);
  });
}

function cargarConfiguracion() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fallo = Math.random() < 0.1;
      if (fallo) {
        reject(new Error('No se pudo cargar la configuración'));
      } else {
        resolve({ 
          moneda: 'COP', 
          limiteTransaccion: 20000000,
          iva: 0.19 
        });
      }
    }, 400);
  });
}

async function inicializarApp() {
  console.log('Iniciando StoreApp...');
  
  const resultados = await Promise.allSettled([
    cargarProductos(),
    cargarClientes(),
    cargarConfiguracion()
  ]);

  const [resProductos, resClientes, resConfig] = resultados;

  let productos = [];
  let clientes = [];
  let config = {};

  if (resProductos.status === 'fulfilled') {
    productos = resProductos.value;
    console.log('Productos cargados:', productos.length);
  } else {
    console.error('Error productos:', resProductos.reason.message);
  }

  if (resClientes.status === 'fulfilled') {
    clientes = resClientes.value;
    console.log('Clientes cargados:', clientes.length);
  } else {
    console.error('Error clientes:', resClientes.reason.message);
  }

  if (resConfig.status === 'fulfilled') {
    config = resConfig.value;
    console.log('Configuración cargada:', config);
  } else {
    console.error('Error configuración:', resConfig.reason.message);
  }

  console.log('\n--- StoreApp lista para operar ---');
  console.log(`Estado: ${productos.length} productos, ${clientes.length} clientes`);
  
  return { productos, clientes, config };
}

inicializarApp();
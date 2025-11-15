import React from 'react';
// ¡BORRAMOS 'useState' y 'carritoInicial' de aquí!

// 1. El componente AHORA RECIBE PROPS. Ya no tiene lógica propia.
const Cart = ({ carrito, aumentarCantidad, disminuirCantidad, total, formatearPrecio }) => {

  // 2. ¡BORRAMOS toda la lógica de aquí!
  // const [carrito, setCarrito] = useState(carritoInicial); // BORRADO
  // const calcularTotal = ... // BORRADO
  // const aumentarCantidad = ... // BORRADO
  // const disminuirCantidad = ... // BORRADO

  return (
    <div className="container mt-5 p-4" style={{ backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
      <h2 className="mb-4">Detalles del pedido:</h2>
      
      {/* 3. Usamos el 'carrito' que viene por props */}
      {carrito.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        carrito.map((item) => (
          <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-3">
            <div className="d-flex align-items-center">
              <img src={item.img} alt={item.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '8px' }} />
              <h5 className="mb-0 ms-3 text-capitalize">{item.name}</h5>
            </div>
            <div className="d-flex align-items-center">
              <h5 className="mb-0 text-success me-4">${formatearPrecio(item.price * item.cantidad)}</h5>
              
              {/* 4. Usamos las funciones que vienen por props */}
              <button className="btn btn-danger btn-sm" onClick={() => disminuirCantidad(item.id)}>
                -
              </button>
              <span className="mx-3">{item.cantidad}</span>
              <button className="btn btn-primary btn-sm" onClick={() => aumentarCantidad(item.id)}>
                +
              </button>
            </div>
          </div>
        ))
      )}

      <div className="mt-4 text-end">
        {/* 5. Usamos el 'total' que viene por props */}
        <h3 className="mb-4">Total: ${formatearPrecio(total)}</h3>
        <button className="btn btn-success btn-lg">
          Pagar
        </button>
      </div>
    </div>
  );
};

export default Cart;
import React, { useState } from 'react'; // Importa useState
import Navbar from './components/Navbar';
import Home from './components/Home';
import Footer from './components/Footer';
import Register from './components/Register';
import Login from './components/Login';
import Cart from './components/Cart';

// 1. Traemos el estado inicial del carrito AQUÍ
import { carritoInicial } from './pizzas.js'; 

function App() {
  
  // 2. El estado del carrito VIVE AQUÍ
  const [carrito, setCarrito] = useState(carritoInicial);

  // 3. Todas las funciones VIVEN AQUÍ
  const aumentarCantidad = (id) => {
    const nuevoCarrito = carrito.map((item) =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    );
    setCarrito(nuevoCarrito);
  };

  const disminuirCantidad = (id) => {
    let nuevoCarrito = carrito.map((item) => {
      if (item.id === id) {
        return { ...item, cantidad: item.cantidad - 1 };
      }
      return item;
    });
    nuevoCarrito = nuevoCarrito.filter((item) => item.cantidad > 0);
    setCarrito(nuevoCarrito);
  };

  // 4. La función de calcular total VIVE AQUÍ
  const calcularTotal = () => {
    return carrito.reduce((total, item) => total + item.price * item.cantidad, 0);
  };

  const formatearPrecio = (valor) => valor.toLocaleString('es-CL');

  // 5. Calculamos el total
  const totalCalculado = calcularTotal();

  return (
    <div className="d-flex flex-column min-vh-100">
      
      {/* 6. Pasamos el total y el formateador al Navbar */}
      <Navbar 
        total={totalCalculado} 
        formatearPrecio={formatearPrecio} 
      />

      <main className="flex-grow-1">
        {/* <Home /> */}
        {/* <Register /> */}
        {/* <Login /> */}
        
        {/* 7. Pasamos TODO (estado y funciones) al Carrito */}
        <Cart 
          carrito={carrito}
          aumentarCantidad={aumentarCantidad}
          disminuirCantidad={disminuirCantidad}
          total={totalCalculado}
          formatearPrecio={formatearPrecio}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;
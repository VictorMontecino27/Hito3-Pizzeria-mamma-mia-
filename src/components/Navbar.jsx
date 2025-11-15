import React from 'react';

// 1. Recibe 'total' y 'formatearPrecio' como props
const Navbar = ({ total, formatearPrecio }) => {
  
  // 2. BORRA el total fijo de aquí
  // const total = 25000; // BORRADO
  // const formatearPrecio = ... // BORRADO

  const token = false;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3 sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#">
          🍕 Pizzería Mamma Mia!
        </a>
        <div className="d-flex">
          <ul className="navbar-nav flex-row">
            
            <li className="nav-item">
              <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                <i className="bi bi-house-door me-2"></i>
                <span>Inicio</span>
              </button>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-person-circle me-2"></i>
                    <span>Perfil</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-box-arrow-right me-2"></i>
                    <span>Cerrar Sesión</span>
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    <span>Iniciar Sesión</span>
                  </button>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-person-plus me-2"></i>
                    <span>Registrarse</span>
                  </button>
                </li>
              </>
            )}

            <li className="nav-item">
              <button className="btn btn-success mx-1 d-flex align-items-center">
                <i className="bi bi-cart me-2"></i>
                {/* 3. Usa el total y el formateador de las props */}
                <span>Total: ${formatearPrecio(total)}</span>
              </button>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
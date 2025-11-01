import React from 'react';
// ¡Ya no importamos 'Link'!

const Navbar = () => {
  const total = 25000;
  const token = false;

  const formatPrice = (value) => {
    return value.toLocaleString('es-CL');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3 sticky-top">
      <div className="container">
        {/* Cambiado de <Link> a <a> (o botón si prefieres) */}
        <a className="navbar-brand" href="#">
          🍕 Pizzería Mamma Mia!
        </a>
        <div className="d-flex">
          <ul className="navbar-nav flex-row">
            
            <li className="nav-item">
              {/* Cambiado de <Link> a <button> */}
              <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                <i className="bi bi-house-door me-2"></i>
                <span>Home</span>
              </button>
            </li>

            {token ? (
              <>
                {/* ... (estos ya eran botones) ... */}
              </>
            ) : (
              <>
                <li className="nav-item">
                  {/* Cambiado de <Link> a <button> */}
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-box-arrow-in-right me-2"></i>
                    <span>Login</span>
                  </button>
                </li>
                <li className="nav-item">
                  {/* Cambiado de <Link> a <button> */}
                  <button className="btn btn-outline-light mx-1 d-flex align-items-center">
                    <i className="bi bi-person-plus me-2"></i>
                    <span>Register</span>
                  </button>
                </li>
              </>
            )}

            <li className="nav-item">
              <button className="btn btn-success mx-1 d-flex align-items-center">
                <i className="bi bi-cart me-2"></i>
                <span>Total: ${formatPrice(total)}</span>
              </button>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
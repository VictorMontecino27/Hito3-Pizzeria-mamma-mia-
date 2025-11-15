import React, { useState } from 'react';

const Register = () => {
  // 1. Usamos useState para "recordar" lo que el usuario escribe
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmarPassword, setConfirmarPassword] = useState(''); // Variable traducida

  // 2. Esta función se ejecuta cuando se envía (submit) el formulario
  const handleSubmit = (e) => {
    // e.preventDefault() evita que la página se recargue
    e.preventDefault();

    // 3. VALIDACIONES
    // Validación 1: Campos obligatorios
    if (!email || !password || !confirmarPassword) {
      alert('Todos los campos son obligatorios');
      return;
    }
    // Validación 2: Password de al menos 6 caracteres
    if (password.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    // Validación 3: Passwords deben ser iguales
    if (password !== confirmarPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }

    // 4. Mensaje de éxito si todo está bien
    alert('¡Registro exitoso!');
    // Limpiamos el formulario
    setEmail('');
    setPassword('');
    setConfirmarPassword('');
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h2 className="text-center mb-4">Registro</h2>
      {/* 5. El evento onSubmit llama a nuestra función handleSubmit */}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="tu@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Confirmar Contraseña</label>
          <input
            type="password"
            className="form-control"
            placeholder="Repite tu contraseña"
            value={confirmarPassword} // Variable traducida
            onChange={(e) => setConfirmarPassword(e.target.value)} // Variable traducida
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Registrarse
        </button>
      </form>
    </div>
  );
};

export default Register;
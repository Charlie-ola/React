import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../styles/style.css';

function RegisterPage() {
  const [nombre, setNombre] = useState('');
  const [cedula, setCedula] = useState('');
  const navigate = useNavigate();

  const registrarUsuario = () => {
    if (nombre && cedula) {
      localStorage.setItem('usuarioNombre', nombre);
      toast.success('✅ Registro exitoso! Redirigiendo...');
      setTimeout(() => navigate('/'), 1500);
    } else {
      toast.warning('Por favor complete todos los campos');
    }
  };

  return (
    <div className="page-center">
      <div className="card register-card">
        <div className="icon-header">
          <i className="fas fa-user-circle"></i>
        </div>
        <h2 className="title-black">Crear Cuenta</h2>
        <p className="subtitle-gray">Regístrate para comenzar</p>

        <div className="input-with-icon">
          <i className="fas fa-user"></i>
          <input 
            type="text" 
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Nombre Completo"
          />
        </div>
        <div className="input-with-icon">
          <i className="fas fa-id-card"></i>
          <input 
            type="text" 
            value={cedula}
            onChange={(e) => setCedula(e.target.value)}
            placeholder="Cedula"
          />
        </div>
        <div className="input-with-icon">
          <i className="fas fa-envelope"></i>
          <input type="email" placeholder="Correo Electrónico" />
        </div>
        <div className="input-with-icon">
          <i className="fas fa-lock"></i>
          <input type="password" placeholder="Confirmar Contraseña" />
        </div>

        <button className="btn-green" onClick={registrarUsuario}>
          Registrarse
        </button>

        <div className="footer-links">
          <a href="/" className="link-blue-flat" onClick={(e) => {e.preventDefault(); navigate('/')}}>
            ¿Ya tienes una cuenta? Inicia Sesión
          </a>
        </div>
      </div>
    </div>
  );
}

export default RegisterPage;

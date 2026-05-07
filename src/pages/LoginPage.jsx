import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../styles/style.css';

function LoginPage() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const navigate = useNavigate();

  const manejarLogin = () => {
    if (usuario && contrasena) {
      localStorage.setItem('usuarioNombre', usuario);
      toast.success('¡Bienvenido! Iniciando sesión...');
      setTimeout(() => navigate('/home'), 1000);
    } else {
      toast.error('Por favor ingrese usuario y contraseña');
    }
  };

  return (
    <div className="page-center">
      <div className="card login-card">
        <h2 className="title-white">Iniciar Sesión</h2>
        
        <input 
          type="text" 
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
          className="input-simple" 
          placeholder="Usuario (cedula)"
        />
        
        <input 
          type="password" 
          value={contrasena}
          onChange={(e) => setContrasena(e.target.value)}
          className="input-simple" 
          placeholder="Contraseña"
        />
        
        <button className="btn-blue" onClick={manejarLogin}>
          Iniciar Sesión
        </button>
        
        <div className="footer-links">
          <a href="#" className="link-blue-light">¿Olvidaste tu contraseña?</a>
          <p>¿No tienes una cuenta? <a href="/registro" className="link-green-bold" onClick={(e) => {e.preventDefault(); navigate('/registro')}}>Regístrate</a></p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;

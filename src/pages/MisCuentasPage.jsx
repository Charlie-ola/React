import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { getCuentas } from '../utils/cuentasUtils';
import '../styles/style.css';
import '../styles/cuentas.css';

function MisCuentasPage() {
  const [nombre, setNombre] = useState('Usuario');
  const [cuentas, setCuentas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const nombreUsuario = localStorage.getItem('usuarioNombre') || 'Usuario';
    setNombre(nombreUsuario);
    
    const cuentasData = getCuentas();
    setCuentas(cuentasData);
  }, []);

  const getTotalSaldo = () => {
    return cuentas.reduce((total, cuenta) => total + cuenta.saldo, 0);
  };

  return (
    <div className="app-container">
      <Header userName={nombre} />

      <section className="main-title">
        <h1>Mis Cuentas</h1>
        <div className="title-underline"></div>
        <div className="total-saldo-banner">
          <span className="total-label">Saldo Total:</span>
          <span className="total-amount">${getTotalSaldo().toLocaleString('es-CO')}</span>
        </div>
      </section>

      <main className="cuentas-container">
        <div className="cuentas-grid">
          {cuentas.map((cuenta) => (
            <div 
              key={cuenta.id} 
              className="cuenta-card"
              style={{ borderLeftColor: cuenta.color }}
            >
              <div className="cuenta-header">
                <span className="cuenta-icono">{cuenta.icono}</span>
                <div className="cuenta-info">
                  <h3>{cuenta.nombre}</h3>
                  <p className="cuenta-tipo">{cuenta.tipo.toUpperCase()}</p>
                </div>
              </div>
              
              <div className="cuenta-saldo">
                <span className="saldo-label">Saldo disponible</span>
                <span className="saldo-amount" style={{ color: cuenta.color }}>
                  ${cuenta.saldo.toLocaleString('es-CO')}
                </span>
              </div>

              <div className="cuenta-numero">
                <span>No. {cuenta.numero}</span>
              </div>

              <div className="cuenta-actions">
                <button 
                  className="btn-cuenta-action"
                  onClick={() => navigate(`/transacciones?cuenta=${cuenta.id}`)}
                >
                  📊 Ver Movimientos
                </button>
                <button 
                  className="btn-cuenta-action"
                  onClick={() => navigate('/transferir')}
                >
                  🔄 Transferir
                </button>
              </div>
            </div>
          ))}
        </div>

        <button 
          className="btn-secondary" 
          onClick={() => navigate('/home')}
          style={{ marginTop: '30px', width: '100%', maxWidth: '400px' }}
        >
          ← Volver al Home
        </button>
      </main>
    </div>
  );
}

export default MisCuentasPage;

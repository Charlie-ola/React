import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { getCuentas, getTotalSaldo } from '../utils/cuentasUtils';
import '../styles/style.css';

function HomePage() {
  const [nombre, setNombre] = useState('XXXXXXXX');
  const [cuentas, setCuentas] = useState([]);
  const [isHidden, setIsHidden] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const nombreUsuario = localStorage.getItem('usuarioNombre') || 'Usuario';
    const cuentasData = getCuentas();
    
    setNombre(nombreUsuario);
    setCuentas(cuentasData);
  }, []);

  const mostrarOcultarSaldo = () => {
    setIsHidden(!isHidden);
  };

  const cerrarSesion = () => {
    navigate('/');
  };

  const saldoTotal = getTotalSaldo();

  return (
    <div className="app-container">
      <Header userName={nombre} />

      <section className="main-title">
        <h1>Home</h1>
        <div className="title-underline"></div>
        <h2>Bienvenido, <span>{nombre}</span></h2>
      </section>

      <main className="dashboard-grid">
        <div className="left-panel">
          <div className="balance-card">
            <p className="label">Saldo Total</p>
            <div className="balance-row">
              <span className="amount">
                {isHidden ? '****,***' : `$${saldoTotal.toLocaleString('es-CO')}`}
              </span>
              <span className="icon-eye" onClick={mostrarOcultarSaldo} style={{cursor:'pointer'}}>
                {isHidden ? '👁️' : '👁️‍🗨️'}
              </span>
            </div>
            <p className="account-info">{cuentas.length} cuenta{cuentas.length !== 1 ? 's' : ''} activa{cuentas.length !== 1 ? 's' : ''}</p>
          </div>

          <div className="cuentas-resumen">
            <h3>Mis Cuentas</h3>
            {cuentas.slice(0, 3).map((cuenta) => (
              <div key={cuenta.id} className="cuenta-mini-card">
                <div className="cuenta-mini-info">
                  <span className="cuenta-mini-icono">{cuenta.icono}</span>
                  <div>
                    <p className="cuenta-mini-nombre">{cuenta.nombre}</p>
                    <small className="cuenta-mini-numero">{cuenta.numero}</small>
                  </div>
                </div>
                <span className="cuenta-mini-saldo" style={{ color: cuenta.color }}>
                  ${cuenta.saldo.toLocaleString('es-CO')}
                </span>
              </div>
            ))}
            <button className="btn-secondary" onClick={() => navigate('/cuentas')}>
              Ver Todas las Cuentas
            </button>
          </div>

          <div className="transactions-container">
            <h3>Transacciones Recientes</h3>
            <div className="transaction-item">
              <div className="trans-left">
                <span className="trans-icon">👤</span>
                <div className="trans-details">
                  <p className="name">John Doe</p>
                  <p className="date">Oct 25</p>
                </div>
              </div>
              <span className="trans-amount positive">+$200.000</span>
            </div>

            <button className="btn-secondary" onClick={() => navigate('/transacciones')}>
              Ver todas las Transacciones
            </button>
          </div>
        </div>

        <div className="right-panel">
          <h3 className="actions-title">Acciones rápidas</h3>
          <div className="actions-list">
            <div className="action-card" onClick={() => navigate('/consignar')} style={{cursor:'pointer'}}>
              <span className="action-icon">↑</span>
              <span className="action-label">Consignar</span>
            </div>
            <div className="action-card" onClick={() => navigate('/retirar')} style={{cursor:'pointer'}}>
              <span className="action-icon">↓</span>
              <span className="action-label">Retirar</span>
            </div>
            <div className="action-card" onClick={() => navigate('/transferir')} style={{cursor:'pointer'}}>
              <span className="action-icon">🔄</span>
              <span className="action-label">Transferir</span>
            </div>
            <div className="action-card" onClick={() => navigate('/cuentas')} style={{cursor:'pointer'}}>
              <span className="action-icon">🏦</span>
              <span className="action-label">Mis Cuentas</span>
            </div>
          </div>
          <button className="btn-secondary" onClick={cerrarSesion} style={{marginTop: '20px', width: '100%'}}>
            Cerrar Sesión
          </button>
        </div>
      </main>
    </div>
  );
}

export default HomePage;

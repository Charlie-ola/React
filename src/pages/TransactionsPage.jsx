import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import '../styles/style.css';

function TransactionsPage() {
  const [nombre, setNombre] = useState('XXXXXXXX');
  const [transacciones, setTransacciones] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const nombreUsuario = localStorage.getItem('usuarioNombre') || 'Usuario';
    const trans = JSON.parse(localStorage.getItem('misTransacciones')) || [];
    
    setNombre(nombreUsuario);
    setTransacciones(trans);
  }, []);

  return (
    <div className="app-container">
      <Header userName={nombre} />

      <section className="main-title">
        <h2>Bienvenido, <span>{nombre}</span></h2>
        <h1 className="trans-title">Transacciones</h1>
        <div className="title-underline-blue"></div>
      </section>

      <main className="transactions-list-container">
        <h3>Todas las Transacciones</h3>
        <div className="transactions-full-list">
          {transacciones.length === 0 ? (
            <p style={{textAlign:'center', padding:'20px'}}>
              No hay movimientos registrados.
            </p>
          ) : (
            transacciones.map((t, index) => (
              <div 
                key={index}
                className="transaction-item-enhanced" 
                style={{
                  display:'flex', 
                  justifyContent:'space-between', 
                  alignItems: 'center',
                  padding:'20px', 
                  borderBottom:'1px solid #eee',
                  backgroundColor: index % 2 === 0 ? '#fff' : '#f9f9f9'
                }}
              >
                <div style={{flex: 1}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px'}}>
                    <span style={{
                      fontSize: '24px',
                      filter: t.tipo === 'positive' ? 'grayscale(0)' : 'grayscale(0)'
                    }}>
                      {t.operacion === 'Consignar' ? '💵' : 
                       t.operacion === 'Retirar' ? '🏧' : 
                       t.operacion === 'Transferir' ? '🔄' : '💰'}
                    </span>
                    <div>
                      <strong style={{fontSize: '16px', color: '#333'}}>{t.detalle}</strong>
                      <div style={{display: 'flex', gap: '15px', marginTop: '4px'}}>
                        <small style={{color:'#666', fontSize: '13px'}}>
                          📅 {t.fecha}
                        </small>
                        {t.operacion && (
                          <small style={{
                            color:'#1A73E8', 
                            fontSize: '13px',
                            fontWeight: '600'
                          }}>
                            {t.operacion}
                          </small>
                        )}
                        {t.cuenta && (
                          <small style={{color:'#666', fontSize: '13px'}}>
                            🏦 {t.cuenta}
                          </small>
                        )}
                        {t.cuentaDestino && (
                          <small style={{color:'#666', fontSize: '13px'}}>
                            ➡️ {t.cuentaDestino}
                          </small>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <span style={{
                  fontWeight:'bold', 
                  fontSize: '18px',
                  color: t.tipo === 'positive' ? '#28a745' : '#dc3545'
                }}>
                  {t.monto}
                </span>
              </div>
            ))
          )}
        </div>
        
        <button className="btn-secondary" onClick={() => navigate('/home')} style={{marginTop: '20px'}}>
          Volver al Home
        </button>
      </main>
    </div>
  );
}

export default TransactionsPage;

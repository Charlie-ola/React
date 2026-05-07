import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/ConfirmModal';
import { getCuentas, updateCuentaSaldo, getCuentaById } from '../utils/cuentasUtils';
import '../styles/style.css';

function WithdrawPage() {
  const [nombre, setNombre] = useState('XXXXXXXX');
  const [cuentas, setCuentas] = useState([]);
  const [cuentaSeleccionada, setCuentaSeleccionada] = useState('');
  const [cuenta, setCuenta] = useState('');
  const [cantidad, setCantidad] = useState('');
  const [abrirModal, setAbrirModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const nombreUsuario = localStorage.getItem('usuarioNombre') || 'Usuario';
    setNombre(nombreUsuario);
    
    const cuentasData = getCuentas();
    setCuentas(cuentasData);
    if (cuentasData.length > 0) {
      setCuentaSeleccionada(cuentasData[0].id.toString());
    }
  }, []);

  const submitForm = (e) => {
    e.preventDefault();
    const valor = parseFloat(cantidad);
    const cuentaId = parseInt(cuentaSeleccionada);
    const cuentaActual = getCuentaById(cuentaId);

    if (valor > 0 && valor <= cuentaActual.saldo) {
      setAbrirModal(true);
    } else if (valor > cuentaActual.saldo) {
      toast.error('❌ Saldo insuficiente en esta cuenta');
    } else {
      toast.error('❌ Monto inválido');
    }
  };

  const confirmarRetiro = () => {
    const valor = parseFloat(cantidad);
    const cuentaId = parseInt(cuentaSeleccionada);
    const cuentaActual = getCuentaById(cuentaId);

    const nuevoSaldo = cuentaActual.saldo - valor;
    updateCuentaSaldo(cuentaId, nuevoSaldo);

    let transacciones = JSON.parse(localStorage.getItem('misTransacciones')) || [];
    const nuevaTrans = {
      tipo: 'negative',
      monto: `-$${valor.toLocaleString()}`,
      detalle: 'Retiro en Cajero',
      operacion: 'Retirar',
      cuentaId: cuentaId,
      cuenta: cuentaActual.nombre,
      fecha: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
    };
    transacciones.unshift(nuevaTrans);
    localStorage.setItem('misTransacciones', JSON.stringify(transacciones));

    toast.success('✅ Retiro exitoso!');
    setAbrirModal(false);
    setTimeout(() => navigate('/home'), 1500);
  };

  return (
    <div className="app-container">
      <header className="main-header">
        <div className="header-left">
          <h1 className="brand-logo" style={{cursor:'pointer'}} onClick={() => navigate('/home')}>
            Banco mi Plata
          </h1>
          <nav className="nav-menu">
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/home')}}>Home</a>
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/consignar')}}>Consignar</a>
            <a href="#" className="active">Retirar</a>
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/transferir')}}>Depositar</a>
          </nav>
        </div>
        <div className="header-right">
          <span className="icon-bell">🔔</span>
          <div className="user-info">
            <span className="icon-user">👤</span>
            <span className="user-name">{nombre}</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="withdraw-card">
          <div className="card-header">
            <span className="icon-header">🎟️</span>
            <h2>Retirar Dinero</h2>
          </div>

          <form className="withdraw-form" onSubmit={submitForm}>
            <div className="form-group">
              <label htmlFor="cuentaSelect">Seleccionar Cuenta</label>
              <select 
                id="cuentaSelect"
                value={cuentaSeleccionada}
                onChange={(e) => setCuentaSeleccionada(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '6px',
                  border: '1px solid #ccc',
                  fontSize: '15px'
                }}
              >
                {cuentas.map((cuenta) => (
                  <option key={cuenta.id} value={cuenta.id}>
                    {cuenta.icono} {cuenta.nombre} - ${cuenta.saldo.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="amount">Monto a Retirar</label>
              <div className="input-wrapper">
                <input 
                  type="text" 
                  id="amount"
                  value={cantidad}
                  onChange={(e) => setCantidad(e.target.value)}
                  placeholder="Ingrese el monto"
                />
                <span className="inner-icon">💰</span>
              </div>
            </div>

            <button type="submit" className="btn-withdraw">
              <span className="btn-icon">📥</span> Retirar
            </button>
          </form>

          <p className="form-footer-text">
            Asegúrese de que la información sea correcta antes de confirmar.
          </p>
        </div>
      </main>

      <ConfirmModal 
        isOpen={abrirModal}
        onClose={() => setAbrirModal(false)}
        onConfirm={confirmarRetiro}
        title="Confirmar Retiro"
        message={`¿Estás seguro de retirar $${parseFloat(cantidad || 0).toLocaleString()} de ${cuentaSeleccionada ? getCuentaById(parseInt(cuentaSeleccionada))?.nombre : 'la cuenta seleccionada'}?`}
        confirmText="Sí, Retirar"
        cancelText="Cancelar"
      />
    </div>
  );
}

export default WithdrawPage;

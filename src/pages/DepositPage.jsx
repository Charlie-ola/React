import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/ConfirmModal';
import { getCuentas, updateCuentaSaldo, getCuentaById } from '../utils/cuentasUtils';
import '../styles/style.css';

function DepositPage() {
  const [nombre, setNombre] = useState('XXXXXXXX');
  const [cuentas, setCuentas] = useState([]);
  const [cuentaSeleccionada, setCuentaSeleccionada] = useState('');
  const [numeroCuenta, setNumeroCuenta] = useState('');
  const [monto, setMonto] = useState('');
  const [mostrarModal, setMostrarModal] = useState(false);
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

  const enviarFormulario = (e) => {
    e.preventDefault();
    const valor = parseFloat(monto);
    
    if (valor > 0) {
      setMostrarModal(true);
    } else {
      toast.error('❌ Ingrese un monto válido');
    }
  };

  const confirmarDeposito = () => {
    const valor = parseFloat(monto);
    const cuentaId = parseInt(cuentaSeleccionada);
    const cuenta = getCuentaById(cuentaId);
    
    const nuevoSaldo = cuenta.saldo + valor;
    updateCuentaSaldo(cuentaId, nuevoSaldo);
    let transacciones = JSON.parse(localStorage.getItem('misTransacciones')) || [];
    const nuevaTrans = {
      tipo: 'positive',
      monto: `+$${valor.toLocaleString()}`,
      detalle: 'Consignación realizada',
      operacion: 'Consignar',
      cuentaId: cuentaId,
      cuenta: cuenta.nombre,
      fecha: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
    };
    transacciones.unshift(nuevaTrans);
    localStorage.setItem('misTransacciones', JSON.stringify(transacciones));

    toast.success('✅ Consignación exitosa!');
    setMostrarModal(false);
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
            <a href="#" className="active">Consignar</a>
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/retirar')}}>Retirar</a>
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/transferir')}}>Depositar</a>
          </nav>
        </div>
        <div className="header-right">
          <div className="icon-bell">🔔</div>
          <div className="user-info">
            <div className="icon-user">👤</div>
            <span className="user-name">{nombre}</span>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="consign-card">
          <div className="card-header">
            <span className="icon-money">💵</span>
            <h2>Consignar Dinero</h2>
          </div>

          <form className="consign-form" onSubmit={enviarFormulario}>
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
              <label htmlFor="amount">Monto a Consignar</label>
              <input 
                type="text" 
                id="amount"
                value={monto}
                onChange={(e) => setMonto(e.target.value)}
                placeholder="Ingrese el monto"
              />
            </div>

            <button type="submit" className="btn-consign">Consignar</button>
          </form>

          <p className="form-footer-text">
            Asegúrese de que la información sea correcta antes de confirmar.
          </p>
        </div>
      </main>

      <ConfirmModal 
        isOpen={mostrarModal}
        onClose={() => setMostrarModal(false)}
        onConfirm={confirmarDeposito}
        title="Confirmar Consignación"
        message={`¿Estás seguro de consignar $${parseFloat(monto || 0).toLocaleString()} a ${cuentaSeleccionada ? getCuentaById(parseInt(cuentaSeleccionada))?.nombre : 'la cuenta seleccionada'}?`}
        confirmText="Sí, Consignar"
        cancelText="Cancelar"
      />
    </div>
  );
}

export default DepositPage;

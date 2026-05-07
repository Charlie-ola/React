import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ConfirmModal from '../components/ConfirmModal';
import { getCuentas, updateCuentaSaldo, getCuentaById } from '../utils/cuentasUtils';
import '../styles/style.css';

function TransferPage() {
  const [nombre, setNombre] = useState('XXXXXXXX');
  const [cuentas, setCuentas] = useState([]);
  const [cuentaSeleccionada, setCuentaSeleccionada] = useState('');
  const [cuentaDestino, setCuentaDestino] = useState('');
  const [montoTransferir, setMontoTransferir] = useState('');
  const [modalAbierto, setModalAbierto] = useState(false);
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

  const enviarForm = (e) => {
    e.preventDefault();
    const valor = parseFloat(montoTransferir);
    const cuentaId = parseInt(cuentaSeleccionada);
    const miCuenta = getCuentaById(cuentaId);

    if (valor > 0 && valor <= miCuenta.saldo && cuentaDestino !== '') {
      setModalAbierto(true);
    } else if (!cuentaDestino) {
      toast.error('Ingrese la cuenta destinataria');
    } else if (valor > miCuenta.saldo) {
      toast.error('Saldo insuficiente en esta cuenta');
    } else {
      toast.error('Verifique los datos de la cuenta');
    }
  };

  const confirmarTransferencia = () => {
    const valor = parseFloat(montoTransferir);
    const cuentaId = parseInt(cuentaSeleccionada);
    const miCuenta = getCuentaById(cuentaId);

    const nuevoSaldo = miCuenta.saldo - valor;
    updateCuentaSaldo(cuentaId, nuevoSaldo);

    let transacciones = JSON.parse(localStorage.getItem('misTransacciones')) || [];
    const nuevaTrans = {
      tipo: 'negative',
      monto: `-$${valor.toLocaleString()}`,
      detalle: `Transferencia a ${cuentaDestino}`,
      operacion: 'Transferir',
      cuentaId: cuentaId,
      cuenta: miCuenta.nombre,
      cuentaDestino: cuentaDestino,
      fecha: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short' })
    };
    transacciones.unshift(nuevaTrans);
    localStorage.setItem('misTransacciones', JSON.stringify(transacciones));

    toast.success('✅ Transferencia realizada!');
    setModalAbierto(false);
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
            <a href="#" onClick={(e) => {e.preventDefault(); navigate('/retirar')}}>Retirar</a>
            <a href="#" className="active">Transferir</a>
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
        <div className="consign-card">
          <div className="card-header">
            <span className="icon-header">🔄</span>
            <h2>Transferir Dinero</h2>
          </div>

          <form className="consign-form" onSubmit={enviarForm}>
            <div className="form-group">
              <label htmlFor="cuentaSelect">Transferir desde</label>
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
              <label htmlFor="destAccount">Número de Cuenta Destinataria</label>
              <input 
                type="text" 
                id="destAccount"
                value={cuentaDestino}
                onChange={(e) => setCuentaDestino(e.target.value)}
                placeholder="Ingrese el número de cuenta"
              />
            </div>

            <div className="form-group">
              <label htmlFor="amount">Monto a Transferir</label>
              <input 
                type="text" 
                id="amount"
                value={montoTransferir}
                onChange={(e) => setMontoTransferir(e.target.value)}
                placeholder="Ingrese el monto"
              />
            </div>

            <button type="submit" className="btn-consign">
              <span className="btn-icon">🔄</span> Transferir
            </button>
          </form>

          <p className="form-footer-text">
            Asegúrese de que la información sea correcta antes de confirmar.
          </p>
        </div>
      </main>

      <ConfirmModal 
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        onConfirm={confirmarTransferencia}
        title="Confirmar Transferencia"
        message={`¿Estás seguro de transferir $${parseFloat(montoTransferir || 0).toLocaleString()} desde ${cuentaSeleccionada ? getCuentaById(parseInt(cuentaSeleccionada))?.nombre : 'la cuenta seleccionada'} a la cuenta ${cuentaDestino}?`}
        confirmText="Sí, Transferir"
        cancelText="Cancelar"
      />
    </div>
  );
}

export default TransferPage;

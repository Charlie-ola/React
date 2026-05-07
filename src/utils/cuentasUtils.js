
export const getCuentas = () => {
  const cuentas = localStorage.getItem('cuentas');
  return cuentas ? JSON.parse(cuentas) : [];
};

export const setCuentas = (cuentas) => {
  localStorage.setItem('cuentas', JSON.stringify(cuentas));
};

export const getCuentaById = (id) => {
  const cuentas = getCuentas();
  return cuentas.find(c => c.id === id);
};

export const updateCuentaSaldo = (cuentaId, nuevoSaldo) => {
  const cuentas = getCuentas();
  const index = cuentas.findIndex(c => c.id === cuentaId);
  if (index !== -1) {
    cuentas[index].saldo = nuevoSaldo;
    setCuentas(cuentas);
  }
};

export const getTotalSaldo = () => {
  const cuentas = getCuentas();
  return cuentas.reduce((total, cuenta) => total + cuenta.saldo, 0);
};

export const inicializarCuentas = () => {
  const cuentas = getCuentas();
  if (cuentas.length === 0) {
    const cuentasIniciales = [
      {
        id: 1,
        nombre: "Cuenta de Ahorros",
        tipo: "ahorros",
        saldo: 1000000,
        numero: "4532-1678-1234",
        color: "#4CAF50",
        icono: "💰"
      },
      {
        id: 2,
        nombre: "Cuenta Corriente",
        tipo: "corriente",
        saldo: 500000,
        numero: "4532-1678-5678",
        color: "#2196F3",
        icono: "💳"
      }
    ];
    setCuentas(cuentasIniciales);
  }
};

export const getTransaccionesByCuenta = (cuentaId) => {
  const transacciones = JSON.parse(localStorage.getItem('misTransacciones')) || [];
  return transacciones.filter(t => t.cuentaId === cuentaId);
};

// Módulo de persistencia: lectura y escritura en localStorage con JSON
// Centraliza todas las operaciones de almacenamiento para mantener consistencia
// en la estructura de datos a través de toda la aplicación.

const Storage = {

  // Retorna todos los usuarios registrados como array
  getUsuarios() {
    return JSON.parse(localStorage.getItem('acme_usuarios') || '[]');
  },

  // Guarda el array completo de usuarios reemplazando el anterior
  saveUsuarios(usuarios) {
    localStorage.setItem('acme_usuarios', JSON.stringify(usuarios));
  },

  // Busca un usuario por tipo + número de identificación; retorna el objeto o null
  findUsuario(tipoId, numId) {
    return this.getUsuarios().find(
      u => u.tipoId === tipoId && u.numId === numId
    ) || null;
  },

  // Agrega un nuevo usuario al listado persistido
  addUsuario(usuario) {
    const usuarios = this.getUsuarios();
    usuarios.push(usuario);
    this.saveUsuarios(usuarios);
  },

  // Reemplaza el usuario que coincida con tipoId + numId por el objeto actualizado
  updateUsuario(usuarioActualizado) {
    const usuarios = this.getUsuarios().map(u =>
      u.tipoId === usuarioActualizado.tipoId && u.numId === usuarioActualizado.numId
        ? usuarioActualizado
        : u
    );
    this.saveUsuarios(usuarios);
  },

  // Retorna el objeto del usuario actualmente en sesión (o null si no hay sesión)
  getSession() {
    return JSON.parse(sessionStorage.getItem('acme_session') || 'null');
  },

  // Inicia sesión guardando el usuario en sessionStorage (se borra al cerrar pestaña)
  setSession(usuario) {
    sessionStorage.setItem('acme_session', JSON.stringify(usuario));
  },

  // Elimina la sesión activa
  clearSession() {
    sessionStorage.removeItem('acme_session');
  },

  // Retorna todas las transacciones del usuario identificado por numeroCuenta
  getTransacciones(numeroCuenta) {
    return JSON.parse(localStorage.getItem(`acme_tx_${numeroCuenta}`) || '[]');
  },

  // Agrega una transacción al historial de la cuenta y actualiza el saldo del usuario
  addTransaccion(numeroCuenta, transaccion) {
    const txs = this.getTransacciones(numeroCuenta);
    txs.push(transaccion);
    localStorage.setItem(`acme_tx_${numeroCuenta}`, JSON.stringify(txs));
  },

  // Genera un número de cuenta bancaria aleatorio de 10 dígitos
  generarNumeroCuenta() {
    return '3' + Math.floor(Math.random() * 900000000 + 100000000).toString();
  },

  // Genera un número de referencia de transacción de 8 dígitos
  generarReferencia() {
    return 'REF' + Math.floor(Math.random() * 90000000 + 10000000).toString();
  },

  // Retorna la fecha y hora actuales en formato legible colombiano
  fechaActual() {
    return new Date().toLocaleString('es-CO', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  }
};

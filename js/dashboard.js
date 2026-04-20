// Inicialización del dashboard: verifica sesión y carga los datos del usuario
// Si no hay sesión activa, redirige de inmediato al login para proteger la ruta.
// Luego popula la tarjeta de cuenta y prepara todos los formularios.

document.addEventListener('DOMContentLoaded', () => {
  const usuario = Storage.getSession();
  if (!usuario) {
    window.location.href = '../index.html';
    return;
  }

  // Rellena la tarjeta de resumen con los datos actualizados del usuario
  actualizarTarjeta(usuario);
  poblarTransacciones(usuario.numeroCuenta);
  poblarBarrasInfo(usuario);
  generarCertificado(usuario);
});


// ── Actualiza los datos visibles de la tarjeta de cuenta ────────────────
function actualizarTarjeta(usuario) {
  const u = Storage.findUsuario(usuario.tipoId, usuario.numId) || usuario;
  document.getElementById('cardNombre').textContent  = `${u.nombres} ${u.apellidos}`;
  document.getElementById('cardCuenta').textContent  = u.numeroCuenta;
  document.getElementById('cardFecha').textContent   = u.fechaCreacion;
  document.getElementById('cardSaldo').textContent   = formatMoney(u.saldo);
}

// Formatea un número como moneda colombiana
function formatMoney(val) {
  return '$ ' + Number(val).toLocaleString('es-CO', { minimumFractionDigits: 2 });
}

// ── Pobla las barras de información de cada formulario (cuenta + nombre) ─
function poblarBarrasInfo(u) {
  ['Consig','Retiro','Serv'].forEach(sufijo => {
    const bar = document.getElementById('opInfo' + sufijo);
    if (bar) bar.innerHTML = `
      <strong>Cuenta</strong>${u.numeroCuenta}
      &nbsp;&nbsp;|&nbsp;&nbsp;
      <strong>Titular</strong>${u.nombres} ${u.apellidos}
    `;
  });
}

// ── Llena la tabla con las últimas 10 transacciones ─────────────────────
function poblarTransacciones(numeroCuenta) {
  const txs  = Storage.getTransacciones(numeroCuenta);
  const body = document.getElementById('txBody');
  const ultimas = txs.slice(-10).reverse();

  if (!ultimas.length) return;

// Código que va agregando la última transacción al html

  body.innerHTML = ultimas.map(tx => `
    <tr>
      <td>${tx.fecha}</td>
      <td>${tx.referencia}</td>
      <td>${tx.tipo}</td>
      <td>${tx.concepto}</td>
      <td>${formatMoney(tx.valor)}</td>
    </tr>
  `).join('');
}

// ── Genera el HTML del certificado bancario con los datos del usuario ────
function generarCertificado(usuario) {
  const u = Storage.findUsuario(usuario.tipoId, usuario.numId) || usuario;
  const hoy = new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
  document.getElementById('certificadoDoc').innerHTML = `
    <div class="cert-header">
      <div class="cert-logo">&#127974; ACME <span>BANK</span></div>
      <div class="cert-sub">Certificado de cuenta activa</div>
    </div>
    <div class="cert-body">
      <p>Bogot&aacute; D.C., ${hoy}</p><br/>
      <p>
        <strong>Acme Bank S.A.</strong>, entidad financiera legalmente constituida,
        <strong>CERTIFICA</strong> que el(la) se&ntilde;or(a)
        <strong>${u.nombres} ${u.apellidos}</strong>,
        identificado(a) con ${u.tipoId} n&uacute;mero <strong>${u.numId}</strong>,
        es titular de la cuenta de ahorros n&uacute;mero <strong>${u.numeroCuenta}</strong>,
        la cual se encuentra en estado <strong>ACTIVA</strong> desde el
        <strong>${u.fechaCreacion}</strong>, con domicilio en
        ${u.ciudad}.
      </p><br/>
      <p>
        Esta certificaci&oacute;n se expide a solicitud del interesado para los fines
        que estime convenientes.
      </p>
    </div>
    <div class="cert-firma">
      <strong>Acme Bank S.A.</strong>
      Gerencia de Operaciones
    </div>
  `;
}

// ── Navegación entre paneles mediante botones del menú ──────────────────
document.querySelectorAll('.nav-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const panelId = this.dataset.panel;

    // Desactiva todos los paneles y botones, activa el seleccionado
    document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    document.getElementById('panel-' + panelId).classList.add('active');
    this.classList.add('active');

    // Refresca datos al volver al panel de cuenta o transacciones
    if (panelId === 'resumenCuenta') actualizarTarjeta(Storage.getSession());
    if (panelId === 'transacciones') poblarTransacciones(Storage.getSession().numeroCuenta);
  });
});

// ── Cierre de sesión ─────────────────────────────────────────────────────
document.getElementById('btnLogout').addEventListener('click', () => {
  Storage.clearSession();
  window.location.href = '../index.html';
});


// ── Función genérica para procesar una operación financiera ──────────────
// Recibe el valor, tipo y concepto, actualiza saldo, persiste transacción
// y devuelve el objeto de transacción generado (o null si hay error de saldo).
async function procesarOperacion(valor, tipo, concepto, esCargo) {
  // Simula latencia de procesamiento
  await new Promise(res => setTimeout(res, 350));

  const sesion  = Storage.getSession();
  const usuario = Storage.findUsuario(sesion.tipoId, sesion.numId);

  if (esCargo && usuario.saldo < valor) return null;

  usuario.saldo = esCargo
    ? parseFloat((usuario.saldo - valor).toFixed(2))
    : parseFloat((usuario.saldo + valor).toFixed(2));

  Storage.updateUsuario(usuario);
  Storage.setSession(usuario);

  const tx = {
    fecha:      Storage.fechaActual(),
    referencia: Storage.generarReferencia(),
    tipo,
    concepto,
    valor
  };
  Storage.addTransaccion(usuario.numeroCuenta, tx);
  return tx;
}

// Muestra el resumen de una transacción en el contenedor indicado
function mostrarResumenTx(contId, tx) {
  const cont = document.getElementById(contId);
  cont.classList.remove('hidden');
  cont.innerHTML = `
    <h3>&#9989; Transacci&oacute;n exitosa</h3>
    <p><strong>Fecha</strong> ${tx.fecha}</p>
    <p><strong>Referencia</strong> ${tx.referencia}</p>
    <p><strong>Tipo</strong> ${tx.tipo}</p>
    <p><strong>Concepto</strong> ${tx.concepto}</p>
    <p><strong>Valor</strong> ${formatMoney(tx.valor)}</p>
    <p><strong>Nuevo saldo</strong> ${formatMoney(Storage.findUsuario(Storage.getSession().tipoId, Storage.getSession().numId).saldo)}</p>
    <button class="btn-print" style="margin-top:10px;" onclick="window.print()">&#128438; Imprimir</button>
  `;
}

// Helper: valida campo numérico positivo
function validarValor(inputId, errId) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  input.classList.remove('invalid');
  err.textContent = '';
  const val = parseFloat(input.value);
  if (!input.value || isNaN(val) || val <= 0) {
    input.classList.add('invalid');
    err.textContent = 'Ingresa un valor mayor a cero.';
    return NaN;
  }
  return val;
}

// ── Consignación ─────────────────────────────────────────────────────────
document.getElementById('formConsig').addEventListener('submit', async function (e) {
  e.preventDefault();
  document.getElementById('resumenConsig').classList.add('hidden');
  const valor = validarValor('valorConsig', 'err-valorConsig');
  if (isNaN(valor)) return;

  const btn = this.querySelector('button');
  btn.textContent = 'Procesando...'; btn.disabled = true;

  const tx = await procesarOperacion(valor, 'Consignaci\u00f3n', 'Consignaci\u00f3n por canal electr\u00f3nico', false);
  btn.textContent = 'Consignar'; btn.disabled = false;

  mostrarResumenTx('resumenConsig', tx);
  document.getElementById('valorConsig').value = '';
});

// ── Retiro ───────────────────────────────────────────────────────────────
document.getElementById('formRetiro').addEventListener('submit', async function (e) {
  e.preventDefault();
  document.getElementById('resumenRetiro').classList.add('hidden');
  const valor = validarValor('valorRetiro', 'err-valorRetiro');
  if (isNaN(valor)) return;

  const btn = this.querySelector('button');
  btn.textContent = 'Procesando...'; btn.disabled = true;

  const tx = await procesarOperacion(valor, 'Retiro', 'Retiro de dinero', true);
  btn.textContent = 'Retirar'; btn.disabled = false;

  if (!tx) {
    document.getElementById('err-valorRetiro').textContent = 'Saldo insuficiente para realizar el retiro.';
    document.getElementById('valorRetiro').classList.add('invalid');
    return;
  }
  mostrarResumenTx('resumenRetiro', tx);
  document.getElementById('valorRetiro').value = '';
});

// ── Pago de servicios públicos ───────────────────────────────────────────
document.getElementById('formServicios').addEventListener('submit', async function (e) {
  e.preventDefault();
  document.getElementById('resumenServicios').classList.add('hidden');

  const servicio = document.getElementById('tipoServicio').value;
  const refServ  = document.getElementById('refServicio').value.trim();
  const valor    = validarValor('valorServicio', 'err-valorServicio');

  // Valida el tipo de servicio seleccionado
  let ok = true;
  if (!servicio) {
    document.getElementById('tipoServicio').classList.add('invalid');
    document.getElementById('err-tipoServicio').textContent = 'Selecciona un servicio.';
    ok = false;
  } else {
    document.getElementById('tipoServicio').classList.remove('invalid');
    document.getElementById('err-tipoServicio').textContent = '';
  }
  // Valida la referencia de la factura
  if (!refServ) {
    document.getElementById('refServicio').classList.add('invalid');
    document.getElementById('err-refServicio').textContent = 'Ingresa la referencia del servicio.';
    ok = false;
  } else {
    document.getElementById('refServicio').classList.remove('invalid');
    document.getElementById('err-refServicio').textContent = '';
  }
  if (isNaN(valor) || !ok) return;

  const btn = this.querySelector('button');
  btn.textContent = 'Procesando...'; btn.disabled = true;

  const concepto = `Pago de servicio p\u00FAblico ${servicio}`;
  const tx = await procesarOperacion(valor, 'Retiro', concepto, true);
  btn.textContent = 'Pagar servicio'; btn.disabled = false;

  if (!tx) {
    document.getElementById('err-valorServicio').textContent = 'Saldo insuficiente.';
    document.getElementById('valorServicio').classList.add('invalid');
    return;
  }
  mostrarResumenTx('resumenServicios', tx);
  this.reset();
});

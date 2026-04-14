// Lógica de recuperación de contraseña en dos pasos
// Paso 1: verifica identidad comparando tipoId, numId y correo contra el almacenamiento.
// Paso 2: permite al usuario definir una nueva contraseña que sustituye la anterior.

let usuarioRecuperar = null; // Almacena temporalmente el usuario verificado

// ── Paso 1: verificar identidad ──────────────────────────────
document.getElementById('recForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const tipoId = document.getElementById('rcTipoId').value;
  const numId  = document.getElementById('rcNumId').value.trim();
  const correo = document.getElementById('rcCorreo').value.trim();

  // Limpia errores previos de campos individuales
  ['rcTipoId','rcNumId','rcCorreo'].forEach(id => {
    const el = document.getElementById(id);
    const err = document.getElementById('err-' + id);
    el.classList.remove('invalid');
    if (err) err.textContent = '';
  });
  document.getElementById('recError').classList.add('hidden');

  // Valida que los tres campos estén completos
  let ok = true;
  if (!tipoId) { document.getElementById('rcTipoId').classList.add('invalid'); document.getElementById('err-rcTipoId').textContent = 'Selecciona el tipo.'; ok = false; }
  if (!numId)  { document.getElementById('rcNumId').classList.add('invalid');  document.getElementById('err-rcNumId').textContent  = 'Ingresa el número.'; ok = false; }
  if (!correo) { document.getElementById('rcCorreo').classList.add('invalid'); document.getElementById('err-rcCorreo').textContent = 'Ingresa el correo.'; ok = false; }
  if (!ok) return;

  // Simula espera de consulta al backend
  await new Promise(res => setTimeout(res, 300));

  const usuario = Storage.findUsuario(tipoId, numId);

  // Verifica que el correo también coincida
  if (!usuario || usuario.correo.toLowerCase() !== correo.toLowerCase()) {
    document.getElementById('recError').classList.remove('hidden');
    return;
  }

  // Guarda referencia y muestra el panel de nueva contraseña
  usuarioRecuperar = usuario;
  document.getElementById('panelVerificar').classList.add('hidden');
  document.getElementById('panelNuevaPassword').classList.remove('hidden');
});


// ── Paso 2: asignar nueva contraseña ─────────────────────────
document.getElementById('newPassForm').addEventListener('submit', async function (e) {
  e.preventDefault();

  const nueva     = document.getElementById('nuevaPassword').value;
  const confirmar = document.getElementById('confirmarPassword').value;

  // Limpia errores previos
  ['nuevaPassword','confirmarPassword'].forEach(id => {
    document.getElementById(id).classList.remove('invalid');
    document.getElementById('err-' + id).textContent = '';
  });

  let ok = true;
  if (nueva.length < 6) {
    document.getElementById('nuevaPassword').classList.add('invalid');
    document.getElementById('err-nuevaPassword').textContent = 'Mínimo 6 caracteres.';
    ok = false;
  }
  if (nueva !== confirmar) {
    document.getElementById('confirmarPassword').classList.add('invalid');
    document.getElementById('err-confirmarPassword').textContent = 'Las contraseñas no coinciden.';
    ok = false;
  }
  if (!ok) return;

  // Simula latencia de actualización
  await new Promise(res => setTimeout(res, 300));

  // Actualiza la contraseña en el almacenamiento persistido
  usuarioRecuperar.password = nueva;
  Storage.updateUsuario(usuarioRecuperar);

  document.getElementById('btnCambiar').classList.add('hidden');
  document.getElementById('recExito').classList.remove('hidden');
});

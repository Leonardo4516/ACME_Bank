// Lógica del formulario de inicio de sesión con validación y redirección
// Verifica campos vacíos, luego consulta el almacenamiento para validar credenciales;
// si son correctas inicia sesión y redirige al dashboard, si no muestra alerta.

const form = document.getElementById('loginForm');

// Función auxiliar: muestra error en campo y retorna false
function showError(fieldId, msg) {
  const input = document.getElementById(fieldId);
  const err = document.getElementById('err-' + fieldId);
  if (input) input.classList.add('invalid');
  if (err) err.textContent = msg;
  return false;
}

// Limpia todos los mensajes de error antes de cada validación
function clearErrors() {
  document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
  document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
  document.getElementById('loginError').classList.add('hidden');
}

// Valida que los tres campos tengan contenido antes de intentar autenticar
function validarCampos(tipoId, numId, password) {
  let ok = true;
  if (!tipoId) ok = showError('tipoId', 'Selecciona el tipo de identificación.');
  if (!numId.trim()) ok = showError('numId', 'Ingresa tu número de identificación.');
  if (!password.trim()) ok = showError('password', 'Ingresa tu contraseña.');
  return ok;
}

// Intenta autenticar; usa async-await para simular una operación asíncrona de consulta
async function autenticar(tipoId, numId, password) {
  // Simula latencia mínima de verificación
  await new Promise(res => setTimeout(res, 300));
  const usuario = Storage.findUsuario(tipoId, numId);
  if (!usuario || usuario.password !== password) return null;
  return usuario;
}

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  clearErrors();

  const tipoId = document.getElementById('tipoId').value;
  const numId = document.getElementById('numId').value;
  const password = document.getElementById('password').value;

  if (!validarCampos(tipoId, numId, password)) return;

  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Verificando...';
  btn.disabled = true;

  // Llama al autenticador y maneja el resultado
  const usuario = await autenticar(tipoId, numId, password);

  btn.textContent = 'Iniciar sesión';
  btn.disabled = false;

  if (!usuario) {
    document.getElementById('loginError').classList.remove('hidden');
    return;
  }

  // Guarda la sesión y navega al dashboard
  Storage.setSession(usuario);
  window.location.href = 'html/dashboard.html';
});

// Lógica de registro: valida campos, crea usuario y muestra resumen
// Al enviar el formulario se validan todos los campos obligatorios,
// se verifica que el usuario no exista y se persiste el nuevo usuario con cuenta generada.

const regForm = document.getElementById('regForm');

// Mapa de validaciones: id de campo → función que devuelve mensaje de error o ""
const validaciones = {
  rTipoId:    v => v ? '' : 'Selecciona el tipo de identificación.',

  rNumId:     v => { 
    if(/[^0-9]/g.test(v.trim())) return 'Ingresa el número de identificación valido.';
    if(!v.trim()) return 'Ingresa un numero de identificacion'; 
    return '';
  }, 

  rNombres:   v => {
    if (!v.trim()) return 'Ingresa tus nombres.';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(v.trim())) return 'Solo se permiten letras en el nombre.';
    return '';
  }, 
   
  rApellidos:  v => {
    if (!v.trim()) return 'Ingresa tus Apellidos.';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(v.trim())) return 'Solo se permiten letras en el apellido.';
    return '';
  },
   
  rGenero:    v => v ? '' : 'Selecciona el género.',
  rTelefono:  v => /^\d{7,10}$/.test(v.trim()) ? '' : 'Teléfono inválido (7-10 dígitos).',
  rCorreo:    v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Correo electrónico inválido.',
  rDireccion: v => v.trim() ? '' : 'Ingresa tu dirección.',
  
  rCiudad:    v => {
    if (!v.trim()) return 'Ingresa tu ciudad.';
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(v.trim())) return 'Solo se permiten letras en la ciudad.';
    return '';
  },
  
  rPassword:  v => v.length >= 6 ? '' : 'La contraseña debe tener mínimo 6 caracteres.'
};

// Ejecuta todas las validaciones y marca los campos con error
function validarFormulario() {
  let ok = true;
  for (const [id, fn] of Object.entries(validaciones)) {
    const el = document.getElementById(id);
    const err = document.getElementById('err-' + id);
    const msg = fn(el.value);
    if (msg) {
      el.classList.add('invalid');
      if (err) err.textContent = msg;
      ok = false;
    } else {
      el.classList.remove('invalid');
      if (err) err.textContent = '';
    }
  }
  return ok;
}

// Muestra el panel de resumen con los datos de la cuenta creada
function mostrarResumen(usuario) {
  document.getElementById('panelRegistro').classList.add('hidden');
  const panel = document.getElementById('panelResumen');
  panel.classList.remove('hidden');

  document.getElementById('resumenDatos').innerHTML = `
    <p><strong>Número de cuenta</strong> <b>${usuario.numeroCuenta}</b></p>
    <p><strong>Titular</strong> ${usuario.nombres} ${usuario.apellidos}</p>
    <p><strong>Tipo / N&uacute;m. ID</strong> ${usuario.tipoId} - ${usuario.numId}</p>
    <p><strong>Correo</strong> ${usuario.correo}</p>
    <p><strong>Fecha de creaci&oacute;n</strong> ${usuario.fechaCreacion}</p>
    <p><strong>Saldo inicial</strong> $0.00</p>
  `;
}

regForm.addEventListener('submit', async function (e) {
  e.preventDefault();

  if (!validarFormulario()) return;

  const tipoId = document.getElementById('rTipoId').value;
  const numId  = document.getElementById('rNumId').value.trim();

  // Verifica si ya existe una cuenta con ese documento
  if (Storage.findUsuario(tipoId, numId)) {
    const errEl = document.getElementById('regError');
    errEl.textContent = '&#9888;&#65039; Ya existe una cuenta con ese número de identificación.';
    errEl.classList.remove('hidden');
    return;
  }

  // Simula latencia de procesamiento de registro
  await new Promise(res => setTimeout(res, 400));

  // Construye el objeto de usuario con todos los datos necesarios
  const usuario = {
    tipoId,
    numId,
    nombres:       document.getElementById('rNombres').value.trim(),
    apellidos:     document.getElementById('rApellidos').value.trim(),
    genero:        document.getElementById('rGenero').value,
    telefono:      document.getElementById('rTelefono').value.trim(),
    correo:        document.getElementById('rCorreo').value.trim(),
    direccion:     document.getElementById('rDireccion').value.trim(),
    ciudad:        document.getElementById('rCiudad').value.trim(),
    password:      document.getElementById('rPassword').value,
    numeroCuenta:  Storage.generarNumeroCuenta(),
    fechaCreacion: Storage.fechaActual(),
    saldo:         0
  };

  Storage.addUsuario(usuario);
  mostrarResumen(usuario);
});
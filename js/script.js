// Requisito 2: Manipulación del DOM y eventos
const formRegistro = document.querySelector('#form-registro');
const nombreInput = document.querySelector('#nombre');
const correoInput = document.querySelector('#correo');
const contrasenaInput = document.querySelector('#contrasena');
const confirmarInput = document.querySelector('#confirmar');
const edadInput = document.querySelector('#edad');
const programaSelect = document.querySelector('#programa');
const listaRegistros = document.querySelector('#lista-registros');
const mensajeVacio = document.querySelector('#mensaje-vacio');
const contadorRegistros = document.querySelector('#contador-registros');
const btnLimpiar = document.querySelector('#btn-limpiar');
const toggleThemeBtn = document.querySelector('#toggle-theme');
const tituloApp = document.querySelector('#titulo-app');

const campos = {
  nombre: document.querySelector('#error-nombre'),
  correo: document.querySelector('#error-correo'),
  contrasena: document.querySelector('#error-contrasena'),
  confirmar: document.querySelector('#error-confirmar'),
  edad: document.querySelector('#error-edad'),
  programa: document.querySelector('#error-programa')
};

const STORAGE_KEY = 'registroAcademicoApp';
let registros = [];

// Requisito 4: Recuperar datos de LocalStorage al cargar la página
window.addEventListener('DOMContentLoaded', () => {
  const datosGuardados = localStorage.getItem(STORAGE_KEY);
  if (datosGuardados) {
    registros = JSON.parse(datosGuardados);
  }
  mostrarRegistros();
});

// Requisito 2: Evento submit
formRegistro.addEventListener('submit', (event) => {
  event.preventDefault();
  limpiarMensajes();

  const nuevoRegistro = {
    id: Date.now().toString(),
    nombre: nombreInput.value.trim(),
    correo: correoInput.value.trim(),
    contrasena: contrasenaInput.value,
    confirmar: confirmarInput.value.trim(),
    edad: Number(edadInput.value),
    programa: programaSelect.value
  };

  const esValido = validarFormulario(nuevoRegistro);
  if (!esValido) {
    return;
  }

  registros.push(nuevoRegistro);
  actualizarLocalStorage();
  mostrarRegistros();
  formRegistro.reset();
  nombreInput.focus();
});

// Requisito 2: Evento input para validación en tiempo real
nombreInput.addEventListener('input', () => validarCampo('nombre'));
correoInput.addEventListener('input', () => validarCampo('correo'));
contrasenaInput.addEventListener('input', () => {
  validarCampo('contrasena');
  if (confirmarInput.value.trim()) {
    validarCampo('confirmar', confirmarInput.value.trim(), contrasenaInput.value);
  }
});
confirmarInput.addEventListener('input', () => validarCampo('confirmar', confirmarInput.value.trim(), contrasenaInput.value));
edadInput.addEventListener('input', () => validarCampo('edad'));
programaSelect.addEventListener('change', () => validarCampo('programa'));

btnLimpiar.addEventListener('click', () => {
  formRegistro.reset();
  limpiarMensajes();
  nombreInput.focus();
});

toggleThemeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  const temaActivo = document.body.classList.contains('dark-theme') ? 'Modo oscuro' : 'Modo claro';
  toggleThemeBtn.textContent = temaActivo;
});

// Función de validación general y por campo
function validarFormulario(registro) {
  let valido = true;

  if (!validarCampo('nombre', registro.nombre)) valido = false;
  if (!validarCampo('correo', registro.correo)) valido = false;
  if (!validarCampo('contrasena', registro.contrasena)) valido = false;
  if (!validarCampo('confirmar', registro.confirmar, registro.contrasena)) valido = false;
  if (!validarCampo('edad', registro.edad)) valido = false;
  if (!validarCampo('programa', registro.programa)) valido = false;

  return valido;
}

function validarCampo(campo, valor = null, valorReferencia = null) {
  const input = document.querySelector(`#${campo}`);
  const error = campos[campo];
  const valorActual = valor !== null ? valor : input.value.trim();
  let mensaje = '';

  switch (campo) {
    case 'nombre':
      if (!valorActual) {
        mensaje = 'El nombre es obligatorio.';
      } else if (valorActual.length < 3) {
        mensaje = 'El nombre debe tener al menos 3 caracteres.';
      }
      break;
    case 'correo':
      if (!valorActual) {
        mensaje = 'El correo es obligatorio.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorActual)) {
        mensaje = 'Ingresa un correo válido.';
      }
      break;
    case 'contrasena':
      if (!valorActual) {
        mensaje = 'La contraseña es obligatoria.';
      } else if (valorActual.length < 8) {
        mensaje = 'La contraseña debe tener al menos 8 caracteres.';
      }
      break;
    case 'confirmar':
      if (!valorActual) {
        mensaje = 'Confirma la contraseña.';
      } else if (valorActual !== valorReferencia) {
        mensaje = 'Las contraseñas no coinciden.';
      }
      break;
    case 'edad':
      if (!valorActual) {
        mensaje = 'La edad es obligatoria.';
      } else if (Number(valorActual) < 16) {
        mensaje = 'Debes tener al menos 16 años.';
      }
      break;
    case 'programa':
      if (!valorActual) {
        mensaje = 'Selecciona un programa académico.';
      }
      break;
    default:
      break;
  }

  if (mensaje) {
    error.textContent = mensaje;
    input.classList.add('error');
    input.classList.remove('success');
    return false;
  }

  error.textContent = '';
  input.classList.remove('error');
  input.classList.add('success');
  return true;
}

function limpiarMensajes() {
  Object.values(campos).forEach((error) => {
    error.textContent = '';
  });
  document.querySelectorAll('input, select').forEach((elemento) => {
    elemento.classList.remove('error', 'success');
  });
}

function actualizarLocalStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(registros));
}

// Requisito 2 y 4: Generación dinámica de tarjetas con createElement y appendChild
function mostrarRegistros() {
  listaRegistros.innerHTML = '';

  if (registros.length === 0) {
    mensajeVacio.style.display = 'block';
    contadorRegistros.textContent = '0';
    return;
  }

  mensajeVacio.style.display = 'none';
  contadorRegistros.textContent = registros.length.toString();

  registros.forEach((registro) => {
    const tarjeta = document.createElement('article');
    tarjeta.className = 'card-item';

    const nombreTitulo = document.createElement('h4');
    nombreTitulo.textContent = registro.nombre;

    const correoTexto = document.createElement('p');
    correoTexto.textContent = registro.correo;

    const badgePrograma = document.createElement('span');
    badgePrograma.className = 'badge';
    badgePrograma.textContent = registro.programa;

    const meta = document.createElement('div');
    meta.className = 'card-meta';
    meta.innerHTML = `<span>Edad: ${registro.edad}</span><span>ID: ${registro.id.slice(-6)}</span>`;

    const acciones = document.createElement('div');
    acciones.className = 'card-actions';

    const botonEliminar = document.createElement('button');
    botonEliminar.type = 'button';
    botonEliminar.className = 'btn delete-btn';
    botonEliminar.textContent = 'Eliminar';
    botonEliminar.addEventListener('click', () => eliminarRegistro(registro.id));

    const info = document.createElement('span');
    info.textContent = 'Guardado en el navegador.';
    info.style.color = '#4b5563';
    info.style.fontSize = '0.95rem';

    acciones.appendChild(info);
    acciones.appendChild(botonEliminar);

    tarjeta.appendChild(nombreTitulo);
    tarjeta.appendChild(badgePrograma);
    tarjeta.appendChild(correoTexto);
    tarjeta.appendChild(meta);
    tarjeta.appendChild(acciones);

    listaRegistros.appendChild(tarjeta);
  });
}

function eliminarRegistro(id) {
  registros = registros.filter((registro) => registro.id !== id);
  actualizarLocalStorage();
  mostrarRegistros();
}

// Requisito 2: modificar texto dinámicamente con DOM
tituloApp.textContent = 'Registro Académico - Evaluación Web';

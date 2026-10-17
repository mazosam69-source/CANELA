const formularioLogin = document.getElementById('formularioLogin');
const campoContrasena = document.getElementById('contrasena');
const botonMostrarContrasena = document.getElementById('mostrarContrasena');

botonMostrarContrasena.addEventListener('click', function () {
  const esVisible = campoContrasena.type === 'text';
  campoContrasena.type = esVisible ? 'password' : 'text';
  botonMostrarContrasena.setAttribute('aria-label', esVisible ? 'Mostrar contraseña' : 'Ocultar contraseña');
  botonMostrarContrasena.setAttribute('title', esVisible ? 'Mostrar contraseña' : 'Ocultar contraseña');
});

formularioLogin.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const usuario = document.getElementById('usuario').value.trim();
  const contrasena = campoContrasena.value;

  if (
    (usuario === 'admin' && contrasena === '123456') ||
    (usuario === 'samuel' && contrasena === 'elmasmamalon123') ||
    (usuario === 'Marcela' && contrasena === 'Marcela2026')
  ) {
    window.location.href = '../Dashboard/index.html';
    return;
  }

  alert('Usuario o contraseña incorrectos.');
});

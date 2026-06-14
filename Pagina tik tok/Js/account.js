
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(t._timeout);
  t._timeout = setTimeout(function() { t.style.display = 'none'; }, 2200);
}

// Tabs: cambiar placeholder según el tab activo
document.getElementById('tab-email').addEventListener('click', function() {
  document.querySelectorAll('.tab').forEach(function(tab) { tab.classList.remove('active'); });
  this.classList.add('active');
  document.getElementById('input-user').placeholder = 'Correo electrónico o nombre de usuario';
});

document.getElementById('tab-phone').addEventListener('click', function() {
  document.querySelectorAll('.tab').forEach(function(tab) { tab.classList.remove('active'); });
  this.classList.add('active');
  document.getElementById('input-user').placeholder = 'Número de teléfono';
});

// Activar botón cuando ambos campos tienen texto
function checkFields() {
  var user = document.getElementById('input-user').value.trim();
  var pass = document.getElementById('input-pass').value.trim();
  var btn  = document.getElementById('btn-login-submit');
  if (user.length > 0 && pass.length > 0) {
    btn.classList.add('active');
  } else {
    btn.classList.remove('active');
  }

  // Botón iniciar sesión — redirige a profile si los campos son válidos
document.getElementById('btn-login-submit').addEventListener('click', function() {
  if (!this.classList.contains('active')) return;
  window.location.href = '/Src/profile.html';
});
}



document.getElementById('input-user').addEventListener('input', checkFields);
document.getElementById('input-pass').addEventListener('input', checkFields);

// Mostrar / ocultar contraseña
document.getElementById('toggle-pass').addEventListener('click', function() {
  var input = document.getElementById('input-pass');
  var icon  = document.getElementById('icon-eye');
  if (input.type === 'password') {
    input.type = 'text';
    icon.setAttribute('stroke', '#000');
  } else {
    input.type = 'password';
    icon.setAttribute('stroke', '#999');
  }
});

// Botón iniciar sesión
document.getElementById('btn-login-submit').addEventListener('click', function() {
  if (!this.classList.contains('active')) return;
  showToast('Iniciando sesión...');
});

// Botones sociales — Google redirige a perfil, los demás muestran toast
document.querySelectorAll('.social-icon-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var title = this.getAttribute('title');
    if (title === 'Google') {
      window.location.href = '/Src/profile.html';
    } else {
      showToast('Conectando con ' + title + '...');
    }
  });
});

document.querySelectorAll('.social-icon-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var title = this.getAttribute('title');
    if (title === 'Facebook') {
      window.location.href = '/Src/profile.html';
    } else {
      showToast('Conectando con ' + title + '...');
    }
  });
});

document.querySelectorAll('.social-icon-btn').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var title = this.getAttribute('title');
    if (title === 'Apple') {
      window.location.href = '/Src/profile.html';
    } else {
      showToast('Conectando con ' + title + '...');
    }
  });
});

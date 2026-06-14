// perfil.js — lógica de la pantalla de perfil

function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(t._timeout);
  t._timeout = setTimeout(function() { t.style.display = 'none'; }, 2200);
}

// Botones de acción
document.getElementById('btn-editar').addEventListener('click', function() {
  showToast('Editando perfil...');
});

document.getElementById('btn-compartir').addEventListener('click', function() {
  showToast('Compartiendo perfil...');
});

document.getElementById('btn-agregar').addEventListener('click', function() {
  showToast('Buscar amigos...');
});

// Tabs de contenido
var tabs = document.querySelectorAll('.perfil-tab');
tabs.forEach(function(tab) {
  tab.addEventListener('click', function() {
    tabs.forEach(function(t) { t.classList.remove('active'); });
    this.classList.add('active');
  });
});

// Thumbs de video
document.querySelectorAll('.perfil-video-thumb').forEach(function(thumb) {
  thumb.addEventListener('click', function() {
    showToast('Reproduciendo video...');
  });
});


// Click en avatar — agranda la foto
document.querySelector('.perfil-avatar').addEventListener('click', function() {
  var overlay = document.getElementById('avatar-overlay');
  overlay.classList.remove('hidden');
});

document.getElementById('avatar-overlay').addEventListener('click', function() {
  this.classList.add('hidden');
});


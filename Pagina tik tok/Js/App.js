
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.style.display = 'block';
  clearTimeout(t._timeout);
  t._timeout = setTimeout(function() { t.style.display = 'none'; }, 2200);
}

// Google → redirige a perfil.html
document.getElementById('btn-google').addEventListener('click', function() {
  window.location.href = '../perfil/perfil.html';
});

document.getElementById('btn-apple').addEventListener('click', function() {
  showToast('Conectando con Apple...');
});

document.getElementById('btn-facebook').addEventListener('click', function() {
  showToast('Conectando con Facebook...');
});
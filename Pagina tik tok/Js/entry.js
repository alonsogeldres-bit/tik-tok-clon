function showToast(msg){
    const t = document.getElementById('toast');

    t.textContent = msg;
    t.style.display = 'block';

    clearTimeout(t._timeout);

    t._timeout = setTimeout(() => {
        t.style.display = 'none';
    },2200);
}

/* Chats bloqueados */

document.querySelectorAll('.chat').forEach(chat => {

    chat.addEventListener('click', () => {

        showToast('La apertura de chats aún no está disponible');

    });

});

/* Actividad */

document.querySelectorAll('.activity-card').forEach(card => {

    card.addEventListener('click', () => {

        showToast('Vista previa solamente');

    });

});
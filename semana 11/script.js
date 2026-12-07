function copiarMensaje() {
    const texto = document.getElementById('mensaje-base').innerText;
    const aviso = document.getElementById('aviso-copiado');

    navigator.clipboard.writeText(texto).then(() => {
        aviso.style.display = 'block';
        setTimeout(() => {
            aviso.style.display = 'none';
        }, 2500);
    });
}

function simularPostal() {
    const elementos = ['anim-1', 'anim-2', 'anim-3'];
    elementos.forEach(id => {
        const el = document.getElementById(id);
        el.classList.remove('animar');
        void el.offsetWidth;
    });

    setTimeout(() => document.getElementById('anim-1').classList.add('animar'), 100);
    setTimeout(() => document.getElementById('anim-2').classList.add('animar'), 450);
    setTimeout(() => document.getElementById('anim-3').classList.add('animar'), 850);
}

document.addEventListener('DOMContentLoaded', () => {
    const checks = document.querySelectorAll('.check-item');
    const estado = document.getElementById('estado-checklist');

    checks.forEach(chk => {
        chk.addEventListener('change', () => {
            const marcados = document.querySelectorAll('.check-item:checked').length;
            estado.textContent = `${marcados} de ${checks.length} listos`;
            if (marcados === checks.length) {
                estado.textContent += ' 🎉 ¡Listo para entregar!';
            }
        });
    });
});

    const video = document.getElementById('video-hero');
    const btnPausa = document.getElementById('btn-pausa');
    const btnMute = document.getElementById('btn-mute');
    const sonido = document.getElementById('sonido-click');

    // Volumen suave del micro-audio
    sonido.volume = 0.2;

    function reproducirClick() {
        sonido.currentTime = 0;
        sonido.play().catch(() => {});
    }

    // Pausar / Reanudar
    btnPausa.addEventListener('click', () => {
        reproducirClick();
        if (video.paused) {
            video.play();
            btnPausa.textContent = 'Pausar';
            btnPausa.setAttribute('aria-label', 'Pausar video');
            btnPausa.setAttribute('aria-pressed', 'false');
        } else {
            video.pause();
            btnPausa.textContent = 'Reanudar';
            btnPausa.setAttribute('aria-label', 'Reanudar video');
            btnPausa.setAttribute('aria-pressed', 'true');
        }
    });

    // Silenciar / Activar sonido
    btnMute.addEventListener('click', () => {
        reproducirClick();
        video.muted = !video.muted;
        if (video.muted) {
            btnMute.textContent = 'Activar sonido';
            btnMute.setAttribute('aria-label', 'Activar sonido del video');
            btnMute.setAttribute('aria-pressed', 'true');
        } else {
            video.volume = 0.5;
            btnMute.textContent = 'Silenciar';
            btnMute.setAttribute('aria-label', 'Silenciar video');
            btnMute.setAttribute('aria-pressed', 'false');
        }
    });

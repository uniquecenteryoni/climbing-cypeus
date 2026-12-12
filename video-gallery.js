// Homepage video gallery: swap a poster for the YouTube player only when clicked.
document.addEventListener('click', (event) => {
    const button = event.target.closest('.video-card-play');
    if (!button) return;
    const id = button.dataset.videoId;
    if (!/^[\w-]{11}$/.test(id || '')) return;

    // Stop any other gallery video that is already playing.
    document.querySelectorAll('.video-card-frame iframe').forEach((frame) => {
        const old = frame.closest('.video-card-frame');
        if (old && old._poster) frame.replaceWith(old._poster);
    });

    const frame = button.closest('.video-card-frame');
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;
    iframe.title = button.getAttribute('aria-label') || 'YouTube video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    frame._poster = button;
    button.replaceWith(iframe);
});

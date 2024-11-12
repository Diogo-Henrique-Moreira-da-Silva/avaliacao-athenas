document.querySelectorAll('.buffet-card').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('selected');
    });
});
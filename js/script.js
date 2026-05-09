// Smooth scroll reveal effect (Optionally add JS here)
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('py-2');
    } else {
        nav.classList.remove('py-2');
    }
});
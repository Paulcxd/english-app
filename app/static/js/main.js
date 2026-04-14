// Efecto de hover para navbar
document.addEventListener('DOMContentLoaded', function() {
    console.log('English App cargada');
    
    // Agregar clase active al enlace actual
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.style.color = '#3498db';
        }
    });
});
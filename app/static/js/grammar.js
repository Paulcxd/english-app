document.addEventListener('DOMContentLoaded', function() {
    // Agregar interactividad a las tarjetas de gramática
    const topicCards = document.querySelectorAll('.topic-card');
    
    topicCards.forEach(card => {
        card.addEventListener('click', function() {
            // Ejemplo: mostrar más información
            const title = this.querySelector('h2').textContent;
            console.log(`Tema seleccionado: ${title}`);
            
            // Aquí podrías abrir un modal o expandir contenido
            this.style.backgroundColor = '#e8f4f8';
            setTimeout(() => {
                this.style.backgroundColor = '#f8f9fa';
            }, 300);
        });
    });
});
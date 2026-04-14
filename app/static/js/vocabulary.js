// Datos de vocabulario
const vocabularyData = {
    basics: [
        { word: "Hello", translation: "Hola" },
        { word: "Goodbye", translation: "Adiós" },
        { word: "Please", translation: "Por favor" },
        { word: "Thank you", translation: "Gracias" }
    ],
    family: [
        { word: "Mother", translation: "Madre" },
        { word: "Father", translation: "Padre" },
        { word: "Brother", translation: "Hermano" },
        { word: "Sister", translation: "Hermana" }
    ],
    food: [
        { word: "Apple", translation: "Manzana" },
        { word: "Bread", translation: "Pan" },
        { word: "Water", translation: "Agua" },
        { word: "Rice", translation: "Arroz" }
    ],
    travel: [
        { word: "Airport", translation: "Aeropuerto" },
        { word: "Hotel", translation: "Hotel" },
        { word: "Ticket", translation: "Boleto" },
        { word: "Luggage", translation: "Equipaje" }
    ]
};

document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab-btn');
    const contentDiv = document.getElementById('vocabulary-content');
    
    function loadVocabulary(category) {
        const words = vocabularyData[category];
        if (!words) return;
        
        contentDiv.innerHTML = words.map(word => `
            <div class="vocab-card">
                <div class="word">${word.word}</div>
                <div class="translation">${word.translation}</div>
            </div>
        `).join('');
    }
    
    // Cargar categoría inicial
    if (tabs.length > 0) {
        loadVocabulary('basics');
    }
    
    // Manejar clicks en tabs
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remover clase active de todos
            tabs.forEach(t => t.classList.remove('active'));
            // Agregar clase active al actual
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            loadVocabulary(category);
        });
    });
});
// script.js

// Configuración inicial y variables globales
document.addEventListener('DOMContentLoaded', function() {
    // Elementos DOM
    const randomButton = document.getElementById('randomButton');
    const answerButtons = document.querySelectorAll('.answer-btn');
    const crazyForm = document.getElementById('crazyForm');
    const memoryGame = document.getElementById('memoryGame');
    const gameStatus = document.getElementById('gameStatus');
    const secretButton = document.getElementById('secretButton');
    const alert = document.getElementById('alert');
    
    // Variables de estado
    let movableElements = [];
    let scrollDirection = 1;
    let scrollSpeed = 1;
    let gameCards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    
    // Inicializar el juego
    initMemoryGame();
    createMovableElements();
    setupScrollEffect();
    setupSecretButton();

    /**
     * Muestra una alerta temporal en la parte superior de la pantalla
     * @param {string} message - Mensaje a mostrar
     * @param {number} duration - Duración en milisegundos (opcional)
     */
    function showAlert(message, duration = 3000) {
        alert.textContent = message;
        alert.classList.add('show');
        
        setTimeout(() => {
            alert.classList.remove('show');
        }, duration);
    }

    // Botón random: genera comportamientos aleatorios
    randomButton.addEventListener('click', function() {
        const randomEffect = Math.floor(Math.random() * 5);
        
        switch(randomEffect) {
            case 0:
                // Cambia el color de fondo
                document.body.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 85%)`;
                showAlert('¡Fondo cambiado!', 2000);
                break;
            case 1:
                // Agrega elementos móviles
                createMovableElements(3);
                showAlert('¡Elementos móviles agregados!', 2000);
                break;
            case 2:
                // Invierte la página
                document.body.style.transform = 'rotate(180deg)';
                setTimeout(() => {
                    document.body.style.transform = 'rotate(0deg)';
                }, 1500);
                showAlert('¡Volteando la página!', 2000);
                break;
            case 3:
                // Cambia la dirección del scroll
                scrollDirection = scrollDirection * -1;
                showAlert(`Scroll dirección: ${scrollDirection > 0 ? 'normal' : 'invertida'}`, 2000);
                break;
            case 4:
                // Mensaje random
                const messages = [
                    '¡Eres genial!',
                    '¿Sabías que los pulpos tienen tres corazones?',
                    'Este botón no hace lo que esperabas...',
                    '¡Encontraste el efecto secreto!',
                    'La respuesta está en el viento'
                ];
                showAlert(messages[Math.floor(Math.random() * messages.length)], 2000);
                break;
        }
    });

    // Manejo de acertijos - revelar respuestas
  // script.js - Sección de acertijos cósmicos actualizada

// Configuración inicial y variables globales
document.addEventListener('DOMContentLoaded', function() {
    // ... (mantener variables anteriores) ...
    
    // Nuevas variables para acertijos
    let cosmicEnergy = 100;
    const cosmicEnergyElement = document.getElementById('cosmicEnergy');
    const energyFillElement = document.getElementById('energyFill');
    const riddles = [
        {
            id: 1,
            correctAnswer: "hola mundo",
            hints: ["La primera palabra comienza con H...", "ASCII a texto plano", "H-O-L-A espacio M-U-N-D-O"],
            usedHints: 0
        },
        {
            id: 2,
            correctAnswer: "32",
            hints: ["Piensa en términos de letras, no de números...", "Cada número representa una letra del alfabeto", "2=B, 4=D, 8=H, 16=P..."],
            usedHints: 0
        },
        {
            id: 3,
            correctAnswer: "🌀",
            hints: ["Cada símbolo representa un elemento diferente...", "Triángulo=fuego, Círculo=agua, Cuadrado=tierra, Estrella=aire", "El patrón sigue los elementos clásicos..."],
            usedHints: 0
        }
    ];

    // Inicializar el juego
    initMemoryGame();
    createMovableElements();
    setupScrollEffect();
    setupSecretButton();
    updateCosmicEnergy();

    // ... (mantener funciones anteriores) ...

    /**
     * Actualiza la barra de energía cósmica
     */
    function updateCosmicEnergy() {
        cosmicEnergyElement.textContent = cosmicEnergy;
        energyFillElement.style.width = `${cosmicEnergy}%`;
        
        // Cambiar color según la energía
        if (cosmicEnergy > 70) {
            energyFillElement.style.background = 'linear-gradient(90deg, #00ff00, #00ff88)';
        } else if (cosmicEnergy > 30) {
            energyFillElement.style.background = 'linear-gradient(90deg, #ffff00, #ffcc00)';
        } else {
            energyFillElement.style.background = 'linear-gradient(90deg, #ff0000, #ff6b6b)';
        }
    }

    /**
     * Verifica la respuesta de un acertijo
     */
    window.checkAnswer = function(riddleId) {
        const riddle = riddles.find(r => r.id === riddleId);
        const input = document.querySelector(`.cosmic-riddle:nth-child(${riddleId + 2}) .answer-input`) || 
                     document.querySelector(`.cosmic-riddle:nth-child(${riddleId + 2}) .symbol-select`);
        const resultElement = document.querySelector(`.cosmic-riddle:nth-child(${riddleId + 2}) .result`);
        
        if (!input || !resultElement) return;

        const userAnswer = input.value.toLowerCase().trim();
        const correctAnswer = riddle.correctAnswer.toLowerCase();

        // Sistema de éxito aleatorio basado en energía cósmica
        const successChance = Math.min(0.9, 0.3 + (cosmicEnergy / 200));
        const isRandomSuccess = Math.random() < successChance;
        const isActuallyCorrect = userAnswer === correctAnswer;

        if (isActuallyCorrect && isRandomSuccess) {
            // Éxito completo
            cosmicEnergy += 20;
            resultElement.textContent = '¡RESONANCIA CÓSMICA COMPLETADA! +20 energía';
            resultElement.className = 'result success';
            showAlert('¡La realidad acepta tu respuesta!', 2000);
        } else if (isActuallyCorrect) {
            // Correcto pero fallo aleatorio
            cosmicEnergy -= 10;
            resultElement.textContent = '¡Paradoja temporal! La respuesta era correcta pero... ¿o no? -10 energía';
            resultElement.className = 'result random';
            showAlert('¡El tejido del tiempo se alteró!', 2000);
        } else if (isRandomSuccess) {
            // Incorrecto pero éxito aleatorio
            cosmicEnergy += 15;
            resultElement.textContent = '¡Fallo convertido en éxito por interferencia dimensional! +15 energía';
            resultElement.className = 'result random';
            showAlert('¡Las probabilidades están de tu lado!', 2000);
        } else {
            // Fallo completo
            cosmicEnergy -= 5;
            resultElement.textContent = 'Desintonización cósmica. Sigue intentando. -5 energía';
            resultElement.className = 'result failure';
        }

        resultElement.hidden = false;
        cosmicEnergy = Math.max(0, Math.min(100, cosmicEnergy));
        updateCosmicEnergy();
        
        // Efecto visual
        const riddleElement = document.querySelector(`.cosmic-riddle:nth-child(${riddleId + 2})`);
        riddleElement.classList.add('shake');
        setTimeout(() => riddleElement.classList.remove('shake'), 500);
    };

    /**
     * Revela una pista para el acertijo
     */
    window.revealHint = function(riddleId) {
        if (cosmicEnergy < 10) {
            showAlert('¡Energía cósmica insuficiente!', 2000);
            return;
        }

        const riddle = riddles.find(r => r.id === riddleId);
        const hintElement = document.querySelector(`.cosmic-riddle:nth-child(${riddleId + 2}) .hint`);
        
        if (riddle.usedHints < riddle.hints.length) {
            cosmicEnergy -= riddleId * 5; // Pistas más caras para acertijos difíciles
            hintElement.textContent = riddle.hints[riddle.usedHints];
            hintElement.hidden = false;
            riddle.usedHints++;
            updateCosmicEnergy();
            showAlert(`Pista revelada! -${riddleId * 5} energía`, 2000);
        } else {
            showAlert('¡No hay más pistas disponibles!', 2000);
        }
    };

    /**
     * Genera un acertijo aleatorio
     */
    window.generateRandomRiddle = function() {
        if (cosmicEnergy < 25) {
            showAlert('Se necesita más energía cósmica!', 2000);
            return;
        }

        cosmicEnergy -= 25;
        updateCosmicEnergy();

        const randomRiddles = [
            {
                question: "¿Qué viene siempre pero nunca llega?",
                answer: "mañana"
            },
            {
                question: "Blanco por dentro, verde por fuera. Si quieres que te lo diga, espera.",
                answer: "pera"
            },
            {
                question: "Tengo ciudades, pero no casas. Tengo montañas, pero no árboles. Tengo agua, pero no peces. ¿Qué soy?",
                answer: "mapa"
            }
        ];

        const randomIndex = Math.floor(Math.random() * randomRiddles.length);
        const randomRiddle = randomRiddles[randomIndex];

        const container = document.getElementById('randomRiddleContainer');
        container.innerHTML = `
            <div class="cosmic-riddle" style="margin-top: 1rem;">
                <div class="riddle-header">
                    <h3>Enigma Aleatorio #${Math.floor(Math.random() * 1000)}</h3>
                    <span class="difficulty">🎲 Aleatorio</span>
                </div>
                <p>${randomRiddle.question}</p>
                <div class="solution-interface">
                    <input type="text" class="answer-input" placeholder="Tu respuesta...">
                    <button class="submit-answer" onclick="checkRandomRiddle('${randomRiddle.answer}')">Verificar</button>
                </div>
                <div class="result" hidden></div>
            </div>
        `;

        showAlert('¡Enigma aleatorio generado! -25 energía', 2000);
    };

    /**
     * Verifica acertijo aleatorio
     */
    window.checkRandomRiddle = function(correctAnswer) {
        const input = document.querySelector('#randomRiddleContainer .answer-input');
        const resultElement = document.querySelector('#randomRiddleContainer .result');
        
        if (input.value.toLowerCase().trim() === correctAnswer) {
            cosmicEnergy += 30;
            resultElement.textContent = '¡Éxito! +30 energía cósmica';
            resultElement.className = 'result success';
        } else {
            resultElement.textContent = '¡Inténtalo de nuevo!';
            resultElement.className = 'result failure';
        }
        resultElement.hidden = false;
        updateCosmicEnergy();
    };

    // ... (mantener el resto de funciones anteriores) ...
});

    // Formulario con validaciones troll
    crazyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const color = document.getElementById('color').value;
        
        // Validaciones "troll"
        if (name.toLowerCase() === 'admin') {
            showAlert('¡Nombre no permitido! Elige otro.', 3000);
            document.getElementById('name').classList.add('shake');
            setTimeout(() => {
                document.getElementById('name').classList.remove('shake');
            }, 500);
            return;
        }
        
        if (color === '#ff0000') {
            showAlert('¡Rojo! ¡Qué color más básico!', 3000);
        }
        
        // Efecto de envio exagerado
        crazyForm.classList.add('spin');
        setTimeout(() => {
            crazyForm.classList.remove('spin');
            showAlert('¡Formulario "enviado"! (mentira, no hicimos nada)', 3000);
            crazyForm.reset();
        }, 2000);
    });

    // Efecto de inputs que se mueven
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            // Posibilidad aleatoria de que el input se mueva
            if (Math.random() > 0.7) {
                this.style.transform = 'translateX(20px)';
                setTimeout(() => {
                    this.style.transform = 'translateX(0)';
                }, 300);
            }
        });
    });

    /**
     * Configura el efecto de scroll variable
     */
    function setupScrollEffect() {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const st = window.pageYOffset || document.documentElement.scrollTop;
            
            // Cambia la velocidad ocasionalmente
            if (Math.random() > 0.99) {
                scrollSpeed = 0.5 + Math.random() * 2;
            }
            
            // Aplica dirección y velocidad
            window.scrollBy(0, (st - lastScrollTop) * (scrollSpeed - 1) * scrollDirection);
            
            lastScrollTop = st <= 0 ? 0 : st;
        }, false);
    }

    /**
     * Crea elementos que se mueven por la pantalla
     * @param {number} count - Número de elementos a crear (opcional)
     */
    function createMovableElements(count = 5) {
        // Limpiar elementos existentes
        movableElements.forEach(el => {
            if (document.body.contains(el)) {
                document.body.removeChild(el);
            }
        });
        movableElements = [];
        
        for (let i = 0; i < count; i++) {
            const element = document.createElement('div');
            element.className = 'movable-element';
            element.textContent = i + 1;
            element.style.left = `${Math.random() * 80 + 10}%`;
            element.style.top = `${Math.random() * 80 + 10}%`;
            element.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 65%)`;
            
            // Hacer el elemento arrastrable
            makeDraggable(element);
            
            // Evento click para eliminar el elemento
            element.addEventListener('click', function() {
                document.body.removeChild(this);
                movableElements = movableElements.filter(el => el !== this);
            });
            
            document.body.appendChild(element);
            movableElements.push(element);
        }
    }

    /**
     * Hace un elemento arrastrable por la pantalla
     * @param {HTMLElement} element - Elemento a hacer arrastrable
     */
    function makeDraggable(element) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        
        element.onmousedown = dragMouseDown;
        
        function dragMouseDown(e) {
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }
        
        function elementDrag(e) {
            e.preventDefault();
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            
            element.style.top = `${element.offsetTop - pos2}px`;
            element.style.left = `${element.offsetLeft - pos1}px`;
        }
        
        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
        }
    }

    /**
     * Inicializa el juego de memoria
     */
    function initMemoryGame() {
        // Pares de emojis para el juego
        const emojis = ['🐶', '🐱', '🐼', '🐸', '🐯', '🐵', '🐦', '🐴'];
        gameCards = [...emojis, ...emojis]; // Duplicar para hacer pares
        
        // Barajar las cartas
        for (let i = gameCards.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [gameCards[i], gameCards[j]] = [gameCards[j], gameCards[i]];
        }
        
        // Crear las cartas en el DOM
        memoryGame.innerHTML = '';
        gameCards.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.dataset.index = index;
            card.dataset.value = emoji;
            card.textContent = '?'; // Mostrar signo de pregunta inicialmente
            card.addEventListener('click', flipCard);
            memoryGame.appendChild(card);
        });
        
        matchedPairs = 0;
        flippedCards = [];
        gameStatus.textContent = 'Encuentra todas las parejas';
    }

    /**
     * Maneja el evento de voltear una carta
     */
    function flipCard() {
        // No hacer nada si ya hay dos cartas volteadas o esta carta ya está emparejada
        if (flippedCards.length === 2 || this.classList.contains('flipped')) {
            return;
        }
        
        // Voltear la carta
        this.classList.add('flipped');
        this.textContent = this.dataset.value;
        flippedCards.push(this);
        
        // Si tenemos dos cartas volteadas, comprobar si son pareja
        if (flippedCards.length === 2) {
            checkForMatch();
        }
    }

    /**
     * Comprueba si las cartas volteadas son una pareja
     */
    function checkForMatch() {
        const [card1, card2] = flippedCards;
        
        if (card1.dataset.value === card2.dataset.value) {
            // Es una pareja
            matchedPairs++;
            flippedCards = [];
            
            // Comprobar si el juego está completo
            if (matchedPairs === gameCards.length / 2) {
                gameStatus.textContent = '¡Ganaste! ¿Jugar de nuevo?';
                setTimeout(() => {
                    // Efecto de victoria
                    document.querySelectorAll('.memory-card').forEach(card => {
                        card.classList.add('color-change');
                    });
                    
                    // Reiniciar después de 3 segundos
                    setTimeout(initMemoryGame, 3000);
                }, 1000);
            }
        } else {
            // No son pareja, voltear de nuevo después de un breve periodo
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                card1.textContent = '?';
                card2.textContent = '?';
                flippedCards = [];
            }, 1000);
        }
    }

    /**
     * Configura el comportamiento del botón secreto
     */
    function setupSecretButton() {
        let clickCount = 0;
        
        secretButton.addEventListener('click', function() {
            clickCount++;
            
            if (clickCount === 5) {
                // Efecto especial después de 5 clics
                document.documentElement.style.setProperty('--primary', '#ff00ff');
                document.documentElement.style.setProperty('--secondary', '#00ffff');
                document.documentElement.style.setProperty('--accent', '#ffff00');
                showAlert('¡Modo arcoíris activado!', 3000);
            } else if (clickCount === 10) {
                // Efecto especial después de 10 clics
                document.body.classList.add('spin');
                showAlert('¡¡¡TURBOHÉLICE ACTIVADA!!!', 3000);
                setTimeout(() => {
                    document.body.classList.remove('spin');
                    clickCount = 0;
                }, 5000);
            } else {
                // Comportamiento normal
                const messages = [
                    '¿Qué esperabas que pasara?',
                    'Sigo sin hacer nada...',
                    '¡Psic!',
                    '¿Cansado de hacer clic?',
                    '¡Sorpresa!... no'
                ];
                showAlert(messages[Math.floor(Math.random() * messages.length)], 2000);
            }
            
            // Mover el botón a una posición aleatoria
            this.style.position = 'fixed';
            this.style.left = `${Math.random() * 80 + 10}%`;
            this.style.top = `${Math.random() * 80 + 10}%`;
        });
    }
});
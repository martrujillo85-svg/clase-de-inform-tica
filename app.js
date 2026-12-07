// 1. Semanas y sus Actividades integradas
const contenidoSemanas = {
    1: {
        titulo: "Semana 1: Partes de la Computadora",
        descripcion: "Selecciona una actividad para comenzar a practicar:",
        actividades: [
            { id: 1, nombre: "📍 Actividad 1: Partes de la Computadora" },
            { id: 2, nombre: "❓ Actividad 2: Cuestionario" }
        ]
    },
    2: {
        titulo: "Semana 2: Ergonomía al Usar la Computadora",
        descripcion: "Aprende a configurar tu puesto de trabajo para cuidar tu postura:",
        actividades: [
            { id: 1, nombre: "🕵️‍♂️ Actividad 1: Inspector de Ergonomía" },
            { id: 2, nombre: "🔤 Actividad 2: Sopa de Letras" }

        ]
    },
    3: {
        titulo: "Semana 3: Archivos y Carpetas",
    descripcion: "Aprende cómo se organizan los archivos en el equipo:",
    actividades: [
        { id: 1, nombre: "📁 Actividad 1: Organizador de Archivos" },
        { id: 2, nombre: "📁 Actividad 2: Escritorio" }
        
        ]
    },
    4: {
        titulo: "Semana 4: Teclado",
        descripcion: "Conoce las partes del teclado y teclas especiales",
        actividades: [
           { id: 1, nombre: "⌨ Actividad 1: Teclado" },
           { id: 2, nombre: "📍Actividad 2: Teclas Especiales" }
        ]
    },
    5: {
        titulo: "Semana 5: Word",
        descripcion: "Conoce un procesador de textos",
        actividades: [
           { id: 1, nombre: " 📄 Actividad 1: Ventana de Word" },
           { id: 2, nombre: "🛠 Actividad 2: Herramientas de Formato" }
        ]
    },
    6: {
        titulo: "Semana 6: Formato Word",
        descripcion: "Herramientas de Formato",
        actividades: [
           { id: 1, nombre: " 📄 Desafío de Word" },
         ]
    },
    7: {
        titulo: "Semana 7: Calaverita Literaria",
        descripcion: "Día de Muertos",
        actividades: [
           { id: 1, nombre: " 💀 Calaverita Literaria" },
         ]
    },
    8: {
        titulo: "Semana 8: La Carta",
        descripcion: "Conoce los elementos de la carta",
        actividades: [
           { id: 1, nombre: " 📄 La carta" },
         ]
    },
     9: {
        titulo: "Semana 9: Tríptico",
        descripcion: "Crea un tríptico de tu animal favorito",
        actividades: [
           { id: 1, nombre: " 📰 Tríptico" },
         ]
    },
    10: {
        titulo: "Semana 10: Power Point",
        descripcion: "Conoce la ventana de Power Point y cumple los retos",
        actividades: [
           { id: 1, nombre: " 🏆 Retos" },
         ]
    },
    11: {
        titulo: "Semana 11: Postal Navideña",
        descripcion: "Crea tu postal de navidad interactiva",
        actividades: [
           { id: 1, nombre: " 🎄 Feliz Navidad" },
         ]
    }

};

// 2. Navegación entre Secciones Principales (Inicio, Juegos, Infografías, Enlaces)
function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.main-section').forEach(sec => {
        sec.classList.add('hidden');
    });

    // Remover la clase active de todos los enlaces del menú
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });

    // Mostrar la sección requerida
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('hidden');
    }
}
// 2. Función para renderizar el catálogo de cuadros iguales de las semanas
function renderWeeksCatalog() {
    const grid = document.getElementById('grid-semanas');
    if (!grid) return;

    // Vaciamos completamente el contenedor para evitar duplicados
    grid.innerHTML = '';

    // Generamos ÚNICAMENTE 1 tarjeta por cada clave dentro de contenidoSemanas
    Object.keys(contenidoSemanas).forEach(num => {
        const semana = contenidoSemanas[num];
        const card = document.createElement('div');
        
        card.className = 'feature-card card-purple-transparent';
        card.style.cursor = 'pointer';
        
        // Asigna el título correspondiente a cada número de semana
        card.innerHTML = `
            <h3>📅 Semana ${num}</h3>
            <p>${semana.titulo.split(':')[1] || semana.titulo}</p>
        `;

        card.onclick = () => showWeek(Number(num));

        grid.appendChild(card);
    });
}
// 3. Modificar showSection para que active el catálogo si corresponde
function showSection(sectionId) {
    document.querySelectorAll('.main-section').forEach(sec => sec.classList.add('hidden'));
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.remove('hidden');
    }

    // Si la sección elegida es el catálogo de semanas, renderizamos sus tarjetas
    if (sectionId === 'semanas-catalogo') {
        renderWeeksCatalog();
    }
}
// 3. Muestra la pantalla general de la Semana seleccionada
function showWeek(weekNumber) {
    const data = contenidoSemanas[weekNumber];
    if (!data) return;

    // Ocultar todas las secciones generales
    document.querySelectorAll('.main-section').forEach(sec => {
        sec.classList.add('hidden');
    });

    // Insertar título y descripción de la semana
    document.getElementById('semana-titulo').textContent = data.titulo;
    document.getElementById('semana-descripcion').textContent = data.descripcion;

    // Cargar los botones/pestañas de sus actividades
    const tabsContainer = document.getElementById('actividades-lista');
    tabsContainer.innerHTML = '';

    // Estado inicial de la pantalla de actividades
    const screen = document.getElementById('actividad-pantalla');
    
    if (data.actividades.length === 0) {
        screen.innerHTML = `
            <div style="padding: 40px; text-align: center; color: #666;">
                <p style="font-size: 1.1rem; font-weight: 600;">⚠️ Esta semana aún no tiene actividades disponibles.</p>
            </div>
        `;
    } else {
        screen.innerHTML = `
            <div style="padding: 30px; text-align: center; color: #46178f;">
                <p style="font-weight: bold; font-size: 1.1rem;">👈 Haz clic en una de las actividades superiores para cargar el ejercicio.</p>
            </div>
        `;
    }

    // Crear dinámicamente cada botón de actividad
    data.actividades.forEach(act => {
        const btn = document.createElement('button');
        btn.className = 'tab-btn';
        btn.textContent = act.nombre;
        
        // Estilos para los botones de las pestañas
        btn.style.cssText = `
            margin: 5px; 
            padding: 10px 20px; 
            border-radius: 8px; 
            border: 2px solid #46178f; 
            background: white; 
            color: #46178f; 
            font-weight: bold; 
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s ease;
        `;

        btn.onclick = () => {
            // Desmarcar otros botones
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.style.background = "white";
                b.style.color = "#46178f";
            });
            // Marcar este botón como activo
            btn.style.background = "#46178f";
            btn.style.color = "white";

            // Cargar iframe correspondiente
            loadActivity(weekNumber, act.id);
        };

        tabsContainer.appendChild(btn);
    });

    // Mostrar el contenedor de semanas
    const semanaView = document.getElementById('semana-view');
    if (semanaView) {
        semanaView.classList.remove('hidden');
    }
}

// 4. Inserción dinámica de iFrames por actividad
function loadActivity(weekNumber, activityId) {
    const screen = document.getElementById('actividad-pantalla');

    if (weekNumber === 1 && activityId === 1) {
        // Semana 1 - Actividad 1: Partes de la Computadora
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 580px; margin: 10px auto;">
                <iframe 
                    src="semana 1/actividad-computadora/index.html" 
                    style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" 
                    title="Partes de la Computadora">
                </iframe>
            </div>
        `;
    } else if (weekNumber === 1 && activityId === 2) {
        // Semana 1 - Actividad 2: Cuestionario
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 580px; margin: 10px auto;">
                <iframe 
                    src="semana 1/uno/index.html" 
                    style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" 
                    title="Cuestionario Partes de la Computadora">
                </iframe>
            </div>
        `;
    } else if (weekNumber === 2 && activityId === 1) {
        // Semana 2 - Actividad 1: Inspector de Ergonomía
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 600px; margin: 10px auto;">
                <iframe 
                    src="semana 2/ergonomia/index.html" 
                    style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" 
                    title="Inspector de Ergonomía">
                </iframe>
            </div>
        `;
    }
    else if (weekNumber === 2 && activityId === 2) {
        // Semana 2 - Actividad 2: Sopa de Letras Ergonomía
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 2/sopa/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Sopa de Letras - Ergonomía"></iframe>
            </div>
        `;
    } else if (weekNumber === 3 && activityId === 1) {
        // Semana 3 - Actividad 1: Organizador de archivos
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 3/organizador/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Organizador de Archivos"></iframe>
            </div>
        `;
    } else if (weekNumber === 3 && activityId === 2) {
        // Semana 3 - Actividad 2: Escritorio
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 3/escritorio/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Escritorio"></iframe>
            </div>
        `;
    }  else if (weekNumber === 3 && activityId === 2) {
        // Semana 3 - Actividad 2: Escritorio
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 3/escritorio/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Escritorio"></iframe>
            </div>
        `;
    } else if (weekNumber === 4 && activityId === 1) {
        // Semana 4 - Actividad 1: Teclado
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 4/teclado/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Teclado"></iframe>
            </div>
        `;
    }else if (weekNumber === 4 && activityId === 2) {
        // Semana 4 - Actividad 2: Teclado
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 4/especiales/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Teclado"></iframe>
            </div>
        `;
    }
    else if (weekNumber === 5 && activityId === 1) {
        // Semana 5 - Actividad 1: Ventana de Word
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 5/word/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Ventana Word"></iframe>
            </div>
        `;
    }
    else if (weekNumber === 5 && activityId === 2) {
        // Semana 5 - Actividad 2: Herramientas
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 5/formato/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Word"></iframe>
            </div>
        `;
    }
     else if (weekNumber === 6 && activityId === 1) {
        // Semana 6 - Actividad 1: Formato en Word
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 6/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Word Formato"></iframe>
            </div>
        `;
    }
     else if (weekNumber === 7 && activityId === 1) {
        // Semana 7 - Actividad 1: Calaverita Literaria
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 7/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Calaverita Literaria"></iframe>
            </div>
        `;
    }
    else if (weekNumber === 8 && activityId === 1) {
        // Semana 8 - Actividad 1: La carta
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 8/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="La Carta"></iframe>
            </div>
        `;
    }
    else if (weekNumber === 9 && activityId === 1) {
        // Semana 9 - Actividad: Tríptico
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 9/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Tríptico"></iframe>
            </div>
        `;
    }
     else if (weekNumber === 10 && activityId === 1) {
        // Semana 10 - Actividad: Retos para conocer Powerpoint
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 10/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Retos"></iframe>
            </div>
        `;
    }
    else if (weekNumber === 11 && activityId === 1) {
        // Semana 11 - Actividad: Postal de navidad
        screen.innerHTML = `
            <div style="width: 100%; max-width: 900px; height: 620px; margin: 10px auto;">
                <iframe src="semana 11/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.15);" title="Retos"></iframe>
            </div>
        `;
    }
}

// Función para cargar el Creador Pixel Art
function loadPixelGame() {
    // 1. Ocultar la cuadrícula de tarjetas de juegos para ganar espacio libre
    const gamesGrid = document.querySelector('.games-grid');
    if (gamesGrid) {
        gamesGrid.style.display = 'none';
    }

    const container = document.getElementById('pixel-game-container');
    if (!container) return;

    // 2. Renderizar el iframe del Pixel Art aprovechando toda la pantalla
    container.innerHTML = `
        <div style="position: relative; width: 100%; max-width: 1050px; height: 720px; margin: 0 auto;">
            <button onclick="closePixelGame()" style="position: absolute; top: 10px; right: 10px; z-index: 10; background: #dc2626; color: white; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">❌ Cerrar Juego</button>
            <iframe src="juego/pixel/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.2);" title="Creador Pixel Art"></iframe>
        </div>
    `;
}

//Función para cerrar el juego y restaurar el menú de juegos
function closePixelGame() {
    const container = document.getElementById('pixel-game-container');
    if (container) {
        container.innerHTML = '';
    }

    // Volver a mostrar la cuadrícula de tarjetas de juegos
    const gamesGrid = document.querySelector('.games-grid');
    if (gamesGrid) {
        gamesGrid.style.display = 'grid';
    }
}

// Función para cargar Mecanografía
function loadMecanografia() {
    // 1. Ocultar la cuadrícula de tarjetas de juegos para ganar espacio libre
    const gamesGrid = document.querySelector('.games-grid');
    if (gamesGrid) {
        gamesGrid.style.display = 'none';
    }

    const container = document.getElementById('pixel-game-container');
    if (!container) return;

    // 2. Renderizar el iframe del Pixel Art aprovechando toda la pantalla
    container.innerHTML = `
        <div style="position: relative; width: 100%; max-width: 1050px; height: 720px; margin: 0 auto;">
            <button onclick="closePixelGame()" style="position: absolute; top: 10px; right: 10px; z-index: 10; background: #dc2626; color: white; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; box-shadow: 0 4px 10px rgba(0,0,0,0.3);">❌ Cerrar Juego</button>
            <iframe src="juego/typing/index.html" style="width: 100%; height: 100%; border: none; border-radius: 15px; box-shadow: 0 4px 20px rgba(0,0,0,0.2);" title="Creador Pixel Art"></iframe>
        </div>
    `;
}

function showInfografia(tipo) {
    const grid = document.getElementById('grid-infografias');
    const pantalla = document.getElementById('infografia-pantalla');
    const btnVolver = document.getElementById('btn-volver-infografias');

    // Ocultar la cuadrícula y mostrar el botón de regreso
    grid.style.display = 'none';
    btnVolver.classList.remove('hidden');

    if (tipo === 'genially') {
        pantalla.innerHTML = `
            <div class="genially-container">
                <iframe 
                    title="Presentación Genially" 
                    src="https://view.genially.com/68b0635e3064a329646a509a" 
                    type="text/html" 
                    allowscriptaccess="always" 
                    allowfullscreen="true" 
                    scrolling="yes" 
                    allownetworking="all">
                </iframe>
            </div>
        `;
    } else if (tipo === 'ergonomia') {
        pantalla.innerHTML = `
            <div class="info-block">
                <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">🧘 Ergonomía al Usar la Computadora</h3>
                <video controls class="hero-img" style="width: 100%; border-radius: 12px;">
                    <source src="infografia/ergonomia.mp4" type="video/mp4">
                    Tu navegador no soporta la reproducción de videos.
                </video>
            </div>
        `;
    } else if (tipo === 'carpetas') {
        pantalla.innerHTML = `
            <div class="info-block">
                <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">📁 Carpetas y Archivos</h3>
                <video controls class="hero-img" style="width: 100%; border-radius: 12px;">
                    <source src="infografia/carpetas.mp4" type="video/mp4">
                    Tu navegador no soporta la reproducción de videos.
                </video>
            </div>
        `;
    } else if (tipo === 'escritorio') {
        pantalla.innerHTML = `
            <div class="info-block">
                <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">📟 Partes del Escritorio</h3>
                <video controls class="hero-img" style="width: 100%; border-radius: 12px;">
                    <source src="infografia/escritorio.mp4" type="video/mp4">
                    Tu navegador no soporta la reproducción de videos.
                </video>
            </div>
        `;
    } else if (tipo === 'teclado') {
        pantalla.innerHTML = `
            <div class="info-block">
                <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">⌨ Partes del Teclado</h3>
                <video controls class="hero-img" style="width: 100%; border-radius: 12px;">
                    <source src="infografia/teclado.mp4" type="video/mp4">
                    Tu navegador no soporta la reproducción de videos.
                </video>
            </div>
        `;
    }
    else if (tipo === 'word') {
        pantalla.innerHTML = `
            <div class="info-block">
                <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">Word Presentación</h3>
                <video controls class="hero-img" style="width: 100%; border-radius: 12px;">
                    <source src="infografia/word.mp4" type="video/mp4">
                    Tu navegador no soporta la reproducción de videos.
                </video>
            </div>
        `;
    } else if (tipo === 'imagen_word') {
    pantalla.innerHTML = `
        <div class="info-block">
            <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">🖼️ Infografía: Ventana de Word</h3>
            <img src="infografia/ventanaword.jpg" alt="Infografía Ventana de Word" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            <img src="infografia/atajos.jpg" alt="Infografía Ventana de Word" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
    `;
    } 
    else if (tipo === 'formato_word') {
    pantalla.innerHTML = `
        <div class="info-block">
            <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">🖼️ Infografía: Formato de Word</h3>
            <img src="infografia/formato.jpg" alt="Infografía Formato en Word" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
    `;
    }
    else if (tipo === 'carta') {
    pantalla.innerHTML = `
        <div class="info-block">
            <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">🖼️ Infografía: La Carta</h3>
            <img src="infografia/carta.jpg" alt="Infografía Ventana de Word" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
    `;
}
else if (tipo === 'triptico') {
    pantalla.innerHTML = `
        <div class="info-block">
            <h3 style="color: #46178f; margin-bottom: 12px; font-size: 1.3rem;">🖼️ Infografía: Tríptico</h3>
            <img src="infografia/triptico.jpg" alt="Infografía Tríptico" style="width: 100%; max-height: 520px; object-fit: contain; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
            </div>
    `;
}
else if (tipo === 'powerpoint') {
    pantalla.innerHTML = `
        <div class="info-block">
            <video controls class="hero-img" style="width: 100%; border-radius: 12px;">
                    <source src="infografia/power.mp4" type="video/mp4">
                    Tu navegador no soporta la reproducción de videos.
                </video>
            </div>
    `;
}
   
}

function cerrarInfografia() {
    const grid = document.getElementById('grid-infografias');
    const pantalla = document.getElementById('infografia-pantalla');
    const btnVolver = document.getElementById('btn-volver-infografias');

    // Restaurar la vista de la cuadrícula
    grid.style.display = 'grid'; // O el valor que use tu clase .features-grid (ej. flex, grid)
    pantalla.innerHTML = '';
    btnVolver.classList.add('hidden');
}
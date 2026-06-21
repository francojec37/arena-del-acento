const Juego = {
    nombre: "",
    nivelActual: 0,
    correctasN1: 0,
    erradasN1: 0,
    correctasN2: 0,
    erradasN2: 0,
    indiceActualN1: 0,
    indiceActualN2: 0,
    puntajeN1: 0,
    puntajeN2: 0,
    tiempoRestante: 10,
    temporizadorInterval: null,
    temporizadorFin: null,
    UMbralNivel2: 6,
    rachaActual: 0,
    mejorRacha: 0,
    sonidosActivos: false,
    audioContext: null,
    speechEnabled: false,
    voice: null,
    dom: {},

    bancoNivel1: [
        { palabra: "AEROPUERTO", tipo: "Grave", regla: "Es Grave: la fuerza está en la penúltima sílaba y termina en vocal. Tiene hiato en 'ae'." },
        { palabra: "EXTRAER", tipo: "Aguda", regla: "Es Aguda: la fuerza está en la última sílaba y termina en consonante distinta de n o s. Tiene hiato en 'ea'." },
        { palabra: "REHUSAR", tipo: "Aguda", regla: "Es Aguda: la fuerza está en la última sílaba y termina en 'r'. Tiene hiato en 'eu'." },
        { palabra: "POETISA", tipo: "Grave", regla: "Es Grave: la fuerza está en la penúltima sílaba y termina en vocal. Tiene hiato en 'oe'." },
        { palabra: "PAISAJE", tipo: "Grave", regla: "Es Grave: la fuerza está en la penúltima sílaba y termina en vocal. Tiene hiato en 'ai'." },
        { palabra: "COHETE", tipo: "Grave", regla: "Es Grave: la fuerza está en la penúltima sílaba y termina en vocal. Tiene hiato en 'oe'." },
        { palabra: "MUSICA", tipo: "Esdrújula", regla: "Es Esdrújula: su sílaba tónica es la antepenúltima." },
        { palabra: "MESA", tipo: "Grave", regla: "Es Grave: fuerza en la penúltima sílaba y termina en vocal." },
        { palabra: "MATEMATICO", tipo: "Esdrújula", regla: "Es Esdrújula: su sílaba tónica es la antepenúltima." },
        { palabra: "JUGAR", tipo: "Aguda", regla: "Es Aguda: fuerza en la última sílaba y termina en 'r'." },
        { palabra: "CIUDAD", tipo: "Grave", regla: "Es Grave: fuerza en la penúltima sílaba y termina en consonante distinta de n o s." },
        { palabra: "ORGANICO", tipo: "Esdrújula", regla: "Es Esdrújula: su fuerza va en la antepenúltima sílaba." }
    ],

    bancoNivel2: [
        { palabra: "EXAMEN", llevaTilde: false, palabraCorrecta: "EXAMEN", regla: "NO LLEVA. Es Grave terminada en 'n'. No se tilda." },
        { palabra: "ARBOL", llevaTilde: true, palabraCorrecta: "ÁRBOL", regla: "SÍ LLEVA. Es Grave y termina en consonante 'l' (distinta a n o s)." },
        { palabra: "PARED", llevaTilde: false, palabraCorrecta: "PARED", regla: "NO LLEVA. Es Aguda terminada en 'd'. Solo se tildan si terminan en n, s o vocal." },
        { palabra: "CORAZON", llevaTilde: true, palabraCorrecta: "CORAZÓN", regla: "SÍ LLEVA. Es Aguda y termina en la consonante 'n'." },
        { palabra: "COMPAS", llevaTilde: true, palabraCorrecta: "COMPÁS", regla: "SÍ LLEVA. Es Aguda y termina en la consonante 's'." },
        { palabra: "LUNES", llevaTilde: false, palabraCorrecta: "LUNES", regla: "NO LLEVA. Es Grave terminada en 's'. No debe tildarse." },
        { palabra: "MEDICO", llevaTilde: true, palabraCorrecta: "MÉDICO", regla: "SÍ LLEVA. Es Esdrújula. Todas las esdrújulas llevan tilde." },
        { palabra: "CARRO", llevaTilde: false, palabraCorrecta: "CARRO", regla: "NO LLEVA. Es Grave terminada en vocal." },
        { palabra: "SABADO", llevaTilde: true, palabraCorrecta: "SÁBADO", regla: "SÍ LLEVA. Es Esdrújula, por ende se tilda siempre." },
        { palabra: "BALCON", llevaTilde: true, palabraCorrecta: "BALCÓN", regla: "SÍ LLEVA. Es Aguda terminada en 'n'." },
        { palabra: "AZUCAR", llevaTilde: true, palabraCorrecta: "AZÚCAR", regla: "SÍ LLEVA. Es Grave terminada en la consonante 'r'." },
        { palabra: "JOVEN", llevaTilde: false, palabraCorrecta: "JOVEN", regla: "NO LLEVA. Es Grave terminada en 'n'. Un error muy común." }
    ],

    init() {
        this.cacheDom();
        this.preloadSpeechVoice();
        this.setupEventListeners();
        this.actualizarTablaRegistro();
    },

    cacheDom() {
        this.dom = {
            pantallaRegistro: document.getElementById('pantalla-registro'),
            pantallaJuego: document.getElementById('pantalla-juego'),
            pantallaDiploma1: document.getElementById('pantalla-diploma1'),
            pantallaJuego2: document.getElementById('pantalla-juego2'),
            pantallaDiploma2: document.getElementById('pantalla-diploma2'),
            nombreAlumno: document.getElementById('nombre-alumno'),
            mensajeResultado: document.getElementById('mensaje-resultado'),
            mensajeExplicacion: document.getElementById('mensaje-explicacion'),
            mensajeResultado2: document.getElementById('mensaje-resultado2'),
            mensajeExplicacion2: document.getElementById('mensaje-explicacion2'),
            palabraPantalla: document.getElementById('palabra-pantalla'),
            palabraPantalla2: document.getElementById('palabra-pantalla2'),
            puntosPantalla1: document.getElementById('puntos-pantalla'),
            puntosPantalla2: document.getElementById('puntos-pantalla2'),
            progresoPantalla: document.getElementById('progreso-pantalla'),
            pistaCarrera: document.getElementById('pista-carrera'),
            avatarTextoN1: document.getElementById('avatar-texto-n1'),
            avatarTextoN2: document.getElementById('avatar-texto-n2'),
            barraTiempo: document.getElementById('barra-tiempo'),
            nombreTabla: document.getElementById('tbl-nombre'),
            aciertosTabla: document.getElementById('tbl-n1-aciertos'),
            estadoTabla: document.getElementById('tbl-n2-estado'),
            btnComenzar: document.getElementById('btn-comenzar'),
            btnToggleVoz: document.getElementById('btn-toggle-voz'),
            avatarTextoMain: document.getElementById('avatar-texto-main'),
            btnSelectN1: document.getElementById('btn-select-n1'),
            btnSelectN2: document.getElementById('btn-select-n2'),
            btnMusica: document.getElementById('btn-musica'),
            btnToggleVoz: document.getElementById('btn-toggle-voz'),
            musicaFondo: document.getElementById('musica-fondo'),
            musicaCelebracion: document.getElementById('musica-celebracion'),
            btnAvanzarNivel: document.getElementById('btn-avanzar-nivel'),
            btnVolverPrincipal1: document.getElementById('btn-volver-principal1'),
            btnVolverPrincipal2: document.getElementById('btn-volver-principal2'),
            btnReiniciar: document.getElementById('btn-reiniciar'),
            rachaPantalla: document.getElementById('racha-pantalla'),
            bestPctTabla: document.getElementById('tbl-best-pct')
        };
    },

    showScreen(screenId) {
        const screens = [
            'pantalla-registro',
            'pantalla-juego',
            'pantalla-diploma1',
            'pantalla-juego2',
            'pantalla-diploma2'
        ];

        screens.forEach(id => {
            const element = document.getElementById(id);
            if (element) element.style.display = id === screenId ? 'block' : 'none';
        });
    },

    preloadSpeechVoice() {
        if (!('speechSynthesis' in window)) return;
        const cargarVoz = () => {
            const voces = window.speechSynthesis.getVoices();
            if (voces.length) {
                this.voice = voces.find(v => v.lang.startsWith('es')) || voces[0];
            }
        };
        cargarVoz();
        window.speechSynthesis.onvoiceschanged = cargarVoz;
    },

    hablar(mensaje) {
        if (!this.speechEnabled || !('speechSynthesis' in window) || !mensaje) return;
        const musica = this.dom.musicaFondo;
        const volumenOriginal = musica ? musica.volume : null;
        if (musica && !musica.paused) {
            musica.volume = 0.08;
        }
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(mensaje);
        utterance.lang = 'es-ES';
        if (this.voice) utterance.voice = this.voice;
        utterance.rate = 1;
        utterance.pitch = 1;
        utterance.volume = 1;
        utterance.onend = () => {
            if (musica && volumenOriginal !== null) {
                musica.volume = volumenOriginal;
            }
        };
        utterance.onerror = () => {
            if (musica && volumenOriginal !== null) {
                musica.volume = volumenOriginal;
            }
        };
        window.speechSynthesis.speak(utterance);
    },

    toggleSpeech() {
        this.speechEnabled = !this.speechEnabled;
        if (this.dom.btnToggleVoz) {
            this.dom.btnToggleVoz.innerText = this.speechEnabled ? 'Desactivar voz de Profesora Acento' : 'Activar voz de Profesora Acento';
            this.dom.btnToggleVoz.style.background = this.speechEnabled ? 'linear-gradient(135deg, #059669 0%, #10b981 100%)' : 'linear-gradient(135deg, #4f46e5 0%, #6366f1 100%)';
        }
        if (this.speechEnabled && this.dom.avatarTextoMain) {
            const mensaje = 'Profesora Acento está lista. Escucha mis consejos durante el juego.';
            this.dom.avatarTextoMain.innerText = mensaje;
            this.hablar(mensaje);
        }
    },

    actualizarRacha(acierto) {
        if (acierto) {
            this.rachaActual += 1;
            if (this.rachaActual > this.mejorRacha) this.mejorRacha = this.rachaActual;
        } else {
            this.rachaActual = 0;
        }
        if (this.dom.rachaPantalla) this.dom.rachaPantalla.innerText = String(this.rachaActual);
    },

    obtenerProgresoGuardado() {
        try {
            return {
                nombre: localStorage.getItem('taller_accent_player_name') || '',
                aciertosN1: parseInt(localStorage.getItem('taller_accent_n1_correctas') || '0', 10),
                nivel2Desbloqueado: localStorage.getItem('taller_accent_passed_n1') === '1',
                mejorPct: parseInt(localStorage.getItem('taller_accent_best_pct') || '0', 10)
            };
        } catch (error) {
            console.warn('No se pudo leer el progreso guardado:', error);
            return { nombre: '', aciertosN1: 0, nivel2Desbloqueado: false };
        }
    },

    guardarProgresoNivel1() {
        try {
            localStorage.setItem('taller_accent_player_name', this.nombre);
            localStorage.setItem('taller_accent_n1_correctas', String(this.correctasN1));
            localStorage.setItem('taller_accent_passed_n1', this.correctasN1 >= this.UMbralNivel2 ? '1' : '0');
        } catch (error) {
            console.warn('No se pudo guardar el progreso:', error);
        }
        this.actualizarTablaRegistro();
    },

    mezclarBanco(array) {
        const copia = array.slice();
        for (let i = copia.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    },

    nivel2Desbloqueado() {
        const progreso = this.obtenerProgresoGuardado();
        return progreso.aciertosN1 >= this.UMbralNivel2;
    },

    actualizarTablaRegistro() {
        const progreso = this.obtenerProgresoGuardado();
        const nombreInput = this.dom.nombreAlumno.value.trim();
        const nombre = nombreInput || progreso.nombre || '-';
        const aciertos = progreso.aciertosN1;
        const desbloqueado = aciertos >= this.UMbralNivel2;

        if (this.dom.nombreTabla) this.dom.nombreTabla.innerText = nombre;
        if (this.dom.aciertosTabla) this.dom.aciertosTabla.innerText = String(aciertos);
        if (this.dom.estadoTabla) this.dom.estadoTabla.innerText = desbloqueado ? 'Desbloqueado' : 'Bloqueado (>=6 aciertos)';

        if (this.dom.btnSelectN2) {
            this.dom.btnSelectN2.disabled = !desbloqueado;
            this.dom.btnSelectN2.title = desbloqueado ? 'Nivel 2 desbloqueado' : 'Necesitas al menos 6 aciertos en Nivel 1';
            this.dom.btnSelectN2.style.opacity = desbloqueado ? '1' : '0.5';
            this.dom.btnSelectN2.style.cursor = desbloqueado ? 'pointer' : 'not-allowed';
        }
        if (this.dom.bestPctTabla) {
            this.dom.bestPctTabla.innerText = `${progreso.mejorPct}%`;
        }
    },

    regresarAPrincipal() {
        this.clearTimer();
        if (this.dom.musicaCelebracion) {
            this.dom.musicaCelebracion.pause();
            this.dom.musicaCelebracion.currentTime = 0;
        }
        this.showScreen('pantalla-registro');
        if (this.dom.btnComenzar) this.dom.btnComenzar.disabled = false;
        if (this.dom.btnSelectN1) this.dom.btnSelectN1.disabled = false;
        this.actualizarTablaRegistro();
    },

    toggleMusic() {
        const musica = this.dom.musicaFondo;
        const boton = this.dom.btnMusica;
        if (!musica || !boton) return;

        if (musica.paused) {
            musica.volume = 0.25;
            musica.play().catch(() => {});
            boton.innerText = '🔊 Música: ACTIVADA';
            boton.style.backgroundColor = '#e3faf2';
            boton.style.color = '#0ca678';
        } else {
            musica.pause();
            boton.innerText = '🔈 Música: APAGADA';
            boton.style.backgroundColor = '#f1f3f5';
            boton.style.color = '#495057';
        }
    },

    playSoundEffect(tipo) {
        if (!this.sonidosActivos || !this.audioContext) return;
        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();
        osc.connect(gain);
        gain.connect(this.audioContext.destination);

        if (tipo === 'correcto') {
            osc.frequency.setValueAtTime(880, now);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        } else if (tipo === 'incorrecto') {
            osc.frequency.setValueAtTime(220, now);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        } else if (tipo === 'activate') {
            osc.frequency.setValueAtTime(660, now);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        }

        osc.start(now);
        osc.stop(now + 0.2);
    },

    iniciarJuego() {
        this.iniciarJuegoConNivel(1);
    },

    iniciarJuegoConNivel(nivel) {
        const nombreIngresado = this.dom.nombreAlumno.value.trim();
        if (!nombreIngresado) {
            alert('¡Por favor, escribe tu nombre antes de comenzar el taller!');
            return;
        }

        this.nombre = nombreIngresado;
        this.guardadoNombre();
        this.showScreen(nivel === 1 ? 'pantalla-juego' : 'pantalla-juego2');
        if (this.dom.btnComenzar) this.dom.btnComenzar.disabled = true;
        if (this.dom.btnSelectN1) this.dom.btnSelectN1.disabled = true;
        if (this.dom.btnSelectN2) this.dom.btnSelectN2.disabled = true;

        this.rachaActual = 0;
        if (this.dom.rachaPantalla) this.dom.rachaPantalla.innerText = String(this.rachaActual);

        if (nivel === 1) {
            this.nivelActual = 1;
            this.indiceActualN1 = 0;
            this.correctasN1 = 0;
            this.erradasN1 = 0;
            this.puntajeN1 = 0;
            if (this.dom.puntosPantalla1) this.dom.puntosPantalla1.innerText = '0';
            this.bancoNivel1 = this.mezclarBanco(this.bancoNivel1);
            this.cargarNuevaPalabraN1();
        } else {
            this.nivelActual = 2;
            this.indiceActualN2 = 0;
            this.correctasN2 = 0;
            this.erradasN2 = 0;
            this.puntajeN2 = 0;
            if (this.dom.puntosPantalla2) this.dom.puntosPantalla2.innerText = '0';
            this.bancoNivel2 = this.mezclarBanco(this.bancoNivel2);
            this.cargarNuevaPalabraN2();
        }
    },

    guardadoNombre() {
        try {
            if (this.nombre) localStorage.setItem('taller_accent_player_name', this.nombre);
        } catch (error) {
            console.warn('No se pudo guardar el nombre:', error);
        }
    },

    cargarNuevaPalabraN1() {
        if (this.indiceActualN1 < this.bancoNivel1.length) {
            if (this.dom.mensajeResultado) this.dom.mensajeResultado.innerText = '';
            if (this.dom.mensajeExplicacion) this.dom.mensajeExplicacion.innerText = '';
            if (this.dom.avatarTextoN1) {
            const mensaje = 'Profesora Acento dice: observa la palabra y elige su tipo con confianza.';
            this.dom.avatarTextoN1.innerText = mensaje;
            this.hablar(mensaje);
        }
            if (this.dom.palabraPantalla) this.dom.palabraPantalla.innerText = this.bancoNivel1[this.indiceActualN1].palabra;
            if (this.dom.progresoPantalla) this.dom.progresoPantalla.innerText = String(this.indiceActualN1 + 1);
            return;
        }

        this.showScreen('pantalla-diploma1');
        document.querySelectorAll('.diploma-nombre').forEach(el => el.innerText = this.nombre);
        document.getElementById('d1-correctas').innerText = String(this.correctasN1);
        document.getElementById('d1-erradas').innerText = String(this.erradasN1);
        document.getElementById('d1-porcentaje').innerText = `${Math.round((this.correctasN1 / this.bancoNivel1.length) * 100)}%`;
        if (this.dom.musicaFondo) this.dom.musicaFondo.pause();
        if (this.dom.musicaCelebracion) {
            this.dom.musicaCelebracion.currentTime = 0;
            this.dom.musicaCelebracion.volume = 0.35;
            this.dom.musicaCelebracion.play().catch(() => {});
        }
        this.guardarProgresoNivel1();
    },

    comprobarRespuestaN1(respuestaAlumno) {
        if (this.indiceActualN1 >= this.bancoNivel1.length) return;
        const actual = this.bancoNivel1[this.indiceActualN1];
        if (this.dom.mensajeResultado) this.dom.mensajeResultado.innerText = '';
        if (this.dom.mensajeExplicacion) this.dom.mensajeExplicacion.innerText = '';
        this.disableButtonsNivel1();

        const esCorrectoN1 = respuestaAlumno === actual.tipo;
        if (esCorrectoN1) {
            if (this.dom.mensajeResultado) {
                this.dom.mensajeResultado.innerText = '¡Excelente! ¡Correcto! 🎉';
                this.dom.mensajeResultado.style.color = '#10b981';
            }
            if (this.dom.avatarTextoN1) {
                const mensaje = 'Profesora Acento: ¡Muy bien! Sigue así, estás dominando las reglas.';
                this.dom.avatarTextoN1.innerText = mensaje;
                this.hablar(mensaje);
            }
            this.puntajeN1 += 1;
            this.correctasN1 += 1;
            this.actualizarRacha(true);
            if (this.dom.puntosPantalla1) this.dom.puntosPantalla1.innerText = String(this.puntajeN1);
            this.playSoundEffect('correcto');
        } else {
            if (this.dom.mensajeResultado) {
                this.dom.mensajeResultado.innerText = `¡Casi! Escogiste ${respuestaAlumno}.`;
                this.dom.mensajeResultado.style.color = '#ef4444';
            }
            if (this.dom.avatarTextoN1) {
                const mensaje = 'Profesora Acento: no pasa nada, recuerda la sílaba tónica y vuelve a intentarlo.';
                this.dom.avatarTextoN1.innerText = mensaje;
                this.hablar(mensaje);
            }
            this.erradasN1 += 1;
            this.actualizarRacha(false);
            this.playSoundEffect('incorrecto');
        }
        this.triggerFeedback(esCorrectoN1, this.dom.palabraPantalla);

        if (this.dom.mensajeExplicacion) this.dom.mensajeExplicacion.innerText = actual.regla;
        this.indiceActualN1 += 1;

        setTimeout(() => {
            this.enableButtonsNivel1();
            this.cargarNuevaPalabraN1();
        }, 3000);
    },

    activarNivel2() {
        if (!this.nivel2Desbloqueado()) {
            alert(`Necesitas al menos ${this.UMbralNivel2} aciertos en el Nivel 1 para desbloquear Nivel 2. Regresamos al portal principal.`);
            this.showScreen('pantalla-registro');
            this.dom.nombreAlumno.value = this.nombre;
            this.actualizarTablaRegistro();
            return;
        }
        this.showScreen('pantalla-juego2');
        this.cargarNuevaPalabraN2();
    },

    cargarNuevaPalabraN2() {
        this.clearTimer();
        if (this.indiceActualN2 < this.bancoNivel2.length) {
            if (this.dom.mensajeResultado2) this.dom.mensajeResultado2.innerText = '';
            if (this.dom.mensajeExplicacion2) this.dom.mensajeExplicacion2.innerText = '';
            if (this.dom.avatarTextoN2) {
            const mensaje = 'Profesora Acento: atención al tiempo y aplica la regla correcta.';
            this.dom.avatarTextoN2.innerText = mensaje;
            this.hablar(mensaje);
        }
            if (this.dom.palabraPantalla2) this.dom.palabraPantalla2.innerText = this.bancoNivel2[this.indiceActualN2].palabra;
            this.actualizarPistaCarrera();
            this.iniciarTimerNivel2();
            return;
        }

        this.finalizarTallerCompleto();
    },

    actualizarPistaCarrera() {
        if (!this.dom.pistaCarrera) return;
        let pistaHTML = '';
        for (let i = 0; i < this.bancoNivel2.length; i += 1) {
            pistaHTML += i === this.indiceActualN2 ? '🔷 ' : '◻️ ';
        }
        pistaHTML += '⌛';
        this.dom.pistaCarrera.innerText = pistaHTML;
    },

    iniciarTimerNivel2() {
        if (!this.dom.barraTiempo) return;
        const DURACION_MS = 10 * 1000;
        const ahora = Date.now();
        this.temporizadorFin = ahora + DURACION_MS;
        this.dom.barraTiempo.style.width = '100%';
        this.dom.barraTiempo.style.background = 'linear-gradient(90deg, #10b981, #f59e0b)';

        this.temporizadorInterval = setInterval(() => {
            const ahoraInterval = Date.now();
            this.tiempoRestante = Math.max(0, (this.temporizadorFin - ahoraInterval) / 1000);
            const porcentajeTiempo = (this.tiempoRestante / 10) * 100;
            this.dom.barraTiempo.style.width = `${porcentajeTiempo}%`;
            this.dom.barraTiempo.style.background = this.tiempoRestante <= 3 ? '#ef4444' : 'linear-gradient(90deg, #10b981, #f59e0b)';

            if (this.tiempoRestante <= 0) {
                this.clearTimer();
                this.tiempoAgotadoN2();
            }
        }, 100);
    },

    clearTimer() {
        if (this.temporizadorInterval) {
            clearInterval(this.temporizadorInterval);
            this.temporizadorInterval = null;
        }
    },

    comprobarRespuestaNivel2(respuestaAlumno) {
        this.clearTimer();
        if (this.indiceActualN2 >= this.bancoNivel2.length) return;

        const actual = this.bancoNivel2[this.indiceActualN2];
        if (this.dom.mensajeResultado2) this.dom.mensajeResultado2.innerText = '';
        if (this.dom.mensajeExplicacion2) this.dom.mensajeExplicacion2.innerText = '';
        this.disableButtonsNivel2();

        const esCorrectoN2 = respuestaAlumno === actual.llevaTilde;
        if (esCorrectoN2) {
            if (this.dom.mensajeResultado2) {
                this.dom.mensajeResultado2.innerText = '¡Velocidad pura! ¡Correcto! 🏁';
                this.dom.mensajeResultado2.style.color = '#10b981';
            }
            if (this.dom.avatarTextoN2) {
                const mensaje = 'Profesora Acento: ¡Perfecto! Mantén ese ritmo.';
                this.dom.avatarTextoN2.innerText = mensaje;
                this.hablar(mensaje);
            }
            this.puntajeN2 += 1;
            this.correctasN2 += 1;
            this.actualizarRacha(true);
            if (this.dom.puntosPantalla2) this.dom.puntosPantalla2.innerText = String(this.puntajeN2);
            this.playSoundEffect('correcto');
        } else {
            if (this.dom.mensajeResultado2) {
                this.dom.mensajeResultado2.innerText = '¡Obstáculo golpeado! Incorrecto. 🛑';
                this.dom.mensajeResultado2.style.color = '#ef4444';
            }
            if (this.dom.avatarTextoN2) {
                const mensaje = 'Profesora Acento: error detectado. Usa la explicación para mejorar.';
                this.dom.avatarTextoN2.innerText = mensaje;
                this.hablar(mensaje);
            }
            this.erradasN2 += 1;
            this.actualizarRacha(false);
            this.playSoundEffect('incorrecto');
        }
        this.triggerFeedback(esCorrectoN2, this.dom.palabraPantalla2);

        if (this.dom.mensajeExplicacion2) {
            this.dom.mensajeExplicacion2.innerHTML = `${actual.regla}<br><strong>Forma correcta:</strong> ${actual.palabraCorrecta}`;
        }
        this.indiceActualN2 += 1;

        setTimeout(() => {
            this.enableButtonsNivel2();
            this.cargarNuevaPalabraN2();
        }, 4500);
    },

    tiempoAgotadoN2() {
        if (this.dom.pantallaJuego2) {
            this.dom.pantallaJuego2.classList.add('efecto-temblor');
            setTimeout(() => this.dom.pantallaJuego2.classList.remove('efecto-temblor'), 400);
        }
        if (this.dom.mensajeResultado2) {
            this.dom.mensajeResultado2.innerText = '⏰ ¡TIEMPO AGOTADO! Te distrajiste.';
            this.dom.mensajeResultado2.style.color = '#f59e0b';
        }
        if (this.dom.avatarTextoN2) {
            const mensaje = 'Profesora Acento: toma aire, la próxima ronda será mejor.';
            this.dom.avatarTextoN2.innerText = mensaje;
            this.hablar(mensaje);
        }
        if (this.dom.mensajeExplicacion2) {
            const actual = this.bancoNivel2[this.indiceActualN2];
            this.dom.mensajeExplicacion2.innerHTML = `${actual.regla}<br><strong>Forma correcta:</strong> ${actual.palabraCorrecta}`;
        }

        this.erradasN2 += 1;
        this.indiceActualN2 += 1;
        this.disableButtonsNivel2();
        setTimeout(() => {
            this.enableButtonsNivel2();
            this.cargarNuevaPalabraN2();
        }, 4500);
    },

    disableButtonsNivel1() {
        document.querySelectorAll('.boton-respuesta').forEach(button => button.disabled = true);
    },

    enableButtonsNivel1() {
        document.querySelectorAll('.boton-respuesta').forEach(button => button.disabled = false);
    },

    disableButtonsNivel2() {
        document.querySelectorAll('.btn-si-no').forEach(button => button.disabled = true);
    },

    enableButtonsNivel2() {
        document.querySelectorAll('.btn-si-no').forEach(button => button.disabled = false);
    },

    showConfetti(cantidad = 50) {
        const contenedor = document.getElementById('confetti-container');
        if (!contenedor) return;
        const colores = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#a855f7'];

        for (let i = 0; i < cantidad; i += 1) {
            const pieza = document.createElement('div');
            pieza.className = 'confetti-piece';
            const size = Math.floor(Math.random() * 8) + 8;
            const color = colores[Math.floor(Math.random() * colores.length)];
            pieza.style.width = `${size}px`;
            pieza.style.height = `${size}px`;
            pieza.style.backgroundColor = color;
            pieza.style.left = `${Math.random() * 100}%`;
            pieza.style.top = `${Math.random() * -20}%`;
            pieza.style.transform = `rotate(${Math.random() * 360}deg)`;
            pieza.style.animationDuration = `${1.1 + Math.random() * 0.6}s`;
            contenedor.appendChild(pieza);
            setTimeout(() => pieza.remove(), 1600);
        }
    },

    triggerFeedback(correcto, objetivo) {
        if (!objetivo) return;
        const clase = correcto ? 'feedback-correct' : 'feedback-wrong';
        objetivo.classList.add(clase);
        setTimeout(() => objetivo.classList.remove(clase), 500);
    },

    reiniciarNivel1() {
        this.indiceActualN1 = 0;
        this.correctasN1 = 0;
        this.erradasN1 = 0;
        this.puntajeN1 = 0;
        if (this.dom.puntosPantalla1) this.dom.puntosPantalla1.innerText = String(this.puntajeN1);
        if (this.dom.progresoPantalla) this.dom.progresoPantalla.innerText = '1';
        this.clearTimer();
        try {
            localStorage.setItem('taller_accent_n1_correctas', '0');
            localStorage.setItem('taller_accent_passed_n1', '0');
        } catch (error) {
            console.warn('No se pudo resetear el progreso:', error);
        }
        this.actualizarTablaRegistro();
    },

    setupEventListeners() {
        if (this.dom.btnMusica) this.dom.btnMusica.addEventListener('click', () => this.toggleMusic());
        if (this.dom.btnComenzar) this.dom.btnComenzar.addEventListener('click', () => this.iniciarJuego());
        if (this.dom.nombreAlumno) this.dom.nombreAlumno.addEventListener('input', () => this.actualizarTablaRegistro());
        if (this.dom.btnSelectN1) this.dom.btnSelectN1.addEventListener('click', () => this.iniciarJuegoConNivel(1));
        if (this.dom.btnSelectN2) this.dom.btnSelectN2.addEventListener('click', () => {
            if (this.nivel2Desbloqueado()) {
                this.iniciarJuegoConNivel(2);
            } else {
                alert(`Necesitas al menos ${this.UMbralNivel2} aciertos en el Nivel 1 para desbloquear Nivel 2. Regresamos al portal principal.`);
                this.reiniciarNivel1();
                this.showScreen('pantalla-registro');
                this.actualizarTablaRegistro();
            }
        });

        document.querySelectorAll('.boton-respuesta').forEach(button => {
            button.addEventListener('click', event => {
                this.comprobarRespuestaN1(event.currentTarget.dataset.answer);
            });
        });

        document.querySelectorAll('.btn-si-no').forEach(button => {
            button.addEventListener('click', event => {
                this.comprobarRespuestaNivel2(event.currentTarget.dataset.tilde === 'true');
            });
        });

        if (this.dom.btnAvanzarNivel) this.dom.btnAvanzarNivel.addEventListener('click', () => this.activarNivel2());
        if (this.dom.btnToggleVoz) this.dom.btnToggleVoz.addEventListener('click', () => this.toggleSpeech());
        if (this.dom.btnVolverPrincipal1) this.dom.btnVolverPrincipal1.addEventListener('click', () => this.regresarAPrincipal());
        if (this.dom.btnVolverPrincipal2) this.dom.btnVolverPrincipal2.addEventListener('click', () => this.regresarAPrincipal());
        if (this.dom.btnReiniciar) this.dom.btnReiniciar.addEventListener('click', () => location.reload());

        document.addEventListener('keydown', event => this.handleKeyboard(event));
    },

    handleKeyboard(event) {
        const key = event.key.toLowerCase();
        if (this.dom.pantallaJuego?.style.display === 'block') {
            if (key === '1') this.comprobarRespuestaN1('Aguda');
            if (key === '2') this.comprobarRespuestaN1('Grave');
            if (key === '3') this.comprobarRespuestaN1('Esdrújula');
        }
        if (this.dom.pantallaJuego2?.style.display === 'block') {
            if (key === 's') this.comprobarRespuestaNivel2(true);
            if (key === 'n') this.comprobarRespuestaNivel2(false);
        }
    },

    finalizarTallerCompleto() {
        this.showScreen('pantalla-diploma2');
        const totalCorrectas = this.correctasN1 + this.correctasN2;
        const totalErradas = this.erradasN1 + this.erradasN2;
        const totalPreguntas = this.bancoNivel1.length + this.bancoNivel2.length;
        const porcentajeGlobal = Math.round((totalCorrectas / totalPreguntas) * 100);

        document.querySelectorAll('.diploma-nombre').forEach(el => el.innerText = this.nombre);
        document.getElementById('d2-correctas').innerText = String(totalCorrectas);
        document.getElementById('d2-erradas').innerText = String(totalErradas);
        document.getElementById('d2-porcentaje').innerText = `${porcentajeGlobal}%`;
        if (this.dom.musicaFondo) this.dom.musicaFondo.pause();
        if (this.dom.musicaCelebracion) {
            this.dom.musicaCelebracion.currentTime = 0;
            this.dom.musicaCelebracion.volume = 0.35;
            this.dom.musicaCelebracion.play().catch(() => {});
        }
        this.showConfetti(80);

        try {
            const clave = 'taller_accent_best_pct';
            const previo = parseInt(localStorage.getItem(clave) || '0', 10);
            if (porcentajeGlobal > previo) {
                localStorage.setItem(clave, porcentajeGlobal.toString());
            }
        } catch (error) {
            console.warn('No se pudo guardar el mejor porcentaje:', error);
        }
        this.actualizarTablaRegistro();
    }
};

try {
    Juego.init();
} catch (error) {
    console.error('Error iniciando el juego:', error);
}

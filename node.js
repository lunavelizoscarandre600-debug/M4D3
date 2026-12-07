document.addEventListener('DOMContentLoaded', () => {
    const calendarGrid = document.getElementById('calendar-grid');
    const modal = document.getElementById('gift-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const modalDayLabel = document.getElementById('modal-day-label');
    const modalContent = document.getElementById('modal-content');
    const soundToggleBtn = document.getElementById('sound-toggle');

    const totalDays = 31;
    const specialDays = [24, 25, 31];

    let activeDiscAudio = null;

    function stopActiveDiscAudio() {
        if (activeDiscAudio) {
            activeDiscAudio.pause();
            activeDiscAudio.currentTime = 0;
            activeDiscAudio = null;
        }
    }

    // Determina si el día de diciembre ya llegó según la fecha actual
    function isDayUnlocked(day) {
        const now = new Date();
        const currentMonth = now.getMonth(); // 11 = diciembre
        const currentDate = now.getDate();

        if (currentMonth > 11) return true;
        if (currentMonth < 11) return false;
        return currentDate >= day;
    }

    // Contenido personalizado por día
    const giftItems = {
        1: {
            type: 'song',
            tag: 'QUIERO EMPEZAR DEDICANDOTE ESTA CANCION MI AMOR',
            title: 'SE LLAMA: ME ESTOY ENAMORANDO',
            artist: 'Escuchala con atencion mi amorshito porque esa cancion siempre me hace pensar en ti. Es un buen inicio para los regalitos que te ire dando mi nina hermosa',
            url: 'http://www.youtube.com/watch?v=IiPmyovKs9I'
        },
        2: {
            type: 'letter',
            title: 'Para mi nina hermosa',
            body: 'Mi amor, en este segundo día de diciembre quería escribirte algo especial, mi vida, porque de verdad me tienes completamente encantado con cada detalle tuyo; se que aveces me quedo bien distraído en mis propias ideas o pensando en mil cosas a la vez, pero basta que aparezcas tú, mi niña hermosha, para que se me olvide lo que estaba haciendo, se me borre cualquier distracción o problema y me derrita de cariño por mi esposhita, que es la única capaz de traerme de vuelta a la tierra con una sola sonrisa y hacer que tu esposhito se sienta el chico más afortunado y feliz de tenerte a su lado cada día. Gracias por nunca dejarme mi amorshito te amo muchiiisimo mi amor.',
            signature: 'Con todo mi amor, de tu esposhito para ti.'
        },
        3: {
            type: 'memory',
            heading: 'RECUERDAS ESO?',
            image: 'Made.jpg',
            alt: 'Recuerdo de Madelein y su esposhito abrazados',
            caption: 'Jsjsjs nos vio la milena ese dia, y la maite nos saco foto jsjsjs, hay amor..... pasamos por muchas cosas y epocas jsjsjs, te dejo la foto de regalo para este tercer dia jsjsjs. Muak TI AMO'
        },
        4: {
            type: 'vinyl',
            heading: 'VEO EN TI LA LUZ',
            sublabel: 'Toca el disco para reproducir y soltar corazones',
            audioSrc: 'Veo en ti la luz.mp3',
            message: 'Siempre quise cantar contigo esta cancion, asi que aprende la cancion para cantarlo un dia mi amor'
        },
        5: {
            type: 'poem',
            tag: 'UN POEMA NAVIDEÑO PARA MI NIÑA HERMOSA',
            title: 'La maravilla de mi Navidad',
            verses: [
                'Dice el muérdago que hoy hay maravilla,\nque anda suelta una reina de encanto sin igual,\ncon esa sonrisa que brilla más que luces\ny un toque travieso que sabe a Navidad.',
                'Qué culpa me tienes si eres tan bonita,\nni Papá Noel tiene un regalo igual,\nsi hasta cuando frunces tantito el ceño\npareces duendecita de cuento invernal.',
                'Tienes esa gracia que nadie replica,\nuna dulzura que causa alboroto,\ny en cada detalle tan linda te miras\nque ni la nieve cae tan bonito.',
                'Hermosa por fuera, preciosa por dentro,\nmi niña bonita, mi dulce tentación,\nqué lindo tenerte brillando en diciembre\nhaciendo más bella toda esta Navidad.'
            ],
            signature: 'Con todo mi cariño, tu esposhito.'
        },
        6: {
            type: 'coupon',
            storageKey: 'made_xmas_coupon_day_6',
            tag: 'VALE NAVIDEÑO ESPECIAL',
            title: 'VALE POR UNOS HELADOS',
            validity: 'VÁLIDO SOLO ESTE MARTES 8 DE DICIEMBRE',
            description: 'Este cupón es tu pase oficial para que tu esposhito te invite los helados que quieras este martes, mi amor. ¡Nos vemos el martes para disfrutarlos juntos!',
            code: 'HELADOS-MARTES-08'
        },
        7: {
            type: 'trivia',
            tag: 'MINI TRIVIA JUGUETONA',
            title: '¿QUÉ TANTO CONOCES A TU ESPOSHITO?',
            intro: 'A ver, mi niña hermosa, respondamos estas tres preguntitas rapiditas...',
            questions: [
                {
                    prompt: '1. ¿Cuál es la fecha exacta de nuestro aniversario?',
                    options: [
                        '14 de febrero',
                        '20 de septiembre',
                        '25 de diciembre'
                    ],
                    correctIndex: 1,
                    feedbackOk: '¡Esooo! 20 de septiembre, un día que nunca olvidaré mi amor.',
                    feedbackRetry: 'Casi mi vida, piénsalo bien... ¡es el 20 de septiembre!'
                },
                {
                    prompt: '2. ¿Cómo me llamas tú con tanto cariño?',
                    options: [
                        'Esposhito',
                        'Don serio',
                        'Vecino'
                    ],
                    correctIndex: 0,
                    feedbackOk: '¡Obvio! Soy tu esposhito y me encanta escuchártelo decir.',
                    feedbackRetry: 'Mmm no creo que me digas así... ¡es esposhito!'
                },
                {
                    prompt: '3. ¿Qué pasa cuando apareces tú mientras estoy distraído o pensando en mil cosas?',
                    options: [
                        'Sigo pensando en lo mismo',
                        'Me desconecto de todo y me derrito por ti',
                        'Me pongo a dormir'
                    ],
                    correctIndex: 1,
                    feedbackOk: '¡Exacto! Con una sola sonrisa tuya se me olvida todo lo demás.',
                    feedbackRetry: '¡Nope! Lo que pasa es que me derrito por mi niña hermosa.'
                }
            ],
            finalMessage: '¡Aprobada con honores, mi amor! Gracias por hacer cada día tan especial a tu lado. Te amo muchísimo.'
        }
    };

    // Motor de sonido suave offline mediante Web Audio API
    const softSound = createSoftSoundEngine();

    if (soundToggleBtn) {
        soundToggleBtn.addEventListener('click', () => {
            const enabled = softSound.toggle();
            soundToggleBtn.textContent = enabled ? 'SONIDO: ON' : 'SONIDO: OFF';
            soundToggleBtn.setAttribute('aria-pressed', String(enabled));
            soundToggleBtn.classList.toggle('is-muted', !enabled);
            if (enabled) {
                softSound.playToggle(true);
            }
        });
    }

    // Patrón ordenado sin reordenar números hacia atrás
    const sizePattern = {
        1: 'size-wide',
        2: 'size-normal',
        3: 'size-normal',
        4: 'size-normal',
        5: 'size-normal',

        6: 'size-wide',
        7: 'size-normal',
        8: 'size-normal',
        9: 'size-wide',

        10: 'size-normal',
        11: 'size-normal',
        12: 'size-normal',
        13: 'size-normal',
        14: 'size-wide',

        15: 'size-normal',
        16: 'size-normal',
        17: 'size-normal',
        18: 'size-normal',
        19: 'size-normal',
        20: 'size-normal',

        21: 'size-wide',
        22: 'size-normal',
        23: 'size-normal',
        24: 'size-wide',

        25: 'size-normal',
        26: 'size-normal',
        27: 'size-normal',
        28: 'size-normal',
        29: 'size-wide',

        30: 'size-wide',
        31: 'size-wide'
    };

    const tones = ['tone-crimson', 'tone-emerald', 'tone-slate'];

    const lockIconSvg = `
        <svg class="lock-svg" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#fef08a" stroke-width="2.4" stroke-linecap="round" />
            <rect x="5" y="10" width="14" height="11" rx="2.5" fill="#eab308" stroke="#fef08a" stroke-width="1.5" />
            <circle cx="12" cy="15.5" r="1.6" fill="#450a0a" />
        </svg>
    `;

    // 1. Generar las 31 cajas de regalo intactas con corazón numerado y candado según fecha
    for (let day = 1; day <= totalDays; day++) {
        const slot = document.createElement('div');
        const sizeClass = sizePattern[day] || 'size-normal';
        const toneClass = tones[(day - 1) % tones.length];
        const unlocked = isDayUnlocked(day);

        slot.className = `gift-slot ${sizeClass} ${toneClass}`;
        if (!unlocked) {
            slot.classList.add('is-locked');
        }
        if (specialDays.includes(day)) {
            slot.classList.add('special-day');
        }
        slot.dataset.day = day;

        const formattedDay = String(day).padStart(2, '0');
        const lockBadgeHtml = unlocked
            ? ''
            : `<span class="lock-badge" aria-hidden="true">${lockIconSvg}</span>`;

        slot.innerHTML = `
            ${lockBadgeHtml}
            <div class="gift-box">
                <div class="box-glow"></div>
                <div class="box-lid">
                    <div class="box-bow">
                        <span class="bow-knot"></span>
                    </div>
                </div>
                <div class="box-body">
                    <div class="day-badge"><span>${formattedDay}</span></div>
                </div>
            </div>
        `;

        slot.addEventListener('click', () => {
            if (!isDayUnlocked(day)) {
                handleLockedGift(slot, formattedDay);
                return;
            }
            openGift(slot, day, formattedDay);
        });

        calendarGrid.appendChild(slot);
    }

    // 2. Insertar la escena navideña (árbol, chimenea, velas, campanas, calcetines y fuego)
    const sceneSlot = document.createElement('div');
    sceneSlot.className = 'xmas-scene-slot';
    sceneSlot.setAttribute('aria-hidden', 'true');

    sceneSlot.innerHTML = `
        <svg class="xmas-scene-svg" viewBox="0 0 400 420" preserveAspectRatio="xMidYMid slice">
            <!-- Pared y piso -->
            <rect x="0" y="0" width="400" height="310" fill="#2f3236" />
            <rect x="175" y="0" width="225" height="235" fill="#232629" />
            <rect x="0" y="310" width="400" height="110" fill="#c7b8a1" />
            <rect x="255" y="235" width="145" height="75" fill="#7c5335" />

            <!-- Alfombra roja con borde dorado en primer plano -->
            <ellipse cx="205" cy="398" rx="145" ry="42" fill="#dc2626" />
            <ellipse cx="205" cy="402" rx="122" ry="30" fill="#facc15" />

            <!-- Chimenea de ladrillos -->
            <rect x="180" y="0" width="175" height="310" fill="#c85a32" />
            <g fill="#a44220" opacity="0.65">
                <rect x="180" y="18" width="42" height="14" rx="2" />
                <rect x="228" y="18" width="54" height="14" rx="2" />
                <rect x="288" y="18" width="67" height="14" rx="2" />
                <rect x="196" y="38" width="52" height="14" rx="2" />
                <rect x="254" y="38" width="56" height="14" rx="2" />
                <rect x="316" y="38" width="39" height="14" rx="2" />
                <rect x="180" y="58" width="46" height="14" rx="2" />
                <rect x="232" y="58" width="52" height="14" rx="2" />
                <rect x="290" y="58" width="65" height="14" rx="2" />
                <rect x="180" y="165" width="40" height="14" rx="2" />
                <rect x="315" y="165" width="40" height="14" rx="2" />
                <rect x="180" y="185" width="48" height="14" rx="2" />
                <rect x="307" y="185" width="48" height="14" rx="2" />
                <rect x="180" y="205" width="42" height="14" rx="2" />
                <rect x="313" y="205" width="42" height="14" rx="2" />
                <rect x="180" y="225" width="46" height="14" rx="2" />
                <rect x="309" y="225" width="46" height="14" rx="2" />
                <rect x="180" y="245" width="44" height="14" rx="2" />
                <rect x="311" y="245" width="44" height="14" rx="2" />
                <rect x="180" y="265" width="48" height="14" rx="2" />
                <rect x="307" y="265" width="48" height="14" rx="2" />
            </g>

            <!-- Repisa de madera de la chimenea -->
            <rect x="155" y="128" width="225" height="18" rx="3" fill="#9a5b32" />
            <rect x="165" y="146" width="205" height="10" fill="#7c4522" />

            <!-- Velas sobre la repisa -->
            <rect x="202" y="88" width="18" height="40" rx="3" fill="#f8fafc" />
            <rect x="224" y="76" width="18" height="52" rx="3" fill="#dc2626" />
            <rect x="316" y="78" width="18" height="50" rx="3" fill="#dc2626" />
            <rect x="316" y="86" width="18" height="7" fill="#ffffff" />
            <rect x="316" y="102" width="18" height="7" fill="#ffffff" />
            <rect x="316" y="116" width="18" height="7" fill="#ffffff" />

            <!-- Llamas de las velas -->
            <g class="candle-glow">
                <circle cx="211" cy="76" r="9" fill="#fde047" opacity="0.45" />
                <path d="M211 67 C215 73, 215 79, 211 81 C207 79, 207 73, 211 67 Z" fill="#f97316" />
                <circle cx="233" cy="64" r="9" fill="#fde047" opacity="0.45" />
                <path d="M233 55 C237 61, 237 67, 233 69 C229 67, 229 61, 233 55 Z" fill="#f97316" />
                <circle cx="325" cy="66" r="9" fill="#fde047" opacity="0.45" />
                <path d="M325 57 C329 63, 329 69, 325 71 C321 69, 321 63, 325 57 Z" fill="#f97316" />
            </g>

            <!-- Guirnalda verde y acebo en la repisa -->
            <path d="M162 128 Q215 152 268 128 Q322 152 375 128 L372 116 Q320 136 268 116 Q216 136 165 116 Z" fill="#4d9b38" />
            <circle cx="192" cy="126" r="5" fill="#dc2626" />
            <circle cx="198" cy="130" r="5" fill="#dc2626" />
            <circle cx="342" cy="126" r="5" fill="#dc2626" />
            <circle cx="348" cy="130" r="5" fill="#dc2626" />

            <!-- Campanas doradas y lazo rojo -->
            <path d="M242 128 C236 146, 228 156, 222 162 L256 166 C252 156, 250 144, 252 128 Z" fill="#f59e0b" />
            <circle cx="238" cy="167" r="5" fill="#dc2626" />
            <path d="M294 128 C300 146, 308 156, 314 162 L280 166 C284 156, 286 144, 284 128 Z" fill="#f59e0b" />
            <circle cx="298" cy="167" r="5" fill="#dc2626" />
            <polygon points="268,125 253,115 253,135" fill="#dc2626" />
            <polygon points="268,125 283,115 283,135" fill="#dc2626" />
            <circle cx="268" cy="125" r="5" fill="#b91c1c" />

            <!-- Calcetines navideños colgando -->
            <path d="M298 156 L316 156 L316 184 C316 192, 326 194, 328 202 C330 210, 320 215, 311 211 C302 207, 298 197, 298 186 Z" fill="#dc2626" />
            <rect x="296" y="150" width="22" height="8" rx="3" fill="#ffffff" />

            <path d="M332 158 L350 158 L350 186 C350 194, 360 196, 362 204 C364 212, 354 217, 345 213 C336 209, 332 199, 332 188 Z" fill="#f8fafc" />
            <rect x="330" y="152" width="22" height="8" rx="3" fill="#dc2626" />

            <!-- Boca de la chimenea y fuego animado -->
            <path d="M216 310 L216 242 A52 52 0 0 1 320 242 L320 310 Z" fill="#e6b88a" />
            <path d="M226 310 L226 246 A42 42 0 0 1 310 246 L310 310 Z" fill="#27292c" />
            <rect x="242" y="294" width="52" height="10" rx="4" fill="#5c3317" />

            <path class="flame-outer" d="M268 232 C284 252, 292 272, 282 296 L254 296 C244 274, 254 252, 268 232 Z" fill="#f97316" />
            <path class="flame-inner" d="M268 252 C277 266, 280 280, 275 296 L261 296 C256 280, 260 266, 268 252 Z" fill="#facc15" />

            <!-- Árbol de Navidad a la izquierda -->
            <rect x="82" y="325" width="44" height="32" fill="#7c4d2b" />
            <polygon points="104,48 36,148 172,148" fill="#68a832" />
            <polygon points="104,104 24,218 184,218" fill="#5d992b" />
            <polygon points="104,166 12,292 196,292" fill="#528924" />
            <polygon points="104,224 4,335 204,335" fill="#497b1f" />

            <!-- Estrella dorada en la punta del árbol -->
            <polygon points="104,24 111,42 130,43 115,55 120,73 104,63 88,73 93,55 78,43 97,42" fill="#facc15" />

            <!-- Bastones de caramelo en el árbol -->
            <path d="M74 132 L64 176" stroke="#f8fafc" stroke-width="8" stroke-linecap="round" fill="none" />
            <path d="M74 132 C76 121, 90 121, 90 132" stroke="#dc2626" stroke-width="8" stroke-linecap="round" fill="none" />

            <path d="M66 232 L54 282" stroke="#f8fafc" stroke-width="8" stroke-linecap="round" fill="none" />
            <path d="M66 232 C68 221, 82 221, 82 232" stroke="#dc2626" stroke-width="8" stroke-linecap="round" fill="none" />

            <!-- Esferas doradas y rojas en el árbol -->
            <circle cx="122" cy="148" r="11" fill="#f59e0b" />
            <circle cx="52" cy="196" r="11" fill="#f59e0b" />
            <circle cx="124" cy="222" r="11" fill="#f59e0b" />
            <circle cx="116" cy="296" r="11" fill="#f59e0b" />

            <circle cx="62" cy="118" r="6" fill="#dc2626" />
            <circle cx="136" cy="118" r="6" fill="#dc2626" />
            <circle cx="144" cy="182" r="6" fill="#dc2626" />
            <circle cx="88" cy="198" r="6" fill="#dc2626" />
            <circle cx="38" cy="248" r="6" fill="#dc2626" />
            <circle cx="156" cy="264" r="6" fill="#dc2626" />
            <circle cx="78" cy="306" r="6" fill="#dc2626" />
            <circle cx="152" cy="306" r="6" fill="#dc2626" />
        </svg>
    `;

    calendarGrid.appendChild(sceneSlot);

    // Lanza corazones flotantes alrededor del disco grande al presionarlo
    function spawnDiscHearts(stageEl) {
        const colors = ['#dc2626', '#eab308', '#e11d48', '#f43f5e'];
        const count = 14;

        for (let i = 0; i < count; i++) {
            const heart = document.createElement('span');
            heart.className = 'disc-floating-heart';
            heart.setAttribute('aria-hidden', 'true');

            const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
            const distance = 75 + Math.random() * 68;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance - 28;
            const scale = 0.75 + Math.random() * 0.65;
            const color = colors[i % colors.length];

            heart.style.setProperty('--tx', `${tx.toFixed(1)}px`);
            heart.style.setProperty('--ty', `${ty.toFixed(1)}px`);
            heart.style.setProperty('--h-scale', scale.toFixed(2));
            heart.style.backgroundColor = color;

            stageEl.appendChild(heart);
            setTimeout(() => heart.remove(), 1150);
        }
    }

    // 3. Renderizar contenido del modal según el día
    function renderDayContent(day) {
        stopActiveDiscAudio();
        modalContent.innerHTML = '';
        const item = giftItems[day];
        if (!item) return;

        if (item.type === 'song') {
            const card = document.createElement('div');
            card.className = 'song-gift-card';

            const tagEl = document.createElement('span');
            tagEl.className = 'song-gift-tag';
            tagEl.textContent = item.tag;

            const titleEl = document.createElement('h2');
            titleEl.className = 'song-gift-title';
            titleEl.textContent = item.title;

            const artistEl = document.createElement('p');
            artistEl.className = 'song-gift-artist';
            artistEl.textContent = item.artist;

            const linkEl = document.createElement('a');
            linkEl.className = 'song-gift-btn';
            linkEl.href = item.url;
            linkEl.target = '_blank';
            linkEl.rel = 'noopener noreferrer';
            linkEl.textContent = 'ESCUCHAR EN YOUTUBE';

            card.append(tagEl, titleEl, artistEl, linkEl);
            modalContent.appendChild(card);
        } else if (item.type === 'letter') {
            const wrapper = document.createElement('div');
            wrapper.className = 'scroll-letter-wrapper';

            const topRod = document.createElement('div');
            topRod.className = 'scroll-rod';

            const parchment = document.createElement('div');
            parchment.className = 'scroll-parchment';

            const tagEl = document.createElement('span');
            tagEl.className = 'scroll-tag';
            tagEl.textContent = item.tag;

            const titleEl = document.createElement('h2');
            titleEl.className = 'scroll-title';
            titleEl.textContent = item.title;

            const bodyEl = document.createElement('p');
            bodyEl.className = 'scroll-body';
            bodyEl.textContent = item.body;

            const sigEl = document.createElement('p');
            sigEl.className = 'scroll-signature';
            sigEl.textContent = item.signature;

            parchment.append(tagEl, titleEl, bodyEl, sigEl);

            const bottomRod = document.createElement('div');
            bottomRod.className = 'scroll-rod';

            wrapper.append(topRod, parchment, bottomRod);
            modalContent.appendChild(wrapper);
        } else if (item.type === 'memory') {
            const card = document.createElement('div');
            card.className = 'memory-gift-card';

            const headingEl = document.createElement('h2');
            headingEl.className = 'memory-heading';
            headingEl.textContent = item.heading;

            const topHearts = document.createElement('div');
            topHearts.className = 'memory-hearts-row';
            topHearts.setAttribute('aria-hidden', 'true');
            topHearts.innerHTML = `
                <span class="css-heart"></span>
                <span class="css-heart heart-gold"></span>
                <span class="css-heart heart-rose"></span>
                <span class="css-heart heart-gold"></span>
                <span class="css-heart"></span>
            `;

            const frameEl = document.createElement('div');
            frameEl.className = 'memory-photo-frame';
            frameEl.innerHTML = `
                <span class="css-heart memory-corner-heart top-left" aria-hidden="true"></span>
                <span class="css-heart heart-gold memory-corner-heart top-right" aria-hidden="true"></span>
                <span class="css-heart heart-rose memory-corner-heart bottom-left" aria-hidden="true"></span>
                <span class="css-heart memory-corner-heart bottom-right" aria-hidden="true"></span>
            `;

            const imgEl = document.createElement('img');
            imgEl.src = item.image;
            imgEl.alt = item.alt;
            frameEl.appendChild(imgEl);

            const captionEl = document.createElement('p');
            captionEl.className = 'memory-caption';
            captionEl.textContent = item.caption;

            card.append(headingEl, topHearts, frameEl, captionEl);
            modalContent.appendChild(card);
        } else if (item.type === 'vinyl') {
            const card = document.createElement('div');
            card.className = 'vinyl-gift-card';

            const headingEl = document.createElement('h2');
            headingEl.className = 'vinyl-heading';
            headingEl.textContent = item.heading;

            const sublabelEl = document.createElement('span');
            sublabelEl.className = 'vinyl-sublabel';
            sublabelEl.textContent = item.sublabel;

            const stageEl = document.createElement('div');
            stageEl.className = 'vinyl-stage';

            const discBtn = document.createElement('button');
            discBtn.type = 'button';
            discBtn.className = 'vinyl-disc-btn';
            discBtn.setAttribute('aria-label', 'Reproducir canción y soltar corazones');
            discBtn.innerHTML = `
                <span class="vinyl-label-center">
                    <span class="vinyl-center-heart" aria-hidden="true"></span>
                    <span class="vinyl-state-text">TOCAR</span>
                </span>
            `;

            const audioEl = document.createElement('audio');
            audioEl.src = item.audioSrc;
            audioEl.preload = 'auto';
            activeDiscAudio = audioEl;

            const stateTextEl = discBtn.querySelector('.vinyl-state-text');

            const syncPlayingUI = (playing) => {
                discBtn.classList.toggle('is-playing', playing);
                if (stateTextEl) {
                    stateTextEl.textContent = playing ? 'SONANDO' : 'TOCAR';
                }
            };

            discBtn.addEventListener('click', () => {
                spawnDiscHearts(stageEl);

                if (audioEl.paused) {
                    audioEl.play().then(() => {
                        syncPlayingUI(true);
                    }).catch(() => {
                        syncPlayingUI(false);
                    });
                } else {
                    audioEl.pause();
                    syncPlayingUI(false);
                }
            });

            audioEl.addEventListener('ended', () => {
                syncPlayingUI(false);
            });

            const messageEl = document.createElement('p');
            messageEl.className = 'vinyl-message';
            messageEl.textContent = item.message;

            stageEl.append(discBtn, audioEl);
            card.append(headingEl, sublabelEl, stageEl, messageEl);
            modalContent.appendChild(card);
        } else if (item.type === 'poem') {
            const card = document.createElement('div');
            card.className = 'poem-gift-card';

            const ornamentRow = document.createElement('div');
            ornamentRow.className = 'poem-holly-row';
            ornamentRow.setAttribute('aria-hidden', 'true');
            ornamentRow.innerHTML = `
                <span class="poem-star"></span>
                <span class="poem-berry"></span>
                <span class="poem-berry berry-center"></span>
                <span class="poem-berry"></span>
                <span class="poem-star"></span>
            `;

            const tagEl = document.createElement('span');
            tagEl.className = 'poem-tag';
            tagEl.textContent = item.tag;

            const titleEl = document.createElement('h2');
            titleEl.className = 'poem-title';
            titleEl.textContent = item.title;

            const stanzasEl = document.createElement('div');
            stanzasEl.className = 'poem-stanzas';

            item.verses.forEach((verseText) => {
                const pEl = document.createElement('p');
                pEl.className = 'poem-stanza';
                pEl.textContent = verseText;
                stanzasEl.appendChild(pEl);
            });

            const sigEl = document.createElement('p');
            sigEl.className = 'poem-signature';
            sigEl.textContent = item.signature;

            card.append(ornamentRow, tagEl, titleEl, stanzasEl, sigEl);
            modalContent.appendChild(card);
        } else if (item.type === 'coupon') {
            const isRedeemed = localStorage.getItem(item.storageKey) === 'true';

            const ticket = document.createElement('div');
            ticket.className = 'coupon-ticket-card';
            if (isRedeemed) {
                ticket.classList.add('is-redeemed');
            }

            const topBadge = document.createElement('span');
            topBadge.className = 'coupon-tag';
            topBadge.textContent = item.tag;

            const iceCreamBadge = document.createElement('div');
            iceCreamBadge.className = 'coupon-icecream-badge';
            iceCreamBadge.setAttribute('aria-hidden', 'true');
            iceCreamBadge.innerHTML = `
                <svg viewBox="0 0 64 64" class="icecream-svg">
                    <polygon points="22,34 42,34 32,60" fill="#d97706" stroke="#92400e" stroke-width="2" />
                    <line x1="25" y1="40" x2="38" y2="44" stroke="#92400e" stroke-width="1.5" />
                    <line x1="39" y1="40" x2="26" y2="44" stroke="#92400e" stroke-width="1.5" />
                    <line x1="28" y1="48" x2="36" y2="51" stroke="#92400e" stroke-width="1.5" />
                    <circle cx="25" cy="27" r="10" fill="#fda4af" />
                    <circle cx="39" cy="27" r="10" fill="#fef08a" />
                    <circle cx="32" cy="19" r="11" fill="#ffffff" />
                    <circle cx="32" cy="8" r="3.5" fill="#dc2626" />
                </svg>
            `;

            const titleEl = document.createElement('h2');
            titleEl.className = 'coupon-title';
            titleEl.textContent = item.title;

            const validityEl = document.createElement('div');
            validityEl.className = 'coupon-validity-pill';
            validityEl.textContent = item.validity;

            const descEl = document.createElement('p');
            descEl.className = 'coupon-desc';
            descEl.textContent = item.description;

            const tearLine = document.createElement('div');
            tearLine.className = 'coupon-tear-line';
            tearLine.innerHTML = `<span>${item.code}</span>`;

            const redeemBtn = document.createElement('button');
            redeemBtn.type = 'button';
            redeemBtn.className = 'coupon-redeem-btn';

            const updateCouponButton = (redeemed) => {
                ticket.classList.toggle('is-redeemed', redeemed);
                redeemBtn.textContent = redeemed
                    ? 'CANJEADO — HELADOS ESTE MARTES'
                    : 'MARCAR COMO CANJEADO';
            };

            updateCouponButton(isRedeemed);

            redeemBtn.addEventListener('click', () => {
                const currentlyRedeemed = localStorage.getItem(item.storageKey) === 'true';
                const nextState = !currentlyRedeemed;
                localStorage.setItem(item.storageKey, String(nextState));
                updateCouponButton(nextState);
                if (nextState) {
                    softSound.playOpen();
                } else {
                    softSound.playClose();
                }
            });

            ticket.append(topBadge, iceCreamBadge, titleEl, validityEl, descEl, tearLine, redeemBtn);
            modalContent.appendChild(ticket);
        } else if (item.type === 'trivia') {
            const card = document.createElement('div');
            card.className = 'trivia-gift-card';

            const tagEl = document.createElement('span');
            tagEl.className = 'trivia-tag';
            tagEl.textContent = item.tag;

            const titleEl = document.createElement('h2');
            titleEl.className = 'trivia-title';
            titleEl.textContent = item.title;

            const introEl = document.createElement('p');
            introEl.className = 'trivia-intro';
            introEl.textContent = item.intro;

            const progressEl = document.createElement('div');
            progressEl.className = 'trivia-progress';

            const questionBox = document.createElement('div');
            questionBox.className = 'trivia-question-box';

            const promptEl = document.createElement('p');
            promptEl.className = 'trivia-prompt';

            const optionsList = document.createElement('div');
            optionsList.className = 'trivia-options';

            const feedbackEl = document.createElement('p');
            feedbackEl.className = 'trivia-feedback';

            const nextBtn = document.createElement('button');
            nextBtn.type = 'button';
            nextBtn.className = 'trivia-next-btn';
            nextBtn.style.display = 'none';

            const finishBox = document.createElement('div');
            finishBox.className = 'trivia-finish-box';
            finishBox.style.display = 'none';

            const finishMsgEl = document.createElement('p');
            finishMsgEl.className = 'trivia-finish-message';
            finishMsgEl.textContent = item.finalMessage;

            const restartBtn = document.createElement('button');
            restartBtn.type = 'button';
            restartBtn.className = 'trivia-restart-btn';
            restartBtn.textContent = 'JUGAR DE NUEVO';

            finishBox.append(finishMsgEl, restartBtn);
            questionBox.append(promptEl, optionsList, feedbackEl, nextBtn);
            card.append(tagEl, titleEl, introEl, progressEl, questionBox, finishBox);
            modalContent.appendChild(card);

            let currentIdx = 0;
            let answeredCorrectly = false;

            const renderQuestion = (idx) => {
                const q = item.questions[idx];
                answeredCorrectly = false;
                progressEl.textContent = `PREGUNTA ${idx + 1} DE ${item.questions.length}`;
                promptEl.textContent = q.prompt;
                feedbackEl.textContent = '';
                feedbackEl.className = 'trivia-feedback';
                nextBtn.style.display = 'none';
                optionsList.innerHTML = '';

                q.options.forEach((optText, optIdx) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'trivia-option-btn';
                    btn.textContent = optText;

                    btn.addEventListener('click', () => {
                        if (answeredCorrectly) return;

                        if (optIdx === q.correctIndex) {
                            answeredCorrectly = true;
                            btn.classList.add('is-correct');
                            feedbackEl.textContent = q.feedbackOk;
                            feedbackEl.className = 'trivia-feedback is-ok';
                            softSound.playOpen();

                            const isLast = idx === item.questions.length - 1;
                            nextBtn.textContent = isLast ? 'VER SORPRESA FINAL' : 'SIGUIENTE PREGUNTA';
                            nextBtn.style.display = 'inline-block';
                        } else {
                            btn.classList.add('is-wrong');
                            feedbackEl.textContent = q.feedbackRetry;
                            feedbackEl.className = 'trivia-feedback is-retry';
                            softSound.playClose();
                        }
                    });

                    optionsList.appendChild(btn);
                });
            };

            nextBtn.addEventListener('click', () => {
                if (currentIdx < item.questions.length - 1) {
                    currentIdx += 1;
                    renderQuestion(currentIdx);
                } else {
                    questionBox.style.display = 'none';
                    progressEl.textContent = '¡TRIVIA COMPLETADA!';
                    finishBox.style.display = 'flex';
                    softSound.playOpen();
                }
            });

            restartBtn.addEventListener('click', () => {
                currentIdx = 0;
                finishBox.style.display = 'none';
                questionBox.style.display = 'flex';
                renderQuestion(0);
            });

            renderQuestion(0);
        }
    }

    // 4. Reacción al tocar un regalo bloqueado con candado
    function handleLockedGift(slotElement, formattedDay) {
        softSound.playClose();
        slotElement.classList.remove('shake-lock');
        void slotElement.offsetWidth;
        slotElement.classList.add('shake-lock');

        modalDayLabel.textContent = `DÍA ${formattedDay}`;
        modalContent.innerHTML = `
            <div class="locked-gift-card">
                <span class="locked-gift-tag">REGALO BLOQUEADO</span>
                <h2 class="locked-gift-title">AÚN NO ES EL DIA MI AMOR</h2>
                <p class="locked-gift-text">Este candado se abrirá automáticamente cuando llegue el ${Number(formattedDay)} de diciembre mi vida.</p>
            </div>
        `;
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
    }

    // 5. Función de apertura de caja y despliegue de la ventana modal
    function openGift(slotElement, day, formattedDay) {
        const wasAlreadyOpen = slotElement.classList.contains('is-open');
        slotElement.classList.add('is-open');

        if (!wasAlreadyOpen) {
            softSound.playOpen();
        } else {
            softSound.playReopen();
        }

        modalDayLabel.textContent = `DÍA ${formattedDay}`;
        renderDayContent(day);

        const delay = wasAlreadyOpen ? 90 : 420;
        setTimeout(() => {
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
        }, delay);
    }

    // 6. Cerrar la ventana modal con sonido suave de cierre
    function closeGiftModal() {
        stopActiveDiscAudio();
        if (modal.classList.contains('active')) {
            softSound.playClose();
        }
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
    }

    closeModalBtn.addEventListener('click', closeGiftModal);

    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeGiftModal();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && modal.classList.contains('active')) {
            closeGiftModal();
        }
    });

    // 7. Nieve cayendo delante de los regalos sin bloquear clics
    initSnowfall();
});

function createSoftSoundEngine() {
    let ctx = null;
    let enabled = true;

    function getContext() {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        if (!ctx) {
            ctx = new AudioCtx();
        }
        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }
        return ctx;
    }

    function tone(freq, startOffset, duration, peakGain, type = 'sine') {
        if (!enabled) return;
        const audioCtx = getContext();
        if (!audioCtx) return;

        const now = audioCtx.currentTime + startOffset;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(peakGain, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.02);
    }

    return {
        toggle() {
            enabled = !enabled;
            return enabled;
        },
        playOpen() {
            tone(523.25, 0.0, 0.24, 0.045, 'sine');
            tone(659.25, 0.06, 0.28, 0.04, 'sine');
            tone(783.99, 0.12, 0.36, 0.035, 'triangle');
        },
        playReopen() {
            tone(587.33, 0.0, 0.18, 0.03, 'sine');
            tone(783.99, 0.05, 0.22, 0.025, 'sine');
        },
        playClose() {
            tone(523.25, 0.0, 0.16, 0.032, 'sine');
            tone(392.0, 0.06, 0.22, 0.028, 'sine');
        },
        playToggle(isNowOn) {
            if (isNowOn) {
                tone(659.25, 0.0, 0.14, 0.03, 'sine');
            }
        }
    };
}

function initSnowfall() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const flakes = [];
    const flakeCount = 85;

    for (let i = 0; i < flakeCount; i++) {
        flakes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() * 2.8 + 1.2,
            speedY: Math.random() * 0.9 + 0.35,
            swaySpeed: Math.random() * 0.015 + 0.005,
            swayOffset: Math.random() * Math.PI * 2,
            swayAmplitude: Math.random() * 0.6 + 0.25,
            alpha: Math.random() * 0.55 + 0.3
        });
    }

    let tick = 0;

    function drawSnow() {
        ctx.clearRect(0, 0, width, height);
        tick += 1;

        for (const flake of flakes) {
            flake.y += flake.speedY;
            flake.x += Math.sin(tick * flake.swaySpeed + flake.swayOffset) * flake.swayAmplitude;

            if (flake.y > height + 6) {
                flake.y = -6;
                flake.x = Math.random() * width;
            }
            if (flake.x > width + 6) flake.x = -6;
            if (flake.x < -6) flake.x = width + 6;

            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
            ctx.fill();
        }

        requestAnimationFrame(drawSnow);
    }

    drawSnow();
}
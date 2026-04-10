/* =============================================
   ONE ESCENCIAL | TEST PLATFORM – app.js
   ============================================= */

'use strict';

// ─── COLOR PALETTE ──────────────────────────────────────────────────────────
const COLORS = { A: '#F23A7A', B: '#2AB0C9', C: '#FBBE00', D: '#E78522' };
const OPT_LETTERS = ['A', 'B', 'C', 'D'];

// ─── TEST DATA ───────────────────────────────────────────────────────────────
const TESTS = {

  1: {
    name: 'Test de Superpoderes',
    label: '⚡ Superpoderes',
    accentColor: '#F23A7A',
    folder: 'test1',
    mode: 'points',   // sum points to determine result
    questions: [
      {
        text: '¿Qué cualidad valorás más?',
        opts: ['Fuerza', 'Inteligencia', 'Velocidad', 'Voluntad'],
        vals: [1, 2, 3, 4]
      },
      {
        text: 'Tu clima ideal:',
        opts: ['Tormenta', 'Noche clara', 'Día soleado', 'Atardecer'],
        vals: [1, 2, 3, 4]
      },
      {
        text: '¿Cómo resolvés un problema?',
        opts: ['De frente', 'Analizando', 'Rápido', 'Pensando en otros'],
        vals: [1, 2, 3, 4]
      },
      {
        text: 'Un elemento que te representa:',
        opts: ['Tierra', 'Aire', 'Fuego', 'Agua'],
        vals: [1, 2, 3, 4]
      },
      {
        text: 'En un equipo sos...',
        opts: ['El escudo', 'El estratega', 'El explorador', 'El guía'],
        vals: [1, 2, 3, 4]
      },
      {
        text: '¿Qué te da miedo?',
        opts: ['La debilidad', 'La ignorancia', 'Estar quieto', 'La soledad'],
        vals: [1, 2, 3, 4]
      },
      {
        text: 'Tu color preferido:',
        opts: ['Rojo', 'Azul', 'Amarillo', 'Verde'],
        vals: [1, 2, 3, 4]
      },
      {
        text: '¿Qué preferirías tener?',
        opts: ['Ser invencible', 'Ser invisible', 'Viajar en el tiempo', 'Leer mentes'],
        vals: [1, 2, 3, 4]
      },
      {
        text: 'Tu mayor defecto:',
        opts: ['Impulsividad', 'Frialdad', 'Distracción', 'Inseguridad'],
        vals: [1, 2, 3, 4]
      },
      {
        text: 'Tu lema personal:',
        opts: ['"Yo puedo"', '"Yo sé"', '"Ya voy"', '"Nosotros"'],
        vals: [1, 2, 3, 4]
      }
    ],
    results: [
      {
        min: 10, max: 17,
        name: 'Súper Fuerza e Invulnerabilidad',
        image: 'respuesta1',
        desc: 'Sos un tanque, nada te detiene. Tu poder radica en la fuerza bruta y la resistencia absoluta. Cuando decidís algo, vas hasta el final sin importar los obstáculos.',
        color: '#F23A7A'
      },
      {
        min: 18, max: 25,
        name: 'Tecnopatía y Genio',
        image: 'respuesta2',
        desc: 'Tu superpoder es controlar máquinas con la mente. La tecnología obedece tu voluntad y tu inteligencia no tiene límites. Sos el estratega del futuro.',
        color: '#2AB0C9'
      },
      {
        min: 26, max: 33,
        name: 'Supervelocidad',
        image: 'respuesta3',
        desc: 'Sos energía pura, siempre un paso adelante. Nadie puede seguirte el ritmo. Tu mente y tu cuerpo operan a una velocidad que el mundo apenas puede percibir.',
        color: '#FBBE00'
      },
      {
        min: 34, max: 40,
        name: 'Telequinesis y Empatía',
        image: 'respuesta4',
        desc: 'Tu poder viene del control mental y espiritual. Podés mover objetos con la mente y sentir lo que otros sienten. Tu conexión con el universo es única.',
        color: '#E78522'
      }
    ]
  },

  2: {
    name: 'Héroe Marvel',
    label: '🛡️ Héroe Marvel',
    accentColor: '#2AB0C9',
    folder: 'test2',
    mode: 'majority',  // most chosen letter determines result
    questions: [
      {
        text: '¿Cuál es el origen de tus habilidades?',
        opts: ['Entrenamiento y disciplina', 'Tecnología propia', 'Un accidente', 'Genética']
      },
      {
        text: '¿Cuál es tu lugar favorito?',
        opts: ['La calle', 'Un laboratorio', 'Una ciudad cosmopolita', 'El espacio']
      },
      {
        text: '¿Qué harías con una Gema del Infinito?',
        opts: ['Esconderla para que nadie la use', 'Estudiarla científicamente', 'Usarla para ayudar', 'Protegerla a cualquier costo']
      },
      {
        text: 'Tu mayor motivación en la vida:',
        opts: ['Justicia', 'Progreso', 'Responsabilidad', 'Honor']
      },
      {
        text: '¿Cuál es tu estilo de combate?',
        opts: ['Artes marciales', 'Armadura / Gadgets', 'Fuerza bruta', 'Poderes místicos']
      },
      {
        text: '¿Sos solitario o de equipo?',
        opts: ['Muy solitario', 'Líder de equipo', 'Buen compañero', 'Mentor de otros']
      },
      {
        text: '¿Qué te hace enojar?',
        opts: ['El crimen', 'Que me contradigan', 'El bullying', 'La traición']
      },
      {
        text: '¿Cuál es tu transporte ideal?',
        opts: ['Moto', 'Jet privado', 'Columpiarme / Correr', 'Teletransportación']
      },
      {
        text: '¿Cuál fue tu mayor sacrificio?',
        opts: ['Tu identidad', 'Tu fortuna', 'Tu vida normal', 'Tu paz interior']
      },
      {
        text: '¿Cómo te ven los demás?',
        opts: ['Serio y directo', 'Arrogante pero brillante', 'Divertido y cercano', 'Sabio y misterioso']
      }
    ],
    results: [
      {
        letter: 'A',
        name: 'Punisher / Daredevil',
        image: 'respuesta1',
        desc: 'Sos el vigilante urbano, serio y directo. Creés en la justicia aunque tengas que ir solo contra todos. Tu fuerza está en la determinación y en tu entrenamiento incansable.',
        color: '#F23A7A'
      },
      {
        letter: 'B',
        name: 'Iron Man',
        image: 'respuesta2',
        desc: 'Sos el ingenio personificado. Amás los desafíos técnicos y siempre encontrás una solución innovadora. Sos arrogante con razón: tu brillantez no tiene límites.',
        color: '#2AB0C9'
      },
      {
        letter: 'C',
        name: 'Spider-Man',
        image: 'respuesta3',
        desc: 'Sos el héroe del pueblo, humilde y resiliente. Con un gran poder viene una gran responsabilidad y vos lo tomás muy en serio. Tu corazón es tu mayor superpoder.',
        color: '#FBBE00'
      },
      {
        letter: 'D',
        name: 'Thor / Dr. Strange',
        image: 'respuesta4',
        desc: 'Sos un líder nato con una visión más allá de lo evidente. Tu comprensión del universo es profunda y tu poder es tan inmenso como tu responsabilidad con el cosmos.',
        color: '#E78522'
      }
    ]
  },

  3: {
    name: 'Princesa Disney',
    label: '👑 Princesa Disney',
    accentColor: '#FBBE00',
    folder: 'test3',
    mode: 'majority',
    questions: [
      {
        text: '¿Cuál es tu sueño?',
        opts: ['Libertad total', 'Conocimiento sin límites', 'Emprender y trabajar duro', 'Descubrir quién soy']
      },
      {
        text: '¿Cómo sería tu compañero ideal?',
        opts: ['Alguien que me siga el ritmo', 'Alguien que me escuche', 'Alguien que trabaje conmigo', 'Un animal fiel']
      },
      {
        text: '¿A dónde irías de vacaciones?',
        opts: ['Al bosque o montaña', 'A una biblioteca antigua', 'A una ciudad vibrante', 'Al mar']
      },
      {
        text: '¿Cuál es tu talento principal?',
        opts: ['Deporte y puntería', 'Curiosidad e investigación', 'Cocina / Negocios', 'Valentía frente al peligro']
      },
      {
        text: '¿Qué suele detenerte?',
        opts: ['Las reglas injustas', 'La rutina', 'La falta de tiempo', 'El miedo al qué dirán']
      },
      {
        text: 'Tu outfit ideal sería:',
        opts: ['Cómodo para moverme', 'Clásico y elegante', 'Profesional y poderoso', 'Con mucha personalidad']
      },
      {
        text: 'Si ves a alguien en problemas:',
        opts: ['Peleo por esa persona', 'Busco una solución lógica', 'Organizo un plan de ayuda', 'La escucho y la acompaño']
      },
      {
        text: '¿Qué valorás más en los demás?',
        opts: ['Valentía', 'Honestidad', 'Esfuerzo', 'Autenticidad']
      },
      {
        text: '¿Cuál fue tu mayor reto?',
        opts: ['Romper tradiciones', 'Salir de mi zona de confort', 'Lograr mis metas sola', 'Aceptarme como soy']
      },
      {
        text: '¿Cuál es tu frase favorita?',
        opts: ['"Yo decido mi destino"', '"Hay algo más allá"', '"Con trabajo se logra"', '"Libre soy"']
      }
    ],
    results: [
      {
        letter: 'A',
        name: 'Mérida / Mulán',
        image: 'respuesta1',
        desc: 'Sos independiente, guerrera y no necesitás que nadie te rescate. Rompés moldes y trazás tu propio camino con valentía. Tu fortaleza viene de adentro y no hay regla que te detenga.',
        color: '#F23A7A'
      },
      {
        letter: 'B',
        name: 'Bella / Rapunzel',
        image: 'respuesta2',
        desc: 'Sos curiosa, creativa y siempre ves belleza donde otros no. Tu mente es tu mayor tesoro. Amás aprender, crear y conectar con el mundo de formas que nadie más imagina.',
        color: '#2AB0C9'
      },
      {
        letter: 'C',
        name: 'Tiana',
        image: 'respuesta3',
        desc: 'Sos la mujer de acción, trabajadora y enfocada en tus metas reales. No esperás que nadie te salve: vos construís tu propio camino con esfuerzo, talento y determinación.',
        color: '#FBBE00'
      },
      {
        letter: 'D',
        name: 'Elsa / Moana',
        image: 'respuesta4',
        desc: 'Sos poderosa y líder nata. Tu camino es descubrir tu propio potencial sin límites. Tenés una conexión especial con algo más grande que vos misma y el mundo te llama a grandes destinos.',
        color: '#E78522'
      }
    ]
  }
};

// ─── STATE ───────────────────────────────────────────────────────────────────
let currentTest    = null;
let currentQ       = 0;
let answers        = [];   // array of {val, letter} per question
let selectedOption = null;

// ─── NAVIGATION ──────────────────────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function goHome() {
  currentTest = null;
  currentQ    = 0;
  answers     = [];
  showScreen('screen-home');
}

// ─── START TEST ───────────────────────────────────────────────────────────────
function startTest(testId) {
  currentTest    = TESTS[testId];
  currentQ       = 0;
  answers        = [];
  selectedOption = null;

  document.getElementById('test-label').textContent = currentTest.label;

  buildProgressDots();
  renderQuestion();
  showScreen('screen-test');
}

function restartTest() {
  const testId = Object.keys(TESTS).find(k => TESTS[k] === currentTest);
  startTest(parseInt(testId));
}

// ─── PROGRESS DOTS ────────────────────────────────────────────────────────────
function buildProgressDots() {
  const container = document.getElementById('progress-dots');
  container.innerHTML = '';
  currentTest.questions.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'pdot';
    dot.id = `pdot-${i}`;
    container.appendChild(dot);
  });
}

function updateProgress() {
  const total   = currentTest.questions.length;
  const pct     = (currentQ / total) * 100;
  document.getElementById('progress-fill').style.width = pct + '%';
  document.getElementById('q-counter').textContent = `${currentQ + 1} / ${total}`;

  // Update dots
  for (let i = 0; i < total; i++) {
    const dot = document.getElementById(`pdot-${i}`);
    dot.className = 'pdot';
    if (i < currentQ)       dot.classList.add('answered');
    else if (i === currentQ) dot.classList.add('current');
  }
}

// ─── RENDER QUESTION ─────────────────────────────────────────────────────────
function renderQuestion() {
  selectedOption = null;

  const q   = currentTest.questions[currentQ];
  const qEl = document.getElementById('question-text');
  const oEl = document.getElementById('options-grid');

  // Animate question card
  const card = document.getElementById('question-card');
  card.style.animation = 'none';
  void card.offsetWidth; // reflow
  card.style.animation = '';

  qEl.textContent = q.text;
  oEl.innerHTML   = '';

  // Option colors cycle
  const optColorCycle = [COLORS.A, COLORS.B, COLORS.C, COLORS.D];

  q.opts.forEach((opt, i) => {
    const letter = OPT_LETTERS[i];
    const color  = optColorCycle[i];

    const btn = document.createElement('button');
    btn.className  = 'option-btn';
    btn.id         = `opt-${i}`;
    btn.style.setProperty('--opt-color', color);

    btn.innerHTML = `
      <span class="opt-letter" style="background:${color}">${letter}</span>
      <span class="opt-text">${opt}</span>
    `;

    btn.addEventListener('click', () => selectOption(i, letter, color, q.vals ? q.vals[i] : null));
    oEl.appendChild(btn);
  });

  updateProgress();
}

// ─── SELECT OPTION ────────────────────────────────────────────────────────────
function selectOption(idx, letter, color, val) {
  if (selectedOption !== null) return; // already answered

  selectedOption = idx;

  // Visual feedback
  document.querySelectorAll('.option-btn').forEach((b, i) => {
    b.classList.toggle('selected', i === idx);
    if (i !== idx) b.style.opacity = '0.45';
  });

  // Store answer
  answers.push({ letter, val: val !== null ? val : idx + 1 });

  // Advance after short delay
  setTimeout(() => advanceQuestion(), 560);
}

// ─── ADVANCE ──────────────────────────────────────────────────────────────────
function advanceQuestion() {
  currentQ++;
  if (currentQ < currentTest.questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// ─── CALCULATE RESULT ─────────────────────────────────────────────────────────
function calcResult() {
  if (currentTest.mode === 'points') {
    const total = answers.reduce((sum, a) => sum + a.val, 0);
    return currentTest.results.find(r => total >= r.min && total <= r.max)
           || currentTest.results[currentTest.results.length - 1];
  }

  // majority mode
  const count = { A: 0, B: 0, C: 0, D: 0 };
  answers.forEach(a => { count[a.letter]++; });
  const maxLetter = Object.keys(count).reduce((a, b) => count[a] >= count[b] ? a : b);
  return currentTest.results.find(r => r.letter === maxLetter)
         || currentTest.results[0];
}

// ─── SHOW RESULT ──────────────────────────────────────────────────────────────
function showResult() {
  const result = calcResult();
  const folder = `resultadosimagenes/${currentTest.folder}`;

  // Set CSS var for glow color
  document.getElementById('screen-result').style.setProperty('--result-color', result.color);

  // Name
  document.getElementById('result-name').textContent = result.name;
  document.getElementById('result-name').style.color = result.color;
  document.getElementById('result-name').style.textShadow = `3px 3px 0 ${hexToRgba(result.color, 0.35)}`;

  // Description
  document.getElementById('result-description').textContent = result.desc;

  // Image – try .png, fallback to .jpg, fallback to placeholder
  const img = document.getElementById('result-image');
  img.style.animation = 'none';
  void img.offsetWidth;
  img.style.animation = '';

  const tryExtensions = ['png', 'jpg', 'jpeg', 'webp'];
  loadImageWithFallback(img, folder, result.image, tryExtensions);

  showScreen('screen-result');
  launchConfetti(result.color);
}

function loadImageWithFallback(imgEl, folder, name, exts) {
  if (!exts.length) {
    // all failed: show a colored placeholder
    imgEl.src = buildPlaceholderSVG(imgEl.style.color || '#F23A7A');
    return;
  }
  const ext = exts[0];
  const src = `${folder}/${name}.${ext}`;
  const tester = new Image();
  tester.onload  = () => { imgEl.src = src; };
  tester.onerror = () => loadImageWithFallback(imgEl, folder, name, exts.slice(1));
  tester.src = src;
}

function buildPlaceholderSVG(color) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'>
    <rect width='400' height='300' rx='20' fill='${color}22'/>
    <text x='50%' y='50%' font-size='80' text-anchor='middle' dominant-baseline='middle'>🏆</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(svg);
}

// ─── CONFETTI ─────────────────────────────────────────────────────────────────
function launchConfetti(accentColor) {
  // Create or reuse canvas
  let canvas = document.getElementById('confetti-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'confetti-canvas';
    document.body.appendChild(canvas);
  }
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');

  const colors = ['#F23A7A', '#FBBE00', '#2AB0C9', '#E78522', '#FEFEFE', accentColor];
  const pieces = Array.from({ length: 120 }, () => ({
    x:   Math.random() * canvas.width,
    y:   Math.random() * -canvas.height,
    w:   Math.random() * 10 + 5,
    h:   Math.random() * 6 + 3,
    r:   Math.random() * Math.PI * 2,
    rv:  (Math.random() - 0.5) * 0.15,
    vx:  (Math.random() - 0.5) * 3,
    vy:  Math.random() * 4 + 2,
    col: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.col;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.rv;
      if (p.y > canvas.height) { p.y = -20; p.x = Math.random() * canvas.width; }
    });
    frame++;
    if (frame < 180) requestAnimationFrame(draw);
    else { ctx.clearRect(0, 0, canvas.width, canvas.height); }
  }
  draw();
}

// ─── UTILS ───────────────────────────────────────────────────────────────────
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

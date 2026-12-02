// 1. LOS 25 REGALOS Y MENSAJES DE JOSHIMAR PARA MIA (MI VIDA)
const sorpresas = [
  {
    dia: 1,
    tipo: "💌 Carta inicial",
    titulo: "El comienzo de nuestro diciembre",
    mensaje: "Hoy empieza nuestra cuenta regresiva favorita, mi Vida. Quise prepararte este rinconcito para recordarte cada día cuánto te amo y lo feliz que me hace caminar contigo."
  },
  {
    dia: 2,
    tipo: "🎶 Nuestra música",
    titulo: "Una canción para pensarte",
    mensaje: "Cada vez que escucho esta melodía me acuerdo de tu sonrisa y de lo bonito que se detiene el tiempo cuando estamos juntos.",
    link: "https://open.spotify.com/intl-es/track/5HCGrYR7g9u2X9Ju83yQLm?si=9c2d34df9a4c46e8",
    linkTexto: "Escuchar en Spotify 🎧"
  },
  {
    dia: 3,
    tipo: "👑 Recuerdo especial",
    titulo: "El recuerdo más bonito: tus quince años",
    mensaje: "Todavía tengo en mi mente lo mágico que fue tu quinceaños este 28 de noviembre, mi Vida. Verte tan feliz, radiante y celebrando una etapa tan especial es uno de los recuerdos más hermosos que guardo en mi corazón. Qué privilegio fue acompañarte en un día así."
  },
  {
    dia: 4,
    tipo: "✨ Lo que amo de ti",
    titulo: "Tu sonrisa ilumina todo",
    mensaje: "No importa qué tan largo o pesado haya sido mi día; basta con verte sonreír o escuchar tu voz para que todo vuelva a estar en calma."
  },
  {
    dia: 5,
    tipo: "📸 Recuerdos",
    titulo: "Nuestros momentos favoritos",
    mensaje: "Si pudiera guardar en un frasco todos los instantes que hemos vivido juntos, tendría el tesoro más grande del mundo. Gracias por cada recuerdo, mi Vida."
  },
  {
    dia: 6,
    tipo: "🎟️ Vale secreto",
    titulo: "Noche de películas y abrazos",
    mensaje: "Prepara tu pijama más cómoda porque este vale se canjea por una maratón de tus películas favoritas, snacks ricos y muchos abrazos.",
    cupon: "CUPÓN VÁLIDO POR: 1 Noche de cine en casa con tus snacks favoritos 🍿🎬"
  },
  {
    dia: 7,
    tipo: "💌 Carta corta",
    titulo: "Primera semana de diciembre contigo",
    mensaje: "Ya llevamos siete días de este mes y mi único pensamiento sigue siendo el mismo: qué suerte tan bonita tuve al encontrarte en esta vida."
  },
  {
    dia: 8,
    tipo: "🎟️ Vale secreto",
    titulo: "Vale por un masaje relajante",
    mensaje: "Para esos días en los que necesitas desconectarte del mundo y descansar. Canjeable en cualquier momento, sin fecha de vencimiento.",
    cupon: "CUPÓN VÁLIDO POR: 20 minutos de masaje relajante sin interrupciones 💆‍♀️✨"
  },
  {
    dia: 9,
    tipo: "🌟 Admiración",
    titulo: "5 cosas que admiro de ti",
    mensaje: "Admiro tu nobleza, tu forma tan linda de ver la vida, tu fuerza cuando te propones algo, tu ternura y la paz que transmites con solo estar cerca."
  },
  {
    dia: 10,
    tipo: "🌠 Deseo",
    titulo: "Un deseo para nosotros",
    mensaje: "Mi mayor deseo no cabe debajo de un árbol de Navidad: es seguir cumpliendo metas, pasar cada día a tu lado y celebrando muchos diciembres más tomados de la mano."
  },
  {
    dia: 11,
    tipo: "💫 Detalles únicos",
    titulo: "Esa chispa tan tuya que me encanta",
    mensaje: "Adoro cómo te emocionas cuando me cuentas algo que te gusta, tu sentido del humor y esa forma tan espontánea que tienes de hacer que cualquier conversación conmigo sea el mejor momento de mi día."
  },
  {
    dia: 12,
    tipo: "💌 Pensando en ti",
    titulo: "A mitad de camino hacia Navidad",
    mensaje: "Quería recordarte hoy que eres mi persona favorita, mi mejor compañía y el motivo de mis mejores sonrisas. Te amo muchísimo, Mi Vida."
  },
  {
    dia: 13,
    tipo: "🎟️ Vale secreto",
    titulo: "Paseo al atardecer",
    mensaje: "Canjea este vale para salir a caminar sin prisa, conversar de todo, tomar fotos bonitas y disfrutar de la tarde juntos.",
    cupon: "CUPÓN VÁLIDO POR: 1 Paseo al atardecer + fotos juntos 🌅📷"
  },
  {
    dia: 14,
    tipo: "🤍 Gratitud",
    titulo: "Gracias por ser mi paz",
    mensaje: "Gracias por escucharme, por apoyarme y por hacerme sentir en casa cada vez que estoy a tu lado. Contigo todo es más bonito y más sencillo."
  },
  {
    dia: 15,
    tipo: "🎟️ Vale del corazón",
    titulo: "Vale por un audio largo o carta solo para ti",
    mensaje: "Cuando quieras escuchar cuánto te amo aunque estemos ocupados, canjea este vale: te grabaré una nota de voz larga o te escribiré una carta contándote todo lo que siento por ti y cada detalle que me enamoró de ti, mi Vida.",
    cupon: "CUPÓN VÁLIDO POR: 1 Audio largo o carta escrita por Joshimar para Mia 🎙️💌"
  },
  {
    dia: 16,
    tipo: "✨ Detalles",
    titulo: "Tu mirada es mi lugar favorito",
    mensaje: "Hay miradas que dicen más que mil palabras, y la tuya tiene esa magia que me enamora una y otra vez cada día."
  },
  {
    dia: 17,
    tipo: "✨ Lo que eres",
    titulo: "Orgulloso de ti",
    mensaje: "Quería dedicarte estas líneas solo para decirte lo mucho que me enorgullece estar contigo, Mia. Admiro tu corazón, tu inteligencia y la forma tan auténtica en la que enfrentas cada día. Nunca cambies esa esencia tan bonita que tienes."
  },
  {
    dia: 18,
    tipo: "🎄 Cuenta regresiva",
    titulo: "Faltan 7 días para Navidad",
    mensaje: "La magia de diciembre se siente diferente desde que estás en mi vida. Cada día a tu lado se siente como un regalo adelantado."
  },
  {
    dia: 19,
    tipo: "💫 Promesa",
    titulo: "Mi promesa para ti",
    mensaje: "Te prometo cuidarte, respetarte, celebrar tus logros como míos y estar siempre ahí para sostener tu mano en los días buenos y en los difíciles."
  },
  {
    dia: 20,
    tipo: "🎟️ Vale explorador",
    titulo: "Vale por descubrir un lugar nuevo y comer delicioso",
    mensaje: "El mundo está lleno de rincones bonitos esperando a que los conozcamos juntos. Canjea este vale para ir a comer algo espectacular en un sitio nuevo y disfrutar del paisaje y de nuestra compañía, mi Vida.",
    cupon: "CUPÓN VÁLIDO POR: 1 Salida a explorar un rincón bonito + comida deliciosa para dos 🌎❤️"
  },
  {
    dia: 21,
    tipo: "💌 Carta del año",
    titulo: "Lo mejor de mi 2026 fuiste tú",
    mensaje: "Cuando mire atrás y recuerde este año, sin duda alguna los momentos contigo serán mis capítulos favoritos. Gracias por regalarme tanto amor, mi Vida."
  },
  {
    dia: 22,
    tipo: "🎟️ Vale comodín",
    titulo: "Vale por un deseo libre",
    mensaje: "Este es un comodín dorado: puedes pedir lo que tú quieras (un plan, un favor, un regalo o una salida) y se cumple sin excusas.",
    cupon: "CUPÓN DORADO: 1 Deseo libre a elección de Mia 🌟🎟️"
  },
  {
    dia: 23,
    tipo: "❤️ Ternura",
    titulo: "Casi es Nochebuena, mi Vida",
    mensaje: "Faltan apenas dos días para Navidad y no puedo dejar de agradecer por tener a una mujer tan maravillosa, dulce y única a mi lado."
  },
  {
    dia: 24,
    tipo: "🕯️ Nochebuena",
    titulo: "Víspera de Navidad a tu lado",
    mensaje: "Esta noche cuando mire las luces navideñas, mi único pensamiento será agradecer por ti. Eres el abrazo más cálido y el hogar más bonito que pude pedir."
  },
  {
    dia: 25,
    tipo: "🎄 Feliz Navidad",
    titulo: "¡Feliz Navidad, mi Vida!",
    mensaje: "Llegamos al día 25, pero nuestra historia apenas sigue escribiendo sus mejores páginas. Eres mi regalo más grande hoy y siempre. Te amo con todo mi corazón, Mia. — Con amor, Joshimar ❤️✨"
  }
];

// 2. CONFIGURACIÓN DE FECHA Y DESBLOQUEO AUTOMÁTICO POR DÍA (Diciembre 2026)
// Cambia MODO_PRUEBA a true solo si quieres probar abrir todas; al volver a false se bloquean de nuevo
const MODO_PRUEBA = false;
const STORAGE_KEY = 'adviento_mia_2026_oficial';

function obtenerDiaActual() {
  if (MODO_PRUEBA) return 25;
  const ahora = new Date();
  if (ahora.getFullYear() > 2026) return 25;
  if (ahora.getFullYear() === 2026 && ahora.getMonth() === 11) {
    return Math.min(ahora.getDate(), 25);
  }
  return 0;
}

let diaActual = obtenerDiaActual();

// Cargar progreso limpio (borra automáticamente días futuros si quedaron de alguna prueba)
let abiertas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
if (!MODO_PRUEBA) {
  abiertas = abiertas.filter(dia => dia >= 1 && dia <= diaActual);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(abiertas));
}

// ICONOS SVG (Candado cerrado, candado abierto y check)
const ICONO_CANDADO = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
    <path d="M8 11V7a4 4 0 0 1 8 0v4"></path>
  </svg>
`;

const ICONO_DESBLOQUEADO = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <rect x="4" y="11" width="16" height="10" rx="2.5"></rect>
    <path d="M8 11V7a4 4 0 0 1 7.4-2.1"></path>
  </svg>
`;

const ICONO_CHECK = `
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
`;

// 3. MÚSICA DE FONDO LOCAL (cancion.mp3) CON CONTROL DE SILENCIO
const bgMusic = document.getElementById('bg-music');
const btnSound = document.getElementById('toggle-sound');
let musicaSilenciada = false;

bgMusic.volume = 0.6;

function iniciarMusica() {
  if (musicaSilenciada) return;
  bgMusic.play()
    .then(() => {
      btnSound.textContent = '🔊 Música: Activa';
    })
    .catch(() => {
      btnSound.textContent = '▶️ Toca para música';
    });
}

bgMusic.addEventListener('error', () => {
  btnSound.textContent = '⚠️ Falta cancion.mp3';
});

window.addEventListener('load', iniciarMusica);

document.addEventListener('click', () => {
  if (!musicaSilenciada && bgMusic.paused) {
    iniciarMusica();
  }
});

document.addEventListener('touchstart', () => {
  if (!musicaSilenciada && bgMusic.paused) {
    iniciarMusica();
  }
});

btnSound.addEventListener('click', (e) => {
  e.stopPropagation();
  if (musicaSilenciada || bgMusic.paused) {
    musicaSilenciada = false;
    bgMusic.muted = false;
    bgMusic.play()
      .then(() => {
        btnSound.textContent = '🔊 Música: Activa';
      })
      .catch(() => {
        btnSound.textContent = '⚠️ Falta cancion.mp3';
      });
  } else {
    musicaSilenciada = true;
    bgMusic.pause();
    btnSound.textContent = '🔇 Música: Silenciada';
  }
});

// 4. GENERAR LUCES NAVIDEÑAS
const lightsContainer = document.getElementById('lights');
const colores = ['#ff595e', '#ffca3a', '#8ac926', '#5ce1b8', '#ff924c'];
for (let i = 0; i < 28; i++) {
  const bulb = document.createElement('div');
  bulb.className = 'bulb';
  bulb.style.backgroundColor = colores[i % colores.length];
  bulb.style.boxShadow = `0 0 10px ${colores[i % colores.length]}`;
  bulb.style.animationDelay = `${(i % 5) * 0.3}s`;
  lightsContainer.appendChild(bulb);
}

// 5. EFECTO DE PARTÍCULAS / CONFETI AL ABRIR REGALO
function lanzarParticulas(x, y) {
  const emojis = ['✨', '❤️', '🎄', '🎁', '❄️', '💫'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'floating-particle';
    p.textContent = emojis[i % emojis.length];
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    const angle = (Math.PI * 2 * i) / 14;
    const dist = 60 + Math.random() * 70;
    p.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--dy', `${Math.sin(angle) * dist - 30}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1400);
  }
}

// 6. RENDERIZAR CUADRÍCULA DE 25 DÍAS CON CANDADITO
const grid = document.getElementById('calendar-grid');

function renderGrid() {
  diaActual = obtenerDiaActual();
  grid.innerHTML = '';

  sorpresas.forEach((item, index) => {
    const card = document.createElement('div');
    const desbloqueada = item.dia <= diaActual;
    // Solo puede marcarse como abierta si su día ya llegó
    const yaAbierta = desbloqueada && abiertas.includes(item.dia);
    const esHoy = item.dia === diaActual;

    card.className = `day-card ${desbloqueada ? 'unlocked' : 'locked'} ${yaAbierta ? 'opened' : ''} ${esHoy ? 'is-today' : ''}`;
    card.style.animationDelay = `${index * 0.03}s`;

    let estadoTexto = `Se abre el ${item.dia} de dic.`;
    let badgeClass = 'badge-lock';
    let iconoSvg = ICONO_CANDADO;

    if (yaAbierta) {
      estadoTexto = 'Abierta · Ver de nuevo';
      badgeClass = 'badge-opened';
      iconoSvg = ICONO_CHECK;
    } else if (desbloqueada) {
      estadoTexto = esHoy ? '¡Disponible hoy! Toca para abrir' : '¡Lista para abrir!';
      badgeClass = 'badge-unlocked';
      iconoSvg = ICONO_DESBLOQUEADO;
    }

    card.innerHTML = `
      <div class="day-top">
        <span class="day-number">${item.dia}</span>
        <span class="status-badge ${badgeClass}" title="${desbloqueada ? 'Casilla disponible' : `Bloqueada hasta el ${item.dia} de diciembre`}">
          ${iconoSvg}
        </span>
      </div>
      <div class="day-body">
        <div class="day-preview">${item.titulo}</div>
        <div class="day-status">${estadoTexto}</div>
      </div>
    `;

    card.addEventListener('click', (e) => {
      const diaActualAhora = obtenerDiaActual();
      if (item.dia <= diaActualAhora) {
        if (diaActualAhora !== diaActual) {
          renderGrid();
        }
        abrirSorpresa(item, e.clientX, e.clientY);
      } else {
        card.classList.remove('shake');
        void card.offsetWidth;
        card.classList.add('shake');

        const statusEl = card.querySelector('.day-status');
        statusEl.textContent = `Aún con candado · Abre el ${item.dia} de dic.`;
        statusEl.classList.add('status-warn');
        setTimeout(() => {
          statusEl.textContent = `Se abre el ${item.dia} de dic.`;
          statusEl.classList.remove('status-warn');
        }, 1600);
      }
    });

    grid.appendChild(card);
  });

  actualizarProgreso();
}

function abrirSorpresa(item, x = window.innerWidth / 2, y = window.innerHeight / 2) {
  if (item.dia > obtenerDiaActual()) return;

  const esNueva = !abiertas.includes(item.dia);
  if (esNueva) {
    abiertas.push(item.dia);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(abiertas));
    renderGrid();
  }

  lanzarParticulas(x, y);

  document.getElementById('modal-day').textContent = `Día ${item.dia} de Diciembre`;
  document.getElementById('modal-type').textContent = item.tipo || '🎁 Sorpresa';
  document.getElementById('modal-title').textContent = item.titulo;
  document.getElementById('modal-body').textContent = item.mensaje;

  const extra = document.getElementById('modal-extra');
  extra.innerHTML = '';

  if (item.cupon) {
    extra.innerHTML += `<div class="coupon-ticket">${item.cupon}</div>`;
  }

  if (item.link) {
    extra.innerHTML += `<a href="${item.link}" target="_blank" rel="noopener" class="btn-primary" style="display:inline-block;margin-top:16px;text-decoration:none;">${item.linkTexto || 'Abrir enlace'}</a>`;
  }

  document.getElementById('modal').classList.add('active');
}

function actualizarProgreso() {
  const hoy = new Date();
  const esDiciembre = hoy.getMonth() === 11;
  const abiertasValidas = abiertas.filter(d => d <= diaActual);
  const count = abiertasValidas.length;

  document.getElementById('opened-count').textContent = count;
  document.getElementById('progress-fill').style.width = `${(count / 25) * 100}%`;

  const textoFecha = esDiciembre
    ? `Hoy es ${hoy.getDate()} de diciembre · Tienes ${diaActual} casilla(s) desbloqueada(s).`
    : `Preparado con amor para diciembre · ${diaActual} casilla(s) disponible(s).`;

  document.getElementById('fecha-actual-texto').textContent = textoFecha;
}

// 7. CONTADOR REGRESIVO DINÁMICO + DESBLOQUEO AUTOMÁTICO A MEDIANOCHE
function actualizarContador() {
  const nuevoDia = obtenerDiaActual();
  if (nuevoDia !== diaActual) {
    renderGrid();
  }

  const ahora = new Date();
  const titleEl = document.getElementById('countdown-title');
  const subtitleEl = document.getElementById('countdown-subtitle');

  if (ahora.getMonth() === 11 && ahora.getDate() >= 25) {
    titleEl.textContent = "¡Feliz Navidad, mi Vida! 🎄❤️";
    subtitleEl.textContent = "Todas las 25 sorpresas de diciembre ya están desbloqueadas para ti.";
    document.getElementById('days').textContent = '00';
    document.getElementById('hours').textContent = '00';
    document.getElementById('minutes').textContent = '00';
    document.getElementById('seconds').textContent = '00';
    return;
  }

  let objetivo;
  if (ahora.getMonth() < 11 && ahora.getFullYear() === 2026) {
    objetivo = new Date(2026, 11, 1, 0, 0, 0);
    titleEl.textContent = "Cuenta regresiva para iniciar diciembre";
    subtitleEl.textContent = "El Día 1 se desbloqueará automáticamente al iniciar el mes.";
  } else {
    objetivo = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + 1, 0, 0, 0);
    const siguienteDia = Math.min(diaActual + 1, 25);
    titleEl.textContent = `Falta poquito para abrir el Día ${siguienteDia}`;
    subtitleEl.textContent = "La siguiente casilla se desbloquea automáticamente a la medianoche.";
  }

  const diff = Math.max(0, objetivo - ahora);
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / 1000 / 60) % 60);
  const s = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = String(d).padStart(2, '0');
  document.getElementById('hours').textContent = String(h).padStart(2, '0');
  document.getElementById('minutes').textContent = String(m).padStart(2, '0');
  document.getElementById('seconds').textContent = String(s).padStart(2, '0');
}

setInterval(actualizarContador, 1000);
renderGrid();
actualizarContador();

// 8. EVENTOS DEL MODAL Y BOTONES
const modal = document.getElementById('modal');

document.getElementById('close-modal').addEventListener('click', () => {
  modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.classList.remove('active');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('active')) {
    modal.classList.remove('active');
  }
});

document.getElementById('btn-hoy').addEventListener('click', (e) => {
  const diaHoy = Math.max(1, obtenerDiaActual());
  const sorpresaHoy = sorpresas.find(s => s.dia === diaHoy);
  if (sorpresaHoy && diaHoy <= obtenerDiaActual()) {
    abrirSorpresa(sorpresaHoy, e.clientX, e.clientY);
  }
});

document.getElementById('btn-love').addEventListener('click', (e) => {
  lanzarParticulas(e.clientX, e.clientY);
  const btn = e.currentTarget;
  btn.textContent = '¡Guardado con mucho amor! 💖';
  setTimeout(() => {
    btn.textContent = 'Guardar en mi corazón ❤️';
  }, 1800);
});

// 9. NIEVE SUTIL EN CANVAS
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let copos = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

for (let i = 0; i < 45; i++) {
  copos.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 1,
    speedY: Math.random() * 0.7 + 0.3,
    speedX: (Math.random() - 0.5) * 0.4
  });
}

function animarNieve() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  copos.forEach(c => {
    ctx.moveTo(c.x, c.y);
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    c.y += c.speedY;
    c.x += c.speedX;
    if (c.y > canvas.height) {
      c.y = -5;
      c.x = Math.random() * canvas.width;
    }
  });
  ctx.fill();
  requestAnimationFrame(animarNieve);
}
animarNieve();
// ==========================================
// 1. NAVEGACIÓN ENTRE LOS 3 SEGMENTOS
// ==========================================
const tabBtns = document.querySelectorAll('.tab-btn');
const views = document.querySelectorAll('.ui-view');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    views.forEach(v => v.classList.remove('active'));

    btn.classList.add('active');
    const target = btn.getAttribute('data-view');
    document.getElementById(target).classList.add('active');
  });
});

// ==========================================
// 2. INTERFAZ COTIDIANO: RUTA RÁPIDA Y CONTRASTE
// ==========================================
function calcularRutaRapida(destino, modo, tiempo) {
  const panel = document.getElementById('cotidiano-result');
  const titulo = document.getElementById('ruta-titulo');
  const detalle = document.getElementById('ruta-detalle');

  panel.classList.remove('hidden');
  titulo.textContent = `Ruta Óptima hacia ${destino}`;
  detalle.innerHTML = `<strong>Modo recomendado:</strong> ${modo} • <strong>Tiempo total:</strong> ${tiempo}. Sin incidentes en el trayecto.`;
}

const toggleSunBtn = document.getElementById('toggle-sun-mode');
let sunMode = true;
toggleSunBtn.addEventListener('click', () => {
  sunMode = !sunMode;
  toggleSunBtn.textContent = sunMode
    ? '☀️ Contraste Máximo: ACTIVADO'
    : '🌤️ Contraste Estándar';
  document.body.style.filter = sunMode ? 'contrast(1.08)' : 'none';
});

// ==========================================
// 3. INTERFAZ OCUPADO: ASISTENTE DE VOZ REAL Y SIMULADO
// ==========================================
const voiceBtn = document.getElementById('voice-btn');
const voiceBtnLabel = document.getElementById('voice-btn-label');
const userSpeechText = document.getElementById('user-speech-text');
const assistantReplyText = document.getElementById('assistant-reply-text');

function responderEnVozAlta(textoRespuesta) {
  assistantReplyText.textContent = textoRespuesta;
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(textoRespuesta);
    utterance.lang = 'es-ES';
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  }
}

function procesarConsultaVoz(pregunta) {
  userSpeechText.textContent = `"${pregunta}"`;
  const q = pregunta.toLowerCase();

  let respuesta = 'Todos los servicios principales operan con normalidad. El próximo autobús llega en 4 minutos.';
  if (q.includes('ciclovía') || q.includes('bici')) {
    respuesta = 'La ciclovía principal está libre y sin incidentes. En la estación 14 quedan 2 bicicletas disponibles.';
  } else if (q.includes('rojo') || q.includes('demora') || q.includes('incidencia')) {
    respuesta = 'Alerta: El Corredor Rojo tiene el tramo Este suspendido por obras. Usa el Corredor Azul sin demoras.';
  } else if (q.includes('metropolitano') || q.includes('bus')) {
    respuesta = 'El Metropolitano Troncal opera con normalidad. Próxima unidad en estación en 3 minutos.';
  }

  responderEnVozAlta(respuesta);
}

function simularVoz(frase) {
  procesarConsultaVoz(frase);
}

voiceBtn.addEventListener('click', () => {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    simularVoz('¿Hay demoras en el Corredor Rojo?');
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = 'es-ES';
  recognition.start();

  voiceBtn.classList.add('listening');
  voiceBtnLabel.textContent = 'ESCUCHANDO...';

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    procesarConsultaVoz(transcript);
  };

  recognition.onend = () => {
    voiceBtn.classList.remove('listening');
    voiceBtnLabel.textContent = 'TOCAR Y HABLAR';
  };
});

// ==========================================
// 4. INTERFAZ ADULTO MAYOR: FLUJO PASO A PASO
// ==========================================
function seleccionarDestinoMayor(destino, bus, tarifa, estado) {
  document.getElementById('senior-step-1').classList.add('hidden');
  document.getElementById('senior-step-2').classList.remove('hidden');
  document.getElementById('senior-step-badge').textContent = 'Paso 2 de 2 — Información confirmada';

  document.getElementById('senior-dest-title').textContent = `Viaje hacia: ${destino}`;
  document.getElementById('senior-bus-name').textContent = bus;
  document.getElementById('senior-fare').textContent = tarifa;

  const alertBox = document.getElementById('senior-alert-box');

  if (estado === 'OPERANDO') {
    alertBox.style.backgroundColor = '#16A34A';
    alertBox.textContent = '✅ PUEDE SALIR TRANQUILO: El autobús está pasando con normalidad cada 5 minutos.';
  } else if (estado === 'DEMORA') {
    alertBox.style.backgroundColor = '#EA580C';
    alertBox.textContent = '⚠️ ESPERE UN MOMENTO EN CASA: Hay tráfico lento en la avenida. El autobús tardará 15 minutos en llegar.';
  } else {
    alertBox.style.backgroundColor = '#DC2626';
    alertBox.textContent = '🛑 NO SALGA TODAVÍA: Este servicio está suspendido temporalmente por reparaciones en la vía.';
  }
}

function volverPaso1Mayor() {
  document.getElementById('senior-step-2').classList.add('hidden');
  document.getElementById('senior-step-1').classList.remove('hidden');
  document.getElementById('senior-step-badge').textContent = 'Paso 1 de 2 — Muy fácil y seguro';
}

// ==========================================
// 5. FEEDBACK GLOBAL EN TIEMPO REAL SIMULADO
// ==========================================
const mensajesEnVivo = [
  'EN VIVO: Corredor Azul operando con normalidad (cada 4 min) • Ciclovía Av. Arequipa despejada.',
  'AVISO EN VIVO: Corredor Rojo Tramo Este suspendido por obras • Evite acudir a paraderos de ese tramo.',
  'EN VIVO: Estación de Bicicletas #14 con 2 unidades disponibles • Metropolitano sin demoras.'
];
let msgIndex = 0;

setInterval(() => {
  msgIndex = (msgIndex + 1) % mensajesEnVivo.length;
  document.getElementById('live-feedback-text').textContent = mensajesEnVivo[msgIndex];
}, 6000);
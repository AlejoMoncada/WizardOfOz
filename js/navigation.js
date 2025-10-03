// Sistema de navegación entre páginas

const Navigation = {
  // Páginas disponibles
  pages: {
    home: '/index.html',
    bandeja: '/pages/1-bandeja.html',
    clasificacion: '/pages/2-clasificacion.html',
    chat: '/pages/3-chat-ia.html',
    historicos: '/pages/4-casos-historicos.html',
    confirmacion: '/pages/5-confirmacion.html',
    envio: '/pages/6-envio.html',
    bpm: '/pages/7-bpm.html'
  },

  // Navegar a una página específica
  goTo(page) {
    if (this.pages[page]) {
      window.location.href = this.pages[page];
    } else {
      console.error(`Página ${page} no encontrada`);
    }
  },

  // Volver a la página anterior
  goBack() {
    window.history.back();
  },

  // Obtener query params de la URL
  getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
  },

  // Navegar con parámetros
  goToWithParams(page, params = {}) {
    if (this.pages[page]) {
      const url = new URL(this.pages[page], window.location.origin);
      Object.keys(params).forEach(key => {
        url.searchParams.append(key, params[key]);
      });
      window.location.href = url.toString();
    }
  },

  // Iniciar flujo con un caso específico
  startCase(casoId) {
    Storage.setCasoActivo(casoId);
    Storage.clearAll();
    Storage.setStartTime();
    Storage.addMetric('case_started', { casoId });
    this.goTo('bandeja');
  },

  // Flujo típico de navegación
  flow: {
    // Desde selector inicial → Bandeja
    selectCase(casoId) {
      Navigation.startCase(casoId);
    },

    // Desde bandeja → Ver correo → Clasificación
    viewEmail(casoId) {
      Storage.setCasoActivo(casoId);
      Storage.addMetric('email_viewed', { casoId });
      Navigation.goTo('clasificacion');
    },

    // Desde clasificación → Chat
    classify(clasificacion) {
      Storage.setClasificacion(clasificacion);
      Storage.addMetric('classification_done', { clasificacion });
      Navigation.goTo('chat');
    },

    // Desde chat → Ver históricos
    viewHistoricos() {
      Storage.addMetric('historicos_viewed');
      Navigation.goTo('historicos');
    },

    // Desde históricos → Volver a chat
    backToChat() {
      Navigation.goTo('chat');
    },

    // Desde chat → Confirmación (cuando aprueba respuesta)
    approveResponse(respuesta) {
      Storage.setRespuesta(respuesta);
      Storage.addMetric('response_approved', { length: respuesta.length });
      Navigation.goTo('confirmacion');
    },

    // Desde confirmación → Envío
    confirmSend() {
      Storage.addMetric('send_confirmed');
      Navigation.goTo('envio');
    },

    // Desde envío → BPM (registro final)
    sendEmail() {
      Storage.addMetric('email_sent');
      Navigation.goTo('bpm');
    },

    // Desde BPM → Volver a inicio
    finishCase() {
      const metrics = Storage.getMetrics();
      console.log('📊 Métricas del caso:', metrics);
      Storage.addMetric('case_finished');
      // Aquí podrías enviar las métricas a un servidor
      Storage.reset();
      Navigation.goTo('home');
    }
  }
};

// Función helper para cargar el caso activo desde cualquier página
function loadActiveCase() {
  const casoId = Storage.getCasoActivo();
  if (!casoId) {
    console.warn('No hay caso activo, redirigiendo a inicio...');
    Navigation.goTo('home');
    return null;
  }
  return getCasoById(casoId);
}

// Función helper para añadir event listeners de navegación
function setupNavigation() {
  // Botones de "volver"
  document.querySelectorAll('[data-nav="back"]').forEach(btn => {
    btn.addEventListener('click', () => Navigation.goBack());
  });

  // Links de navegación en footer
  document.querySelectorAll('[data-nav]').forEach(link => {
    const destination = link.getAttribute('data-nav');
    if (destination && destination !== 'back') {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        Navigation.goTo(destination);
      });
    }
  });
}

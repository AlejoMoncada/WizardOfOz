// Sistema de gestión de estado usando localStorage

const Storage = {
  // Guardar caso actualmente seleccionado
  setCasoActivo(casoId) {
    localStorage.setItem('casoActivo', casoId);
  },

  // Obtener caso activo
  getCasoActivo() {
    return localStorage.getItem('casoActivo');
  },

  // Guardar clasificación (puede ser la de IA o modificada por usuario)
  setClasificacion(clasificacion) {
    localStorage.setItem('clasificacion', clasificacion);
  },

  getClasificacion() {
    return localStorage.getItem('clasificacion');
  },

  // Guardar prioridad
  setPrioridad(prioridad) {
    localStorage.setItem('prioridad', prioridad);
  },

  getPrioridad() {
    return localStorage.getItem('prioridad');
  },

  // Guardar respuesta (puede ser la de IA o editada por usuario)
  setRespuesta(respuesta) {
    localStorage.setItem('respuesta', respuesta);
  },

  getRespuesta() {
    return localStorage.getItem('respuesta');
  },

  // Marcar si la respuesta fue editada por el usuario
  setRespuestaEditada(editada) {
    localStorage.setItem('respuestaEditada', editada ? 'true' : 'false');
  },

  isRespuestaEditada() {
    return localStorage.getItem('respuestaEditada') === 'true';
  },

  // Marcar si la clasificación fue editada por el usuario
  setClasificacionEditada(editada) {
    localStorage.setItem('clasificacionEditada', editada ? 'true' : 'false');
  },

  isClasificacionEditada() {
    return localStorage.getItem('clasificacionEditada') === 'true';
  },

  // Guardar historial de interacciones con el chat
  addChatInteraction(message, isUser) {
    const chatHistory = this.getChatHistory();
    chatHistory.push({
      message,
      isUser,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
  },

  getChatHistory() {
    const history = localStorage.getItem('chatHistory');
    return history ? JSON.parse(history) : [];
  },

  clearChatHistory() {
    localStorage.removeItem('chatHistory');
  },

  // Guardar tiempo de inicio para métricas
  setStartTime() {
    localStorage.setItem('startTime', new Date().toISOString());
  },

  getStartTime() {
    return localStorage.getItem('startTime');
  },

  // Guardar métricas de uso (para análisis posterior)
  addMetric(action, data = {}) {
    const metrics = this.getMetrics();
    metrics.push({
      action,
      data,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem('metrics', JSON.stringify(metrics));
  },

  getMetrics() {
    const metrics = localStorage.getItem('metrics');
    return metrics ? JSON.parse(metrics) : [];
  },

  // Limpiar todo el estado (para nuevo caso)
  clearAll() {
    const keys = [
      'clasificacion',
      'prioridad',
      'respuesta',
      'respuestaEditada',
      'clasificacionEditada',
      'chatHistory'
    ];
    keys.forEach(key => localStorage.removeItem(key));
  },

  // Reiniciar completamente (incluyendo caso activo y métricas)
  reset() {
    localStorage.clear();
  }
};

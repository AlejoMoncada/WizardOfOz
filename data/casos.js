// Base de datos de casos para simulación Wizard of Oz - Soporte B2B Técnico
const CASOS = {
  caso1: {
    id: "CASO-001",
    tipo: "falla_servicio",
    ticket: "#2024-001",
    cliente: {
      nombre: "IT Plataforma - Entidad 1",
      email: "itplataforma@ent1.com.co",
      empresa: "Entidad 1"
    },
    asunto: "Falla masiva en nuestro canal",
    mensaje: `Agradecemos de su ayuda urgente en la validación del servicio tuhojadevidaWS ya que todas las consultas realizadas el día de hoy se ha generado código de respuesta 99 - Error Servicio, esto afecta principalmente la operación de validación y no permite generar procesos de aprobación para la compañía.

Agradecemos la atención inmediata ya que este proceso es crítico en nuestro día a día.`,
    fecha: "2024-01-15 09:23",
    clasificacion_ia: "Incidente reportado",
    prioridad_ia: "Crítica",
    analisis_ia: {
      tipo_solicitud: "Falla técnica masiva",
      servicio_afectado: "tuhojadevidaWS",
      codigo_error: "99 - Error Servicio",
      impacto: "Alto - Bloquea procesos de aprobación",
      urgencia: "Crítica - Proceso operativo bloqueado",
      requiere_escalamiento: "Sí - Equipo técnico de inmediato"
    },
    respuesta_ia: `Estimado equipo de IT Plataforma - Entidad 1,

Hemos recibido su reporte de falla masiva en el servicio tuhojadevidaWS y entendemos la criticidad de la situación para sus operaciones.

Situación identificada:
• Servicio: tuhojadevidaWS
• Error: Código 99 - Error Servicio en todas las consultas del día de hoy
• Impacto: Bloqueo de procesos de validación y aprobación

Acciones inmediatas en curso:
1. Escalamiento urgente al equipo técnico especializado
2. Revisión de logs del servicio para identificar causa raíz
3. Validación del estado de la infraestructura y conectividad

Le confirmaremos el diagnóstico inicial en un máximo de 30 minutos y mantendremos comunicación constante hasta la resolución del incidente.

Agradecemos su paciencia y comprensión.

Atentamente,
Equipo de Soporte Técnico AegIs`,
    casos_similares: [
      {
        id: "Caso 1",
        titulo: "Error 99 en servicio de consultas masivas",
        descripcion: "Cliente reportó código 99 en todas las transacciones durante 2 horas.",
        solucion: "Se identificó saturación en el pool de conexiones de base de datos. Se escaló recursos y se resolvió en 45 minutos."
      },
      {
        id: "Caso 2",
        titulo: "Falla intermitente en tuhojadevidaWS",
        descripcion: "Errores esporádicos en el servicio afectando transacciones aleatorias.",
        solucion: "Se detectó timeout en servicio externo dependiente. Se ajustó configuración de timeouts y se implementó circuit breaker."
      },
      {
        id: "Caso 3",
        titulo: "Caída completa de servicio de validación",
        descripcion: "Servicio completamente inaccesible durante mantenimiento no programado.",
        solucion: "Se restauró desde backup y se implementó plan de comunicación proactiva. Tiempo de resolución: 1 hora."
      }
    ]
  },

  caso2: {
    id: "CASO-002",
    tipo: "inconsistencia_respuesta",
    ticket: "#2024-002",
    cliente: {
      nombre: "Analista Financiero - Entidad 2",
      email: "analistafin@ent2.com",
      empresa: "Entidad 2"
    },
    asunto: "Error respuesta decisión",
    mensaje: `De acuerdo a lo validado, se evidencia que la persona Pepito Pérez en el servicio de decisión está generando una aprobación inconsistente al producto tomaDecisión, requerimos que se valide porque de acuerdo a las políticas no está reflejando el caso.`,
    fecha: "2024-01-16 11:45",
    clasificacion_ia: "Caso de investigación",
    prioridad_ia: "Alta",
    analisis_ia: {
      tipo_solicitud: "Inconsistencia en lógica de negocio",
      servicio_afectado: "tomaDecisión",
      caso_especifico: "Persona: Pepito Pérez",
      problema: "Aprobación inconsistente con políticas definidas",
      requiere: "Revisión de reglas de negocio y logs de transacción",
      area_responsable: "Equipo de Producto + Soporte Técnico"
    },
    respuesta_ia: `Estimado Analista Financiero - Entidad 2,

Gracias por reportar la inconsistencia detectada en el servicio tomaDecisión.

Detalles del caso:
• Servicio: tomaDecisión
• Persona afectada: Pepito Pérez
• Problema: Resultado de aprobación no coincide con políticas configuradas

Plan de acción:
1. Revisaremos los logs de la transacción específica para identificar qué regla generó la aprobación
2. Validaremos la configuración actual de políticas en el motor de decisión
3. Compararemos el caso contra los criterios de aprobación vigentes
4. Si se confirma la inconsistencia, procederemos con ajuste correctivo

Le enviaremos el análisis detallado en un máximo de 4 horas hábiles, incluyendo:
- Causa raíz de la inconsistencia
- Acciones correctivas aplicadas
- Recomendaciones para prevenir casos similares

¿Podría proporcionarnos el número de documento de Pepito Pérez y la fecha/hora aproximada de la consulta para agilizar la investigación?

Atentamente,
Equipo de Soporte Técnico AegIs`,
    casos_similares: [
      {
        id: "Caso 1",
        titulo: "Regla de scoring no aplicada correctamente",
        descripcion: "Cliente reportó que una variable de scoring no se estaba considerando en la decisión final.",
        solucion: "Se identificó error en configuración de pesos de la regla. Se corrigió y se reprocesaron casos afectados."
      },
      {
        id: "Caso 2",
        titulo: "Decisión contradictoria en producto similar",
        descripcion: "Dos consultas consecutivas del mismo usuario generaron resultados opuestos.",
        solucion: "Se detectó caché desactualizada. Se limpió caché y se actualizó lógica de versionado de reglas."
      },
      {
        id: "Caso 3",
        titulo: "Política de aprobación no reflejada",
        descripcion: "Cambios recientes en políticas no se aplicaban en decisiones.",
        solucion: "Faltaba sincronización entre configuración y motor de decisión. Se implementó validación pre-deployment."
      }
    ]
  },

  caso3: {
    id: "CASO-003",
    tipo: "solicitud_comercial",
    ticket: "#2024-003",
    cliente: {
      nombre: "Riesgos y Créditos - Entidad 3",
      email: "riesgoscreditos@ent3.com",
      empresa: "Entidad 3"
    },
    asunto: "Información producto tuhojadevida",
    mensaje: `Por medio del presente solicitamos información sobre el producto tuhojadevida para identificar los procesos de contratación y tarifas para una bolsa de 2000 consultas mensuales al producto.`,
    fecha: "2024-01-17 14:30",
    clasificacion_ia: "Escalamiento a otra área",
    prioridad_ia: "Media",
    analisis_ia: {
      tipo_solicitud: "Consulta comercial - Nueva contratación",
      producto_interes: "tuhojadevida",
      volumen_estimado: "2000 consultas mensuales",
      informacion_requerida: [
        "Proceso de contratación",
        "Tarifas y planes",
        "Condiciones comerciales"
      ],
      area_responsable: "Equipo Comercial",
      accion: "Escalar a ejecutivo comercial para cotización personalizada"
    },
    respuesta_ia: `Estimado equipo de Riesgos y Créditos - Entidad 3,

Gracias por su interés en nuestro producto tuhojadevida.

Hemos recibido su solicitud de información comercial y entendemos que requieren:
• Producto: tuhojadevida
• Volumen estimado: 2000 consultas mensuales
• Información solicitada: Procesos de contratación y tarifas

Dado que su consulta es de naturaleza comercial, hemos escalado su caso a nuestro equipo especializado de ventas empresariales. Un ejecutivo comercial se pondrá en contacto con ustedes en las próximas 24 horas hábiles para:

1. Presentarles las opciones de planes disponibles para su volumen de consultas
2. Detallar el proceso de contratación e integración técnica
3. Proporcionar una cotización personalizada según sus necesidades
4. Agendar una demo del producto si lo requieren

Información de contacto directo:
• Email: ventas.empresariales@aegis.com
• Teléfono: +57 (1) 234-5678
• Horario de atención: Lunes a Viernes, 8:00 AM - 6:00 PM

¿Hay algún detalle técnico o funcional adicional que debamos considerar para la propuesta comercial?

Atentamente,
Equipo de Soporte Técnico AegIs`,
    casos_similares: [
      {
        id: "Caso 1",
        titulo: "Solicitud de cotización para 5000 consultas",
        descripcion: "Empresa solicitó información comercial para volumen alto de transacciones.",
        solucion: "Se escaló a comercial, se agendó reunión y se cerró contrato en 15 días. Cliente activado exitosamente."
      },
      {
        id: "Caso 2",
        titulo: "Consulta sobre integración técnica y costos",
        descripcion: "Cliente requería detalles de API y modelo de facturación.",
        solucion: "Se coordinó sesión técnica-comercial conjunta. Se proporcionó documentación y pricing. En proceso de firma."
      },
      {
        id: "Caso 3",
        titulo: "Ampliación de plan existente",
        descripcion: "Cliente actual solicitó aumentar bolsa de consultas de 1000 a 3000.",
        solucion: "Comercial ofreció upgrade con descuento por fidelidad. Proceso completado en 48 horas."
      }
    ]
  }
};

// Función helper para obtener caso por ID
function getCasoById(casoId) {
  return CASOS[casoId] || null;
}

// Función helper para obtener todos los casos
function getAllCasos() {
  return Object.values(CASOS);
}

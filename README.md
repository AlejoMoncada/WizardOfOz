# Wizard of Oz - Sistema de Soporte B2B

Simulación de sistema de soporte con IA para experimento de interacción usuario-IA.

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- **NO** requiere instalación de software
- **NO** requiere conexión a internet (excepto para cargar Tailwind CSS la primera vez)

## 🚀 Cómo usar

### Método 1: Abrir directamente
1. Descomprime el archivo `WizardOfOz.zip`
2. Abre el archivo `index.html` en tu navegador
3. Selecciona uno de los 3 casos de soporte
4. Sigue el flujo del sistema

### Método 2: Servidor local (opcional)
Si tienes problemas con rutas, usa un servidor local:

**Con Python 3:**
```bash
cd WizardOfOz
python3 -m http.server 8000
# Abre: http://localhost:8000
```

**Con Python 2:**
```bash
cd WizardOfOz
python -m SimpleHTTPServer 8000
# Abre: http://localhost:8000
```

**Con Node.js:**
```bash
npx http-server
# Abre: http://localhost:8080
```

## 📁 Estructura del proyecto

```
WizardOfOz/
├── index.html              # Página de inicio - selector de casos
├── pages/
│   ├── 1-bandeja.html      # Bandeja de entrada (correo)
│   ├── 2-clasificacion.html # Clasificación del caso
│   ├── 3-chat-ia.html      # Chat con IA (principal)
│   ├── 5-confirmacion.html # Confirmación final
│   └── ...
├── js/
│   ├── storage.js          # Gestión de datos (localStorage)
│   ├── navigation.js       # Navegación entre páginas
│   └── chatbot.js          # Simulación de IA
├── data/
│   └── casos.js            # 3 casos de soporte B2B
└── assets/
    └── images/             # Imágenes de fondo
```

## 🎯 Casos de prueba

1. **Caso 1 - Falla de Servicio** (CRÍTICO)
   - Cliente: IT Plataforma - Entidad 1
   - Error: tuhojadevidaWS código 99

2. **Caso 2 - Inconsistencia de Respuesta** (ALTA)
   - Cliente: Analista Financiero - Entidad 2
   - Problema: Decisión inconsistente

3. **Caso 3 - Solicitud Comercial** (COMERCIAL)
   - Cliente: Riesgos y Créditos - Entidad 3
   - Consulta: Información de producto

## 🔍 Flujo del experimento

1. **Bandeja** → Leer correo del cliente
2. **Clasificación** → IA sugiere categoría (puede modificarse)
3. **Chat IA** → IA genera respuesta (puede aprobarse, modificarse o rechazarse)
4. **Confirmación** → Revisar antes de enviar
5. **Métricas** → Se guardan en localStorage

## 📊 Métricas capturadas

El sistema registra automáticamente:
- Tiempo de interacción
- Modificaciones a clasificación
- Modificaciones a respuesta de IA
- Uso del chat vs edición manual
- Aprobaciones/rechazos de sugerencias

Para ver las métricas:
```javascript
// En la consola del navegador:
console.log(JSON.parse(localStorage.getItem('metrics')))
```

## ⚠️ Importante

- Este es un **experimento Wizard of Oz** - la IA está simulada
- Los usuarios NO deben saber que es una simulación
- Todas las respuestas están pre-programadas
- Los datos se guardan solo en el navegador (localStorage)

## 🛠️ Troubleshooting

**Las imágenes no cargan:**
- Verifica que la carpeta `assets/images/` esté completa
- Usa un servidor local (ver instrucciones arriba)

**El chat no funciona:**
- Abre la consola del navegador (F12) y revisa errores
- Verifica que todos los archivos JS estén presentes

**No se guardan los datos:**
- Verifica que localStorage esté habilitado en tu navegador
- No uses modo incógnito/privado

## 📝 Licencia

Proyecto educativo - Experimento de investigación UX/IA

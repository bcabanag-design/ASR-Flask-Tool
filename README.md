# 🎙️ Web ASR - Reconocimiento Automático de Voz

Aplicación web para transcribir archivos de audio y video a texto en español usando Flask, SpeechRecognition y pydub.

## 🚀 Características

- ✅ Transcripción de audio/video a texto en español
- 🎯 Soporte para múltiples formatos: MP3, MP4, WAV, M4A, OGG, OPUS, WebM, FLAC, AAC, WMA, AVI, MOV, MKV
- 🔄 Conversión automática de formatos con pydub y FFmpeg
- 🎨 Interfaz moderna con tema oscuro y animaciones
- 📋 Función de copiar al portapapeles
- 🖱️ Soporte para arrastrar y soltar archivos
- ⚡ Procesamiento asíncrono con feedback visual
- 🛡️ Manejo robusto de errores

## 📋 Requisitos Previos

- Python 3.13.5 o superior
- FFmpeg instalado en el sistema ([Descargar FFmpeg](https://ffmpeg.org/download.html))

## 🔧 Instalación Local

1. **Clonar el repositorio:**
   ```bash
   git clone <tu-repositorio-url>
   cd web_asr_project
   ```

2. **Crear y activar entorno virtual:**
   ```bash
   python -m venv flask_asr_env
   
   # Windows
   .\flask_asr_env\Scripts\Activate.ps1
   
   # Linux/Mac
   source flask_asr_env/bin/activate
   ```

3. **Instalar dependencias:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Ejecutar la aplicación:**
   ```bash
   python app.py
   ```

5. **Abrir en el navegador:**
   ```
   http://127.0.0.1:5000
   ```

## 🌐 Despliegue en Render

### Configuración en Render

1. **Crear cuenta en [Render](https://render.com)**

2. **Crear nuevo Web Service:**
   - Conectar tu repositorio de GitHub
   - Seleccionar el repositorio `web_asr_project`

3. **Configurar el servicio:**
   - **Name:** `web-asr-app` (o el nombre que prefieras)
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `gunicorn app:app` (automático desde Procfile)

4. **Variables de entorno (opcional):**
   - No se requieren variables de entorno adicionales para la configuración básica

5. **Buildpack de FFmpeg:**
   
   > ⚠️ **IMPORTANTE:** Render necesita FFmpeg para que pydub funcione correctamente.
   
   Añade el buildpack de FFmpeg en la configuración de Render:
   
   - Ve a la pestaña **Environment** de tu servicio
   - En **Build Command**, usa:
     ```bash
     apt-get update && apt-get install -y ffmpeg && pip install -r requirements.txt
     ```
   
   O alternativamente, crea un archivo `render.yaml` en la raíz del proyecto:
   ```yaml
   services:
     - type: web
       name: web-asr-app
       env: python
       buildCommand: apt-get update && apt-get install -y ffmpeg && pip install -r requirements.txt
       startCommand: gunicorn app:app
   ```

6. **Desplegar:**
   - Click en "Create Web Service"
   - Render automáticamente desplegará tu aplicación

### Verificación del Despliegue

Una vez desplegado, tu aplicación estará disponible en:
```
https://web-asr-app.onrender.com
```

## 📁 Estructura del Proyecto

```
web_asr_project/
├── app.py                  # Backend Flask
├── requirements.txt        # Dependencias Python
├── Procfile               # Configuración para Render
├── .gitignore             # Archivos ignorados por Git
├── README.md              # Este archivo
├── templates/
│   └── index.html         # Interfaz de usuario
└── static/
    ├── style.css          # Estilos CSS
    └── script.js          # Lógica del cliente
```

## 🎯 Uso de la Aplicación

1. **Seleccionar archivo:**
   - Click en el área de subida o arrastra un archivo
   - Formatos soportados: audio y video

2. **Transcribir:**
   - Click en "Transcribir Audio"
   - Espera el procesamiento (se muestra animación de carga)

3. **Ver resultado:**
   - La transcripción aparecerá en el área de resultados
   - Click en "Copiar" para copiar al portapapeles

## 🛠️ Tecnologías Utilizadas

- **Backend:**
  - Flask 3.1.2
  - SpeechRecognition 3.14.4
  - pydub 0.25.1
  - Gunicorn 23.0.0

- **Frontend:**
  - HTML5
  - CSS3 (Vanilla CSS con variables)
  - JavaScript (Vanilla JS)

- **Herramientas:**
  - FFmpeg (conversión de audio)
  - Google Speech Recognition API

## ⚙️ Configuración Avanzada

### Cambiar el idioma de transcripción

Edita `app.py` línea 66:
```python
text = recognizer.recognize_google(audio_data, language="es-ES")
```

Cambia `"es-ES"` por otro código de idioma:
- `"en-US"` - Inglés (Estados Unidos)
- `"fr-FR"` - Francés
- `"de-DE"` - Alemán
- etc.

### Ajustar tamaño máximo de archivo

Edita `app.py` línea 10:
```python
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB
```

## 🐛 Solución de Problemas

### Error: "FFmpeg no encontrado"
- **Solución:** Instala FFmpeg en tu sistema
- Windows: Descarga desde [ffmpeg.org](https://ffmpeg.org) y añade al PATH
- Linux: `sudo apt-get install ffmpeg`
- Mac: `brew install ffmpeg`

### Error: "No se pudo entender el audio"
- **Solución:** 
  - Verifica que el audio tenga voz clara
  - Prueba con un archivo de mejor calidad
  - Asegúrate de que el idioma del audio sea español

### Error en Render: "Application failed to start"
- **Solución:** 
  - Verifica que el buildpack de FFmpeg esté configurado
  - Revisa los logs en Render Dashboard
  - Confirma que `requirements.txt` incluya todas las dependencias

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con Flask, SpeechRecognition y pydub.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si encuentras algún problema o tienes preguntas, por favor abre un issue en GitHub.

---

**¡Disfruta transcribiendo audio a texto! 🎉**

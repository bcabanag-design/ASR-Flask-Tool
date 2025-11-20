# 📦 Instalación de FFmpeg para Soporte Multi-Formato

## ⚠️ Requisito Importante

Para que la aplicación ASR Web pueda procesar formatos de audio y video como **MP3, MP4, M4A, OGG**, etc., es necesario instalar **FFmpeg** en tu sistema.

---

## 🔍 ¿Qué es FFmpeg?

FFmpeg es una herramienta de código abierto para procesar archivos multimedia. La librería `pydub` la utiliza internamente para convertir diferentes formatos de audio/video a WAV, que es el formato requerido por Google Speech Recognition.

---

## 📥 Instalación de FFmpeg en Windows

### Opción 1: Usando Chocolatey (Recomendado)

Si tienes Chocolatey instalado:

```powershell
choco install ffmpeg
```

### Opción 2: Descarga Manual

1. **Descargar FFmpeg:**
   - Visita: https://www.gyan.dev/ffmpeg/builds/
   - Descarga: `ffmpeg-release-essentials.zip`

2. **Extraer el archivo:**
   - Extrae el contenido a una carpeta, por ejemplo: `C:\ffmpeg`

3. **Agregar FFmpeg al PATH:**
   - Abre "Variables de entorno del sistema"
   - En "Variables del sistema", selecciona `Path` y haz clic en "Editar"
   - Agrega la ruta: `C:\ffmpeg\bin`
   - Haz clic en "Aceptar" para guardar

4. **Verificar la instalación:**
   ```powershell
   ffmpeg -version
   ```

---

## ✅ Verificación

Después de instalar FFmpeg, reinicia tu terminal y verifica:

```powershell
ffmpeg -version
```

Deberías ver información sobre la versión de FFmpeg instalada.

---

## 🚀 Reiniciar la Aplicación

Después de instalar FFmpeg:

1. Detén el servidor Flask (Ctrl + C)
2. Reinicia el servidor:
   ```powershell
   cd f:\Practicando_Tesseract\web_asr_project
   .\flask_asr_env\Scripts\Activate.ps1
   python app.py
   ```

3. El warning de FFmpeg debería desaparecer

---

## 🎯 Formatos Soportados con FFmpeg

Una vez instalado FFmpeg, la aplicación podrá procesar:

### Audio
- MP3
- WAV
- M4A
- OGG
- FLAC
- AAC
- WMA
- AIFF

### Video (extrae el audio)
- MP4
- AVI
- MOV
- MKV
- FLV
- WebM

---

## ⚠️ Nota sobre el Warning

Si ves este mensaje al iniciar el servidor:

```
RuntimeWarning: Couldn't find ffmpeg or avconv - defaulting to ffmpeg, but may not work
```

**Significa que FFmpeg no está instalado o no está en el PATH del sistema.**

La aplicación seguirá funcionando solo con archivos WAV hasta que instales FFmpeg.

---

## 🆘 Solución de Problemas

### El comando `ffmpeg -version` no funciona

- Asegúrate de haber agregado `C:\ffmpeg\bin` al PATH
- Reinicia tu terminal/PowerShell
- Reinicia tu computadora si es necesario

### El warning persiste después de instalar FFmpeg

- Verifica que FFmpeg esté en el PATH
- Reinicia el servidor Flask
- Prueba ejecutar `ffmpeg -version` en la misma terminal donde ejecutas Flask

---

## 📚 Recursos Adicionales

- **FFmpeg Official**: https://ffmpeg.org/
- **FFmpeg Windows Builds**: https://www.gyan.dev/ffmpeg/builds/
- **Pydub Documentation**: https://github.com/jiaaro/pydub

---

**Una vez instalado FFmpeg, tu aplicación ASR Web estará lista para procesar cualquier formato de audio o video!** 🎉

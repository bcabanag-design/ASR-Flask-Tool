# 📝 Instrucciones para Subir a GitHub

## ⚠️ Nota Importante
Git no está instalado o configurado en el PATH de tu sistema. Necesitarás instalarlo primero.

## 🔧 Instalación de Git

### Windows
1. Descarga Git desde: https://git-scm.com/download/win
2. Ejecuta el instalador
3. Durante la instalación, selecciona "Git from the command line and also from 3rd-party software"
4. Reinicia PowerShell después de la instalación

### Verificar Instalación
```powershell
git --version
```

## 📤 Pasos para Subir a GitHub

Una vez que Git esté instalado, sigue estos pasos en la terminal desde el directorio del proyecto:

### 1. Inicializar Repositorio Git
```bash
git init
```

### 2. Añadir Archivos al Staging
```bash
git add .
```

### 3. Hacer el Primer Commit
```bash
git commit -m "Initial commit: Flask ASR with pydub and Procfile for Render"
```

### 4. Crear Repositorio en GitHub
1. Ve a https://github.com
2. Click en el botón "+" en la esquina superior derecha
3. Selecciona "New repository"
4. Nombre sugerido: `web-asr-tool` o `flask-asr-app`
5. **NO** inicialices con README, .gitignore o licencia (ya los tenemos)
6. Click en "Create repository"

### 5. Conectar con el Repositorio Remoto
Copia el comando que GitHub te muestra, será algo como:
```bash
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
```

### 6. Subir el Código
```bash
git branch -M main
git push -u origin main
```

## 🚀 Desplegar en Render

Una vez que el código esté en GitHub:

1. Ve a https://render.com y crea una cuenta
2. Click en "New +" → "Web Service"
3. Conecta tu cuenta de GitHub
4. Selecciona el repositorio que acabas de crear
5. Configura:
   - **Name:** `web-asr-app`
   - **Environment:** `Python 3`
   - **Build Command:** 
     ```bash
     apt-get update && apt-get install -y ffmpeg && pip install -r requirements.txt
     ```
   - **Start Command:** `gunicorn app:app`
6. Click en "Create Web Service"

## ✅ Archivos Preparados

Los siguientes archivos ya están listos en tu proyecto:

- ✅ `requirements.txt` - Incluye Gunicorn y todas las dependencias
- ✅ `Procfile` - Configurado para Render
- ✅ `.gitignore` - Excluye archivos innecesarios
- ✅ `README.md` - Documentación completa

## 🎯 Comandos Rápidos (Resumen)

```bash
# Después de instalar Git:
git init
git add .
git commit -m "Initial commit: Flask ASR with pydub and Procfile for Render"
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git branch -M main
git push -u origin main
```

## 📞 Ayuda

Si tienes problemas:
- Verifica que Git esté en el PATH: `git --version`
- Asegúrate de estar en el directorio correcto: `cd f:\Practicando_Tesseract\web_asr_project`
- Verifica tu configuración de Git:
  ```bash
  git config --global user.name "Tu Nombre"
  git config --global user.email "tu@email.com"
  ```

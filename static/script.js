document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('uploadForm');
    const audioFileInput = document.getElementById('audioFile');
    const fileNameDisplay = document.getElementById('fileName');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');
    const resultSection = document.getElementById('resultSection');
    const errorSection = document.getElementById('errorSection');
    const transcriptionResult = document.getElementById('transcriptionResult');
    const errorMessage = document.getElementById('errorMessage');
    const fileInfo = document.getElementById('fileInfo');
    const copyBtn = document.getElementById('copyBtn');

    // Actualizar nombre del archivo seleccionado
    audioFileInput.addEventListener('change', function(e) {
        if (e.target.files.length > 0) {
            const fileName = e.target.files[0].name;
            const fileSize = (e.target.files[0].size / (1024 * 1024)).toFixed(2);
            fileNameDisplay.textContent = `${fileName} (${fileSize} MB)`;
            fileNameDisplay.style.color = 'var(--primary-color)';
        } else {
            fileNameDisplay.textContent = 'Selecciona un archivo de audio o video';
            fileNameDisplay.style.color = 'var(--text-secondary)';
        }
    });

    // Manejar el envío del formulario
    uploadForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Ocultar secciones previas
        resultSection.style.display = 'none';
        errorSection.style.display = 'none';

        // Mostrar estado de carga
        submitBtn.disabled = true;
        btnText.style.display = 'none';
        btnLoader.style.display = 'flex';

        const formData = new FormData();
        formData.append('audio_file', audioFileInput.files[0]);

        try {
            const response = await fetch('/transcribe', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (response.ok && data.success) {
                // Mostrar resultado exitoso
                fileInfo.innerHTML = `<strong>Archivo:</strong> ${data.filename}`;
                transcriptionResult.textContent = data.transcription;
                resultSection.style.display = 'block';
                
                // Scroll suave al resultado
                setTimeout(() => {
                    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            } else {
                // Mostrar error
                errorMessage.textContent = data.error || 'Error desconocido al procesar el archivo';
                errorSection.style.display = 'block';
                
                // Scroll suave al error
                setTimeout(() => {
                    errorSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }, 100);
            }
        } catch (error) {
            // Error de red o del servidor
            errorMessage.textContent = `Error de conexión: ${error.message}. Verifica que el servidor esté ejecutándose.`;
            errorSection.style.display = 'block';
            
            setTimeout(() => {
                errorSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        } finally {
            // Restaurar botón
            submitBtn.disabled = false;
            btnText.style.display = 'inline';
            btnLoader.style.display = 'none';
        }
    });

    // Funcionalidad de copiar al portapapeles
    copyBtn.addEventListener('click', async function() {
        const text = transcriptionResult.textContent;
        
        try {
            await navigator.clipboard.writeText(text);
            
            // Feedback visual
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                ¡Copiado!
            `;
            copyBtn.style.background = 'var(--success-color)';
            
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.background = 'var(--primary-color)';
            }, 2000);
        } catch (error) {
            console.error('Error al copiar:', error);
            alert('No se pudo copiar el texto. Intenta seleccionarlo manualmente.');
        }
    });

    // Drag and drop functionality
    const fileLabel = document.querySelector('.file-label');
    
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        fileLabel.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    ['dragenter', 'dragover'].forEach(eventName => {
        fileLabel.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        fileLabel.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        fileLabel.style.borderColor = 'var(--primary-color)';
        fileLabel.style.background = 'rgba(99, 102, 241, 0.15)';
    }

    function unhighlight(e) {
        fileLabel.style.borderColor = 'var(--border-color)';
        fileLabel.style.background = 'rgba(99, 102, 241, 0.05)';
    }

    fileLabel.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;

        if (files.length > 0) {
            audioFileInput.files = files;
            const event = new Event('change', { bubbles: true });
            audioFileInput.dispatchEvent(event);
        }
    }
});

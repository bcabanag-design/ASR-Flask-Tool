from flask import Flask, render_template, request, jsonify
import speech_recognition as sr
from pydub import AudioSegment
import os
import tempfile

app = Flask(__name__)

# Configuración
app.config['MAX_CONTENT_LENGTH'] = 50 * 1024 * 1024  # 50MB máximo
app.config['UPLOAD_FOLDER'] = tempfile.gettempdir()

@app.route('/')
def index():
    """Renderiza la página principal"""
    return render_template('index.html')

@app.route('/transcribe', methods=['POST'])
def transcribe():
    """Endpoint para transcribir archivos de audio/video"""
    temp_audio_path = None
    temp_wav_path = None
    
    try:
        # Verificar que se haya enviado un archivo
        if 'audio_file' not in request.files:
            return jsonify({'error': 'No se ha enviado ningún archivo'}), 400
        
        audio_file = request.files['audio_file']
        
        if audio_file.filename == '':
            return jsonify({'error': 'No se ha seleccionado ningún archivo'}), 400
        
        # Guardar el archivo temporal
        file_extension = os.path.splitext(audio_file.filename)[1]
        temp_audio_path = os.path.join(
            app.config['UPLOAD_FOLDER'], 
            f'temp_audio_{os.getpid()}{file_extension}'
        )
        audio_file.save(temp_audio_path)
        
        # Convertir el archivo a WAV usando pydub
        try:
            audio = AudioSegment.from_file(temp_audio_path)
            temp_wav_path = os.path.join(
                app.config['UPLOAD_FOLDER'], 
                f'temp_wav_{os.getpid()}.wav'
            )
            audio.export(temp_wav_path, format='wav')
        except Exception as e:
            return jsonify({
                'error': f'Error al convertir el archivo de audio. Asegúrate de que FFmpeg esté instalado correctamente. Detalle: {str(e)}'
            }), 500
        
        # Transcribir el audio usando SpeechRecognition
        recognizer = sr.Recognizer()
        
        try:
            with sr.AudioFile(temp_wav_path) as source:
                # Ajustar para ruido ambiente
                recognizer.adjust_for_ambient_noise(source, duration=0.5)
                audio_data = recognizer.record(source)
                
                # Transcribir usando Google Speech Recognition
                try:
                    text = recognizer.recognize_google(audio_data, language="es-ES")
                    return jsonify({
                        'success': True,
                        'transcription': text,
                        'filename': audio_file.filename
                    })
                except sr.UnknownValueError:
                    return jsonify({
                        'error': 'No se pudo entender el audio. Intenta con un archivo más claro.'
                    }), 400
                except sr.RequestError as e:
                    return jsonify({
                        'error': f'Error en el servicio de reconocimiento de voz: {str(e)}'
                    }), 503
        except Exception as e:
            return jsonify({
                'error': f'Error al procesar el archivo de audio: {str(e)}'
            }), 500
    
    except Exception as e:
        return jsonify({
            'error': f'Error inesperado: {str(e)}'
        }), 500
    
    finally:
        # Limpiar archivos temporales
        if temp_audio_path and os.path.exists(temp_audio_path):
            try:
                os.remove(temp_audio_path)
            except Exception:
                pass
        
        if temp_wav_path and os.path.exists(temp_wav_path):
            try:
                os.remove(temp_wav_path)
            except Exception:
                pass

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)

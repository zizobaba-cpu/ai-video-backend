from fastapi import FastAPI, UploadFile, Form
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import os
import subprocess

app = FastAPI()

# Autoriser les requêtes du frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # à sécuriser plus tard
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/generate-video")
async def generate_video(image: UploadFile, audio: UploadFile):
    # Créer les dossiers si nécessaires
    os.makedirs("temp", exist_ok=True)
    os.makedirs("static", exist_ok=True)

    image_path = f"temp/{image.filename}"
    audio_path = f"temp/{audio.filename}"
    output_path = f"static/output.mp4"
    from tts import text_to_speech

@app.post("/generate-video")
async def generate_video(image: UploadFile, audio: UploadFile = None, text: str = Form(None)):
    os.makedirs("temp", exist_ok=True)
    os.makedirs("static", exist_ok=True)

    image_path = f"temp/{image.filename}"
    output_path = f"static/output.mp4"

    with open(image_path, "wb") as f:
        f.write(await image.read())

    if audio:
        audio_path = f"temp/{audio.filename}"
        with open(audio_path, "wb") as f:
            f.write(await audio.read())
    elif text:
        audio_path = "temp/generated_voice.wav"
        text_to_speech(text, audio_path)
    else:
        return {"error": "Audio ou texte requis"}

    subprocess.run([
        "python", "wav2lip_infer.py",
        "--face", image_path,
        "--audio", audio_path,
        "--outfile", output_path
    ])

    return FileResponse(output_path, media_type="video/mp4")

    # Sauvegarder les fichiers uploadés
    with open(image_path, "wb") as f:
        f.write(await image.read())
    with open(audio_path, "wb") as f:
        f.write(await audio.read())

    # Appeler Wav2Lip via script
    subprocess.run([
        "python", "wav2lip_infer.py",
        "--face", image_path,
        "--audio", audio_path,
        "--outfile", output_path
    ])

    # Retourner la vidéo générée
    return FileResponse(output_path, media_type="video/mp4")
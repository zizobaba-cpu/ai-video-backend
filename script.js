document.getElementById("videoForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("videoPreview").classList.add("hidden");

  // Simulation de génération (à remplacer par appel API Wav2Lip/D-ID)
  setTimeout(() => {
    document.getElementById("loading").classList.add("hidden");
    document.getElementById("videoPreview").classList.remove("hidden");
    document.getElementById("generatedVideo").src = "sample.mp4"; // Remplacer par vidéo réelle
  }, 3000);
});
from fastapi import FastAPI, UploadFile, Form
from fastapi.responses import FileResponse
import subprocess

app = FastAPI()

@app.post("/generate-video")
async def generate_video(image: UploadFile, audio: UploadFile):
    image_path = f"temp/{image.filename}"
    audio_path = f"temp/{audio.filename}"
    output_path = f"static/output.mp4"

    with open(image_path, "wb") as f:
        f.write(await image.read())
    with open(audio_path, "wb") as f:
        f.write(await audio.read())

    # Appel Wav2Lip
    subprocess.run([
        "python", "wav2lip_infer.py",
        "--face", image_path,
        "--audio", audio_path,
        "--outfile", output_path
    ])

    return FileResponse(output_path)
	
	import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  apiKey: "TA_CLE_API",
  authDomain: "TON_PROJET.firebaseapp.com",
  projectId: "TON_PROJET",
  storageBucket: "TON_PROJET.appspot.com",
  messagingSenderId: "XXXX",
  appId: "XXXX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Exemple de login
signInWithEmailAndPassword(auth, email, password)
  .then(user => console.log("Connecté :", user))
  .catch(error => console.error("Erreur :", error));
  
  const formData = new FormData();
formData.append("image", document.getElementById("imageInput").files[0]);
formData.append("audio", document.getElementById("audioInput").files[0]);

fetch("https://ton-backend.com/generate-video", {
  method: "POST",
  body: formData
})
.then(res => res.blob())
.then(videoBlob => {
  const videoUrl = URL.createObjectURL(videoBlob);
  document.getElementById("generatedVideo").src = videoUrl;
});
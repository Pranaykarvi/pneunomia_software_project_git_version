# app/main.py
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from io import BytesIO
from app.utils.image import transform_image
from app.models.predict import predict_single, predict_ensemble
from app.config import ALLOWED_EXTENSIONS

app = FastAPI(title="Pneumonia Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Pneumonia Detection API"}

@app.post("/predict/")
async def predict(file: UploadFile = File(...), model: str = "ensemble"):
    if file.filename.split(".")[-1].lower() not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Invalid file type")

    image = Image.open(BytesIO(await file.read())).convert("RGB")
    tensor = transform_image(image)

    if model == "ensemble":
        label, confidence, used_model = predict_ensemble(tensor)
    elif model in ["resnet50", "densenet121", "efficientnetb0"]:
        label, confidence, used_model = predict_single(model, tensor)
    else:
        raise HTTPException(status_code=400, detail="Unknown model")

    return {
        "label": label,
        "confidence": round(confidence, 4),
        "model_used": used_model
    }

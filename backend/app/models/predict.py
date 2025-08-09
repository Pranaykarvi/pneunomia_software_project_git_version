# app/models/predict.py
import torch
import torch.nn.functional as F
from app.models.loader import load_model
from app.config import DEVICE, CLASS_NAMES

model_cache = {
    name: load_model(name) for name in ["resnet50", "densenet121", "efficientnetb0"]
}

def predict_single(model_name: str, image_tensor):
    model = model_cache[model_name]
    with torch.no_grad():
        outputs = F.softmax(model(image_tensor.to(DEVICE)), dim=1)
        conf, pred = torch.max(outputs, 1)
    return CLASS_NAMES[pred.item()], conf.item(), model_name

def predict_ensemble(image_tensor):
    preds = []
    for model in model_cache.values():
        with torch.no_grad():
            output = F.softmax(model(image_tensor.to(DEVICE)), dim=1)
            preds.append(output)

    avg_output = torch.mean(torch.stack(preds), dim=0)
    conf, pred = torch.max(avg_output, 1)
    return CLASS_NAMES[pred.item()], conf.item(), "ensemble"

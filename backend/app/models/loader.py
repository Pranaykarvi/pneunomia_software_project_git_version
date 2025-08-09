import os
import torch
import torch.nn as nn
from torchvision import models
import timm  # for EfficientNet
from app.config import MODEL_PATHS, MODEL_DIR, DEVICE

def load_model(model_name: str):
    """
    Load a model with its architecture and trained weights.
    Supports: resnet50, densenet121, efficientnetb0 (from timm)
    """
    if model_name not in MODEL_PATHS:
        raise ValueError(f"Unsupported model name: {model_name}")

    model_path = os.path.join(MODEL_DIR, MODEL_PATHS[model_name])

    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model file not found at {model_path}")

    num_classes = 2  # You trained with 2 classes

    if model_name == "resnet50":
        model = models.resnet50(weights=None)
        model.fc = nn.Linear(model.fc.in_features, num_classes)

    elif model_name == "densenet121":
        model = models.densenet121(weights=None)
        model.classifier = nn.Linear(model.classifier.in_features, num_classes)

    elif model_name == "efficientnetb0":
        model = timm.create_model("efficientnet_b0", pretrained=False, num_classes=num_classes)

    else:
        raise ValueError(f"Model '{model_name}' is not supported.")

    # Load trained weights
    state_dict = torch.load(model_path, map_location=DEVICE)
    model.load_state_dict(state_dict)
    model.to(DEVICE)
    model.eval()

    return model

# app/config.py

import os
import torch

# Device configuration
DEVICE = "cuda" if torch.cuda.is_available() else "cpu"

# Directory where model .pt files are stored
MODEL_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "models"))

# Class labels
CLASS_NAMES = ["Normal", "Pneumonia"]

# Allowed image extensions
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg"}

# Full paths to trained model weights
MODEL_PATHS = {
    "resnet50": os.path.join(MODEL_DIR, "resnet50_final.pt"),
    "densenet121": os.path.join(MODEL_DIR, "densenet121_final.pt"),
    "efficientnetb0": os.path.join(MODEL_DIR, "efficientnetb0_final.pt"),
}

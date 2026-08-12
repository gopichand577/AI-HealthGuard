# Medical Image Analysis & Vision Module

**Owner**: Sai

## Purpose
Provides deep learning computer vision analysis for diagnostic scans and X-rays, including Grad-CAM visual explainability maps.

## Structure
- `data/`: Diagnostic image datasets (Git ignored).
- `notebooks/`: Computer vision experiments & visualization.
- `src/`:
  - `preprocessing.py`: Image resizing, normalization, data augmentation.
  - `dataset.py`: PyTorch custom Dataset & DataLoader handlers.
  - `model.py`: Deep Learning model architectures (CNN / Vision Transformer).
  - `train.py`: Model training & validation loops.
  - `evaluate.py`: Confusion matrix, ROC curves, accuracy metrics.
  - `predict.py`: Image inference pipeline.
  - `gradcam.py`: Grad-CAM heatmap visualization to explain visual model attention.

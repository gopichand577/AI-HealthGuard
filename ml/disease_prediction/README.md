# Disease Risk Prediction & Explainable AI Module

**Owner**: Gopi

## Purpose
This module handles disease risk prediction based on patient health metrics, demographic indicators, and lab results. It also integrates SHAP (SHapley Additive exPlanations) for explainable risk analysis.

## Structure
- `data/`: Tabular dataset files (Git ignored).
- `notebooks/`: Exploratory Data Analysis (EDA) & model prototyping.
- `src/`:
  - `preprocessing.py`: Data cleaning, normalization, missing value handling.
  - `feature_engineering.py`: Feature creation & transformations.
  - `train.py`: Model training pipeline (XGBoost/LightGBM).
  - `evaluate.py`: Evaluation metrics (AUC-ROC, Sensitivity, Specificity).
  - `predict.py`: Model inference & SHAP explanation generation.

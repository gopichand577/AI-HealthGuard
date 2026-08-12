# Symptom Triage Module

**Owner**: Meghana

## Purpose
Processes patient symptom descriptions, applies clinical decision rules, classifies symptom severity, and determines care urgency level (Emergency, Urgent, Routine, Self-care).

## Structure
- `src/`:
  - `symptom_processor.py`: Text cleaning, symptom normalization, entity extraction.
  - `rules.py`: Clinical rule-based decision trees for red-flag symptom checking.
  - `classifier.py`: ML classification model for symptom categorization.
  - `urgency.py`: Triage urgency calculator assigning care priority levels.

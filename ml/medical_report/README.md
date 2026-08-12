# Medical Report Analysis Module

**Owner**: Sai

## Purpose
Parses digital PDF diagnostic reports and image scans using OCR, extracts structured laboratory markers, and flags abnormal values against medical reference ranges.

## Structure
- `data/`: Sample report data (Git ignored).
- `notebooks/`: OCR and text extraction prototyping.
- `src/`:
  - `pdf_extractor.py`: Text extraction from digital PDF medical reports.
  - `ocr.py`: Optical Character Recognition (Tesseract/Pillow) for scanned report images.
  - `parser.py`: Structured entity extraction (lab metrics, values, reference ranges).
  - `abnormal_detector.py`: Out-of-bounds detection comparing values with medical reference bounds.

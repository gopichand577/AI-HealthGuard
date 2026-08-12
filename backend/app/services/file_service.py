import os
from fastapi import UploadFile
from app.core.config import settings


class FileService:
    UPLOAD_DIR = "uploads"

    @classmethod
    def save_upload_file(cls, upload_file: UploadFile, subfolder: str = "") -> str:
        """
        Saves uploaded file to local filesystem upload storage.
        """
        target_dir = os.path.join(cls.UPLOAD_DIR, subfolder)
        os.makedirs(target_dir, exist_ok=True)
        file_path = os.path.join(target_dir, upload_file.filename)

        with open(file_path, "wb") as buffer:
            buffer.write(upload_file.file.read())

        return file_path

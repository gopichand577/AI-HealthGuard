import re


def validate_email_format(email: str) -> bool:
    """
    Validates email format using regex pattern.
    """
    pattern = r"^[\w\.-]+@[\w\.-]+\.\w+$"
    return bool(re.match(pattern, email))


def validate_file_extension(filename: str, allowed_extensions: set) -> bool:
    """
    Validates file extension against allowed set.
    """
    ext = filename.split(".")[-1].lower() if "." in filename else ""
    return ext in allowed_extensions

from typing import Dict, Any


def format_api_response(data: Any, message: str = "Success", status_code: int = 200) -> Dict[str, Any]:
    """
    Formats standard JSON response wrapper.
    """
    return {
        "status_code": status_code,
        "message": message,
        "data": data
    }

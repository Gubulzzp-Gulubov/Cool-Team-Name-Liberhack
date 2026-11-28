from fastapi import UploadFile, File
from fastapi import APIRouter

router = APIRouter()
@router.post("/{instrument_id}/images")
async def upload_image(
    instrument_id: int,
    image: UploadFile = File(...)
    ):
    return{
        "instrument_id": instrument_id,
        "filename": image.filename,
        "content_type": image.content_type
    }

from fastapi import APIRouter

api_router = APIRouter()


@api_router.get("/health")
def health_check():
    return {"status": "ok", "service": "HackMatrix API", "version": "1.0.0"}

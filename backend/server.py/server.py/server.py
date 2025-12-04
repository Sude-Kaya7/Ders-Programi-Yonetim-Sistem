# backend/server.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, Dict, Any, List

app = FastAPI(title="Ders Programı Yönetimi API")

origins = ["*"] 
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------------------------------
# Veritabanı Simülasyonu
# ----------------------------------------------------

MOCKED_USERS = {
    # Bölüm Yetkilisi (department_rep)
    "ayse.yilmaz@fakulte.edu.tr": {
        "email": "ayse.yilmaz@fakulte.edu.tr",
        "password_hash": "123456", 
        "full_name": "Ayşe Yılmaz",
        "role": "department_rep",
        "department_name": "Yazılım Mühendisliği"
    }
}

MOCKED_COURSES = [
    {"code": "YZM201", "name": "Algoritma Analizi", "time": "Pzt 09:00", "classroom": "D-112", "instructor": "Dr. X"},
    {"code": "YZM205", "name": "Veri Yapıları LAB", "time": "Sal 14:00", "classroom": "Lab B-05", "instructor": "Dr. X"},
    {"code": "MAT201", "name": "Diferansiyel Denklemler", "time": "Çar 11:00", "classroom": "Amfi C-101", "instructor": "Prof. Y"}
]

class LoginRequest(BaseModel):
    email: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    token: Optional[str] = None
    role: Optional[str] = None
    user: Optional[Dict[str, Any]] = None
    message: Optional[str] = None

# ----------------------------------------------------
# API Uç Noktaları
# ----------------------------------------------------

@app.post("/api/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """Kullanıcı girişini doğrular."""
    user = MOCKED_USERS.get(request.email)

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Bu e-posta sistemde kayıtlı değildir. Sadece yetkililer giriş yapabilir."
        )

    if user["password_hash"] == request.password: 
        return LoginResponse(
            success=True,
            token="mock_jwt_token",
            role=user["role"],
            user={"full_name": user["full_name"], "department_name": user.get("department_name")}
        )
    else:
        raise HTTPException(
            status_code=401,
            detail="Hatalı şifre. Lütfen bilgilerinizi kontrol edin."
        )

@app.get("/api/dashboard/courses", response_model=List[Dict[str, Any]])
async def get_dashboard_data():
    """Örnek ders verilerini döndürür."""
    return MOCKED_COURSES
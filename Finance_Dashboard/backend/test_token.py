import os
from dotenv import load_dotenv
load_dotenv()
from jose import jwt

SECRET_KEY = os.getenv("SECRET_KEY")
print("Key:", SECRET_KEY)

token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIzIiwiZXhwIjoxNzg1MDAyOTIxfQ.NDTyrnUkZNqyru9o2nFD4C6Qm2XB-r5WhzSLVK2_cvI"
try:
    payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
    print("SUCCESS:", payload)
except Exception as e:
    print("FAILED:", e)
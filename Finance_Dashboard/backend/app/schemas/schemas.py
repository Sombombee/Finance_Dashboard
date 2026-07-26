from datetime import date, datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict


class UserRegister(BaseModel):
    email: str
    username: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str


class IncomeCreate(BaseModel):
    amount: float
    description: str
    date: date


class ExpenseCreate(BaseModel):
    category_id: int
    amount: float
    description: str
    date: date


class BudgetCreate(BaseModel):
    category_id: int
    limit: float
    month: str


class ExpenseResponse(BaseModel):
    id: int
    amount: float
    description: str
    date: date

    
    model_config = ConfigDict(from_attributes=True)


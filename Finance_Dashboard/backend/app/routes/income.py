from app.database import get_db
from app.models.models import Income
from app.routes.deps import get_current_user_from_token
from app.schemas.schemas import IncomeCreate
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

router = APIRouter(prefix="/api/incomes", tags=["income"])


@router.get("/")
def get_incomes(
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    incomes = db.query(Income).filter(Income.user_id == current_user.id).all()
    return incomes


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_income(
    income: IncomeCreate,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    new_income = Income(user_id=current_user.id, **income.dict())
    db.add(new_income)
    db.commit()
    db.refresh(new_income)
    return new_income


@router.put("/{income_id}")
def update_income(
    income_id: int,
    income: IncomeCreate,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    db_income = (
        db.query(Income)
        .filter(Income.id == income_id, Income.user_id == current_user.id)
        .first()
    )

    if not db_income:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Income not found"
        )

    for key, value in income.dict().items():
        setattr(db_income, key, value)

    db.commit()
    db.refresh(db_income)
    return db_income


@router.delete("/{income_id}")
def delete_income(
    income_id: int,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    db_income = (
        db.query(Income)
        .filter(Income.id == income_id, Income.user_id == current_user.id)
        .first()
    )

    if not db_income:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Income not found"
        )

    db.delete(db_income)
    db.commit()
    return {"detail": "Income deleted"}
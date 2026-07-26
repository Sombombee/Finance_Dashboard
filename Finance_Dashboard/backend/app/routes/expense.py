from app.database import get_db
from app.models.models import Expense
from app.routes.deps import get_current_user_from_token
from app.schemas.schemas import ExpenseCreate
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

router = APIRouter(prefix="/api/expenses", tags=["expense"])


@router.get("/")
def get_expenses(
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    expenses = db.query(Expense).filter(Expense.user_id == current_user.id).all()
    return expenses


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_expense(
    expense: ExpenseCreate,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    new_expense = Expense(user_id=current_user.id, **expense.dict())
    db.add(new_expense)
    db.commit()
    db.refresh(new_expense)
    return new_expense


@router.put("/{expense_id}")
def update_expense(
    expense_id: int,
    expense: ExpenseCreate,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    db_expense = (
        db.query(Expense)
        .filter(Expense.id == expense_id, Expense.user_id == current_user.id)
        .first()
    )

    if not db_expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Expense not found"
        )

    for key, value in expense.dict().items():
        setattr(db_expense, key, value)

    db.commit()
    db.refresh(db_expense)
    return db_expense


@router.delete("/{expense_id}")
def delete_expense(
    expense_id: int,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    db_expense = (
        db.query(Expense)
        .filter(Expense.id == expense_id, Expense.user_id == current_user.id)
        .first()
    )

    if not db_expense:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Expense not found"
        )

    db.delete(db_expense)
    db.commit()
    return {"detail": "Expense deleted"}
from app.database import get_db
from app.models.models import Budget
from app.routes.deps import get_current_user_from_token
from app.schemas.schemas import BudgetCreate
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

router = APIRouter(prefix="/api/budgets", tags=["budget"])


@router.get("/")
def get_budgets(
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    budgets = db.query(Budget).filter(Budget.user_id == current_user.id).all()
    return budgets


@router.post("/", status_code=status.HTTP_201_CREATED)
def create_budget(
    budget: BudgetCreate,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    new_budget = Budget(user_id=current_user.id, **budget.dict())
    db.add(new_budget)
    db.commit()
    db.refresh(new_budget)
    return new_budget


@router.put("/{budget_id}")
def update_budget(
    budget_id: int,
    budget: BudgetCreate,
    current_user=Depends(get_current_user_from_token),
    db: Session = Depends(get_db),
):
    db_budget = (
        db.query(Budget)
        .filter(Budget.id == budget_id, Budget.user_id == current_user.id)
        .first()
    )

    if not db_budget:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Budget not found"
        )

    for key, value in budget.dict().items():
        setattr(db_budget, key, value)

    db.commit()
    db.refresh(db_budget)
    return db_budget
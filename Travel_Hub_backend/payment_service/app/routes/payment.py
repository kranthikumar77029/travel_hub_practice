
from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session

from payment_service.app.database.connection import get_db
from payment_service.app.schemas.payment import (
    PaymentCreate,
    PaymentResponse,
    PaymentListResponse,
    PaymentStatusUpdate
)
from payment_service.app.services.payment_service import payment_service

# Reuse authentication from Auth Service
from auth_service.app.core.dependencies import (
    get_current_user,
    require_role,
)

router = APIRouter(
    prefix="/payments",
    tags=["Payments"]
)


# Create payment
@router.post(
    "/",
    response_model=PaymentResponse,
    status_code=status.HTTP_201_CREATED
)
def create_payment(
    data: PaymentCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return payment_service.create_payment(
        db,
        data,
        current_user.id
    )


# Get payment by ID
@router.get(
    "/{payment_id}",
    response_model=PaymentResponse
)
def get_payment(
    payment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    return payment_service.get_payment(
        db,
        payment_id,
        current_user.id
    )


# Get customer payment history
@router.get(
    "/customer/{customer_id}",
    response_model=PaymentListResponse
)
def get_customer_payments(
    customer_id: int,
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    # Customers can only view their own payment history
    if current_user.role == "customer" and current_user.id != customer_id:
        from fastapi import HTTPException
        raise HTTPException(
            status_code=403,
            detail="You cannot access another customer's payments"
        )

    return payment_service.get_customer_payments(
        db,
        customer_id,
        page,
        page_size
    )


# Get all payments (admin only)
@router.get(
    "/",
    response_model=PaymentListResponse
)
def get_all_payments(
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin"))
):
    result = payment_service.payment_repository.get_all(
        db,
        page,
        page_size
    )

    return {
        "totalPayments": result["total"],
        "page": result["page"],
        "pageSize": result["pageSize"],
        "totalPages": result["totalPages"],
        "payments": result["records"]
    }

#payment status update

@router.patch("/{payment_id}/status", response_model=PaymentResponse)
def update_payment_status(
    payment_id: int,
    data: PaymentStatusUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(require_role("admin")),
):
    return payment_service.update_payment_status(
        db,
        payment_id,
        data,
    )
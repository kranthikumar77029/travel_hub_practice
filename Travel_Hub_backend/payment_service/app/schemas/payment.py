
from datetime import datetime
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class PaymentCreate(BaseModel):
    booking_id: int = Field(gt=0)

    payment_method: Literal[
        "upi",
        "card",
        "net_banking",
        "wallet"
    ]


class PaymentResponse(BaseModel):
    id: int
    payment_reference: str

    booking_id: int
    customer_id: int

    amount: Decimal
    currency: str

    payment_method: str
    payment_provider: str | None

    provider_payment_id: str | None

    payment_status: str
    failure_reason: str | None

    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class PaymentStatusUpdate(BaseModel):
    payment_status: Literal[
        "processing",
        "successful",
        "failed",
        "refunded"
    ]

    provider_payment_id: str | None = None
    failure_reason: str | None = Field(
        default=None,
        max_length=500
    )


class PaymentListResponse(BaseModel):
    totalPayments: int
    page: int
    pageSize: int
    totalPages: int
    payments: list[PaymentResponse]

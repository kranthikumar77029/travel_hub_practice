
from sqlalchemy.orm import Session

from payment_service.app.models.payment import Payment
from payment_service.app.core.pagination import paginate_query


class PaymentRepository:

    # Create payment
    def create(self, db: Session, payment_data: dict):

        payment = Payment(**payment_data)

        db.add(payment)
        db.commit()
        db.refresh(payment)

        return payment

    # Get payment by ID
    def get_by_id(self, db: Session, payment_id: int):

        return (
            db.query(Payment)
            .filter(Payment.id == payment_id)
            .first()
        )

    # Get payment by reference
    def get_by_reference(
        self,
        db: Session,
        payment_reference: str
    ):

        return (
            db.query(Payment)
            .filter(Payment.payment_reference == payment_reference)
            .first()
        )

    # Get payments by booking ID
    def get_by_booking_id(self, db: Session, booking_id: int):

        return (
            db.query(Payment)
            .filter(Payment.booking_id == booking_id)
            .order_by(Payment.created_at.desc())
            .all()
        )

    # Get payment history by customer
    def get_by_customer_id(
        self,
        db: Session,
        customer_id: int,
        page: int = 1,
        page_size: int = 10
    ):

        query = (
            db.query(Payment)
            .filter(Payment.customer_id == customer_id)
            .order_by(Payment.created_at.desc())
        )

        return paginate_query(query, page, page_size)

    # Get all payments
    def get_all(
        self,
        db: Session,
        page: int = 1,
        page_size: int = 10
    ):

        query = (
            db.query(Payment)
            .order_by(Payment.created_at.desc())
        )

        return paginate_query(query, page, page_size)

    # Update payment
    def update(
        self,
        db: Session,
        payment: Payment,
        update_data: dict
    ):

        for key, value in update_data.items():
            setattr(payment, key, value)

        db.commit()
        db.refresh(payment)

        return payment


payment_repository = PaymentRepository()

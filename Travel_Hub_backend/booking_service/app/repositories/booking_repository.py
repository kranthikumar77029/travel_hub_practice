
from sqlalchemy.orm import Session

from booking_service.app.models.booking import Booking
from booking_service.app.core.pagination import paginate_query


class BookingRepository:

    # CREATE BOOKING
    def create(self, db: Session, data: dict):

        booking = Booking(**data)

        db.add(booking)
        db.commit()
        db.refresh(booking)

        return booking

    # GET BOOKING BY ID
    def get_by_id(self, db: Session, booking_id: int):

        return (
            db.query(Booking)
            .filter(Booking.id == booking_id)
            .first()
        )

    # GET BOOKING BY REFERENCE
    def get_by_reference(self, db: Session, booking_reference: str):

        return (
            db.query(Booking)
            .filter(
                Booking.booking_reference == booking_reference
            )
            .first()
        )

    # GET ALL BOOKINGS
    def get_all(self, db: Session, page: int = 1, page_size: int = 10):

        query = (
            db.query(Booking)
            .order_by(Booking.id.desc())
        )

        return paginate_query(
            query,
            page=page,
            page_size=page_size,
        )

    # GET BOOKINGS BY CUSTOMER
    def get_by_customer(
        self,
        db: Session,
        customer_id: int,
        page: int = 1,
        page_size: int = 10,
    ):

        query = (
            db.query(Booking)
            .filter(Booking.customer_id == customer_id)
            .order_by(Booking.id.desc())
        )

        return paginate_query(
            query,
            page=page,
            page_size=page_size,
        )

    # UPDATE BOOKING
    def update(self, db: Session, booking, data: dict):

        for key, value in data.items():
            setattr(booking, key, value)

        db.commit()
        db.refresh(booking)

        return booking

    # DELETE BOOKING
    def delete(self, db: Session, booking):

        db.delete(booking)
        db.commit()

        return True

def update_payment_status(self, db, booking, payment_status):
    booking.payment_status = payment_status

    db.commit()
    db.refresh(booking)

    return booking

booking_repository = BookingRepository()


from math import ceil


def paginate_query(query, page: int = 1, page_size: int = 10):
    """
    Apply pagination to a SQLAlchemy query.

    Filtering and sorting should happen before calling this function.
    """

    total_records = query.count()

    total_pages = ceil(total_records / page_size) if total_records else 0

    records = (
        query
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    return {
        "total": total_records,
        "page": page,
        "pageSize": page_size,
        "totalPages": total_pages,
        "records": records,
    }

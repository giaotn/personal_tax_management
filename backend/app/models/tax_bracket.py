
from sqlalchemy import Column, Integer, Numeric, ForeignKey
from app.database import Base


class TaxBracket(Base):
    __tablename__ = "tax_bracket"

    # Primary key
    id = Column(Integer, primary_key=True, index=True)

    # Năm áp dụng biểu thuế
    tax_year = Column(Integer, nullable=False)

    # Thứ tự bậc thuế
    bracket_level = Column(Integer, nullable=False)

    # Mức thu nhập tối thiểu của bậc
    lower_bound = Column(Numeric(18, 2), nullable=False)

    # Mức thu nhập tối đa của bậc
    # Có thể NULL nếu là bậc cuối cùng
    upper_bound = Column(Numeric(18, 2), nullable=True)

    # Thuế suất (%)
    tax_rate = Column(Numeric(5, 2), nullable=False)

    # Số tiền giảm trừ lũy tiến
    progressive_deduction = Column(
        Numeric(18, 2),
        nullable=False,
        default=0
    )

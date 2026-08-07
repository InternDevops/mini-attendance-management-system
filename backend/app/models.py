from sqlalchemy import (
    Column,
    Integer,
    String,
    Boolean,
    Date,
    Time,
    DateTime,
    ForeignKey,
    UniqueConstraint,
    CheckConstraint
)
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship

from app.database import Base


# ==========================
# Users Table
# ==========================
class User(Base):
    __tablename__ = "users"

    __table_args__ = (
        CheckConstraint(
            "role IN ('admin', 'user')",
            name="check_user_role"
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    username = Column(
        String(50),
        unique=True,
        nullable=False
    )

    password_hash = Column(
        String(255),
        nullable=False
    )

    role = Column(
        String(20),
        nullable=False,
        default="admin"
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )


# ==========================
# Employees Table
# ==========================
class Employee(Base):
    __tablename__ = "employees"

    __table_args__ = (
        CheckConstraint(
            "status IN ('Active', 'Inactive')",
            name="check_employee_status"
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    employee_code = Column(
        String(20),
        unique=True,
        nullable=False
    )

    name = Column(
        String(100),
        nullable=False
    )

    email = Column(
        String(100),
        unique=True,
        nullable=False
    )

    mobile_number = Column(
        String(15),
        nullable=False
    )

    department = Column(
        String(50),
        nullable=False
    )

    designation = Column(
        String(50),
        nullable=False
    )

    status = Column(
        String(10),
        nullable=False,
        default="Active"
    )

    is_deleted = Column(
        Boolean,
        default=False
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    # Relationship with Attendance
    attendance_records = relationship(
        "Attendance",
        back_populates="employee",
        cascade="all, delete-orphan"
    )


# ==========================
# Attendance Table
# ==========================
class Attendance(Base):
    __tablename__ = "attendance"

    __table_args__ = (
        UniqueConstraint(
            "employee_id",
            "attendance_date",
            name="unique_attendance"
        ),
        CheckConstraint(
            "status IN ('Present', 'Absent', 'Half-Day', 'Leave')",
            name="check_attendance_status"
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(
        Integer,
        ForeignKey("employees.id", ondelete="CASCADE"),
        nullable=False
    )

    attendance_date = Column(
        Date,
        nullable=False
    )

    check_in_time = Column(
        Time,
        nullable=True
    )

    check_out_time = Column(
        Time,
        nullable=True
    )

    status = Column(
        String(10),
        nullable=False
    )

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now()
    )

    # Relationship with Employee
    employee = relationship(
        "Employee",
        back_populates="attendance_records"
    )
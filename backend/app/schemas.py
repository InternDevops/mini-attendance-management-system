from pydantic import BaseModel, EmailStr
from datetime import date, time, datetime
from typing import Optional
from typing import List


# ==========================
# User Schemas
# ==========================

class UserBase(BaseModel):
    username: str
    role: str = "admin"


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# ==========================
# Employee Schemas
# ==========================

class EmployeeBase(BaseModel):
    employee_code: str
    name: str
    email: EmailStr
    mobile_number: str
    department: str
    designation: str
    status: str = "Active"


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeUpdate(BaseModel):
    employee_code: Optional[str] = None
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    mobile_number: Optional[str] = None
    department: Optional[str] = None
    designation: Optional[str] = None
    status: Optional[str] = None


class EmployeeResponse(EmployeeBase):
    id: int
    is_deleted: bool
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# ==========================
# Attendance Schemas
# ==========================
class AttendanceBase(BaseModel):
    employee_id: int
    attendance_date: date
    check_in_time: Optional[time] = None
    check_out_time: Optional[time] = None
    status: str


class AttendanceCreate(AttendanceBase):
    pass


class AttendanceUpdate(BaseModel):
    check_in_time: Optional[time] = None
    check_out_time: Optional[time] = None
    status: Optional[str] = None


class AttendanceResponse(AttendanceBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


#List of Employees with Pagination
class EmployeeListResponse(BaseModel):
    total_records: int
    page: int
    limit: int
    total_pages: int
    employees: List[EmployeeResponse]

#token schema
class Token(BaseModel):
    access_token: str
    token_type: str
    role: str

#user schema for creating
class UserCreate(BaseModel):
    username: str
    password: str
    role: str = "admin"

#user schema for response
class UserResponse(BaseModel):
    id: int
    username: str
    role: str

    class Config:
        from_attributes = True

#Department Count Schema for Dashboard
class DepartmentCount(BaseModel):
    department: str
    employee_count: int

#Dashboard Response Schema
class DashboardResponse(BaseModel):
    total_employees: int
    active_employees: int
    present_today: int
    absent_today: int
    department_counts: list[DepartmentCount]
from sqlalchemy.orm import Session
from app import models, schemas
from sqlalchemy import or_
from sqlalchemy import func
from datetime import date


#Create Employee
def create_employee(db: Session, employee: schemas.EmployeeCreate):

    if get_employee_by_email(db, employee.email):
        return "EMAIL_EXISTS"

    if get_employee_by_code(db, employee.employee_code):
        return "CODE_EXISTS"

    db_employee = models.Employee(**employee.model_dump())

    db.add(db_employee)
    db.commit()
    db.refresh(db_employee)

    return db_employee

#Get All Employees
def get_employees(
    db: Session,
    search: str = "",
    page: int = 1,
    limit: int = 10,
    sort_by: str = "id"
):

    query = db.query(models.Employee).filter(
        models.Employee.is_deleted == False
    )

    if search:
        query = query.filter(
            or_(
                models.Employee.name.ilike(f"%{search}%"),
                models.Employee.department.ilike(f"%{search}%")
            )
        )

    total_records = query.count()

    if hasattr(models.Employee, sort_by):
        query = query.order_by(getattr(models.Employee, sort_by))

    employees = (
        query
        .offset((page - 1) * limit)
        .limit(limit)
        .all()
    )

    total_pages = (total_records + limit - 1) // limit

    return {
        "total_records": total_records,
        "page": page,
        "limit": limit,
        "total_pages": total_pages,
        "employees": employees
    }

#Get Employee by ID
def get_employee(db: Session, employee_id: int):
    return (
        db.query(models.Employee)
        .filter(
            models.Employee.id == employee_id,
            models.Employee.is_deleted == False
        )
        .first()
    )

#Update Employee
def update_employee(db: Session, employee_id: int, employee: schemas.EmployeeUpdate):
    db_employee = get_employee(db, employee_id)

    if not db_employee:
        return None

    update_data = employee.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(db_employee, key, value)

    db.commit()
    db.refresh(db_employee)

    return db_employee

#Delete Employee
def delete_employee(db: Session, employee_id: int):
    db_employee = get_employee(db, employee_id)

    if not db_employee:
        return None

    db_employee.is_deleted = True

    db.commit()

    return db_employee

#Get Employee by Email
def get_employee_by_email(db: Session, email: str):
    return db.query(models.Employee).filter(
        models.Employee.email == email,
        models.Employee.is_deleted == False
    ).first()

#Get Employee by Employee Code
def get_employee_by_code(db: Session, employee_code: str):
    return db.query(models.Employee).filter(
        models.Employee.employee_code == employee_code,
        models.Employee.is_deleted == False
    ).first()

#Get User by Username
def get_user_by_username(db: Session, username: str):
    return (
        db.query(models.User)
        .filter(models.User.username == username)
        .first()
    )

#Create User
def create_user(db: Session, user: schemas.UserCreate):

    from core.security import hash_password

    db_user = models.User(
        username=user.username,
        password_hash=hash_password(user.password),
        role=user.role
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user

#Mark Attendance
def mark_attendance(
    db: Session,
    attendance: schemas.AttendanceCreate
):

    db_attendance = models.Attendance(
        **attendance.model_dump()
    )

    db.add(db_attendance)
    db.commit()
    db.refresh(db_attendance)

    return db_attendance

#Check Attendance exists
def attendance_exists(
    db: Session,
    employee_id: int,
    attendance_date
):

    return (
        db.query(models.Attendance)
        .filter(
            models.Attendance.employee_id == employee_id,
            models.Attendance.attendance_date == attendance_date
        )
        .first()
    )

#Get All Attendance
def get_attendance(db: Session):

    return (
        db.query(models.Attendance)
        .all()
    )

#Get Attendance by Employee ID
def get_employee_attendance(
    db: Session,
    employee_id: int
):

    return (
        db.query(models.Attendance)
        .filter(
            models.Attendance.employee_id == employee_id
        )
        .order_by(
            models.Attendance.attendance_date.desc()
        )
        .all()
    )

#Get Attendance Summary
def attendance_summary(db: Session):

    return (
        db.query(
            models.Attendance.status,
            func.count(models.Attendance.id)
        )
        .group_by(
            models.Attendance.status
        )
        .all()
    )

#Get Dashboard Statistics
def get_dashboard_statistics(db: Session):

    today = date.today()

    # Total Employees
    total_employees = (
        db.query(models.Employee)
        .filter(models.Employee.is_deleted == False)
        .count()
    )

    # Active Employees
    active_employees = (
        db.query(models.Employee)
        .filter(
            models.Employee.status == "Active",
            models.Employee.is_deleted == False
        )
        .count()
    )

    # Present Today
    present_today = (
        db.query(models.Attendance)
        .filter(
            models.Attendance.attendance_date == today,
            models.Attendance.status == "Present"
        )
        .count()
    )

    # Absent Today
    absent_today = (
        db.query(models.Attendance)
        .filter(
            models.Attendance.attendance_date == today,
            models.Attendance.status == "Absent"
        )
        .count()
    )

    # Department Count
    departments = (
        db.query(
            models.Employee.department,
            func.count(models.Employee.id)
        )
        .filter(models.Employee.is_deleted == False)
        .group_by(models.Employee.department)
        .all()
    )

    department_counts = [
        {
            "department": department,
            "employee_count": count
        }
        for department, count in departments
    ]

    return {
        "total_employees": total_employees,
        "active_employees": active_employees,
        "present_today": present_today,
        "absent_today": absent_today,
        "department_counts": department_counts
    }
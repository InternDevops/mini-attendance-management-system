from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import crud, schemas
from app.dependencies import get_db
from app.auth import (
    get_current_user,
    get_current_admin
)

router = APIRouter(
    prefix="/attendance",
    tags=["Attendance"]
)

#Mark Attendance
@router.post(
    "/",
    response_model=schemas.AttendanceResponse
)
def mark_attendance(
    attendance: schemas.AttendanceCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):

    existing = crud.attendance_exists(
        db,
        attendance.employee_id,
        attendance.attendance_date
    )

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Attendance already marked"
        )

    return crud.mark_attendance(
        db,
        attendance
    )

#Get All Attendance
@router.get(
    "/",
    response_model=list[schemas.AttendanceResponse]
)
def get_attendance(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return crud.get_attendance(db)

#Get Attendance by Employee ID
@router.get(
    "/history/{employee_id}",
    response_model=list[schemas.AttendanceResponse]
)
def employee_history(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return crud.get_employee_attendance(
        db,
        employee_id
    )

#Get Attendance Summary
@router.get("/summary")
def attendance_summary(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return crud.attendance_summary(db)


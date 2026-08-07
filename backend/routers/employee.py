from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi import Query
from app import crud, schemas
from app.dependencies import get_db
from app.auth import get_current_admin
from app.auth import get_current_user

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


#Create Employee
@router.post("/", response_model=schemas.EmployeeResponse)
def create_employee(
    employee: schemas.EmployeeCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):

    result = crud.create_employee(db, employee)

    if result == "EMAIL_EXISTS":
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    if result == "CODE_EXISTS":
        raise HTTPException(
            status_code=400,
            detail="Employee Code already exists"
        )

    return result

#Get All Employees
@router.get(
    "/",
    response_model=schemas.EmployeeListResponse
)
def get_employees(

    search: str = "",

    page: int = Query(1, ge=1),

    limit: int = Query(10, ge=1, le=100),

    sort_by: str = "id",

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    return crud.get_employees(
        db,
        search,
        page,
        limit,
        sort_by
    )

#Get Employee by ID
@router.get("/{employee_id}", response_model=schemas.EmployeeResponse)
def get_employee(employee_id: int, db: Session = Depends(get_db), current_user=Depends(get_current_user)):
    employee = crud.get_employee(db, employee_id)

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return employee

#Update Employee
@router.put("/{employee_id}", response_model=schemas.EmployeeResponse)
def update_employee(
    employee_id: int,
    employee: schemas.EmployeeUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):
    updated = crud.update_employee(
        db,
        employee_id,
        employee
    )

    if updated is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return updated

#Delete Employee
@router.delete("/{employee_id}")
def delete_employee(
    employee_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_admin)
):
    deleted = crud.delete_employee(
        db,
        employee_id
    )

    if deleted is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    return {
        "message": "Employee deleted successfully"
    }


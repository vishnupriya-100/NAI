

from app.schemas.user import UserUpdate

from app.auth.dependencies import get_current_user
from app.schemas.user import UserLogin, TokenResponse
from app.auth.security import verify_password
from app.auth.jwt import create_access_token
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError, SQLAlchemyError

from app.database import get_db
from app.models.user import User
from app.schemas.user import UserRegister, UserResponse
from app.auth.security import hash_password

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=status.HTTP_201_CREATED
)
def register_user(
    user_data: UserRegister,
    db: Session = Depends(get_db)
):
    # Check whether email already exists
    existing_user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=409,
            detail="Email already registered"
        )

    # Check whether mobile number already exists
    if user_data.mobile:
        existing_mobile = db.query(User).filter(
            User.mobile == user_data.mobile
        ).first()

        if existing_mobile:
            raise HTTPException(
                status_code=409,
                detail="Mobile number already registered"
            )

    # Create new user
    try:
        new_user = User(
            full_name=user_data.full_name,
            email=user_data.email,
            mobile=user_data.mobile,
            hashed_password=hash_password(user_data.password)
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        print("USER REGISTERED SUCCESSFULLY")

        return new_user

    except IntegrityError as e:
        db.rollback()
        print("DATABASE INTEGRITY ERROR:", repr(e))

        raise HTTPException(
            status_code=409,
            detail="Email or mobile number already exists"
        )

    except SQLAlchemyError as e:
        db.rollback()
        print("DATABASE ERROR:", repr(e))

        raise HTTPException(
            status_code=500,
            detail="Database operation failed"
        )

    except Exception as e:
        db.rollback()
        print("REGISTRATION ERROR:", repr(e))

        raise HTTPException(
            status_code=500,
            detail="Registration failed"
        )

@router.post("/login", response_model=TokenResponse)
def login_user(
    user_data: UserLogin,
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(
        User.email == user_data.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        user_data.password,
        user.hashed_password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not user.is_active:
        raise HTTPException(
            status_code=403,
            detail="Account is inactive"
        )

    access_token = create_access_token(
        data={"sub": str(user.id)}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.get("/profile", response_model=UserResponse)
def get_user_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user
@router.put("/profile", response_model=UserResponse)
def update_profile(
    user_data: UserUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if user_data.full_name is not None:
        current_user.full_name = user_data.full_name

    if user_data.mobile is not None:
        existing_mobile = db.query(User).filter(
            User.mobile == user_data.mobile,
            User.id != current_user.id
        ).first()

        if existing_mobile:
            raise HTTPException(
                status_code=409,
                detail="Mobile number already registered"
            )

        current_user.mobile = user_data.mobile

    db.commit()
    db.refresh(current_user)

    return current_user
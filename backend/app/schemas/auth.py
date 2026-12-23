from pydantic import BaseModel, Field

from app.core.settings import PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, USERNAME_MAX_LENGTH


class Credentials(BaseModel):
    username: str = Field(min_length=1, max_length=USERNAME_MAX_LENGTH)
    password: str = Field(min_length=PASSWORD_MIN_LENGTH, max_length=PASSWORD_MAX_LENGTH)


class RecoverRequest(BaseModel):
    username: str = Field(min_length=1, max_length=USERNAME_MAX_LENGTH)
    recoveryCode: str = Field(min_length=1, max_length=128)
    newPassword: str = Field(min_length=PASSWORD_MIN_LENGTH, max_length=PASSWORD_MAX_LENGTH)


class PublicUser(BaseModel):
    id: str
    username: str


class RegisterResponse(BaseModel):
    user: PublicUser
    recoveryCode: str


class LoginResponse(BaseModel):
    user: PublicUser

import hashlib
import secrets

from argon2 import PasswordHasher
from argon2.exceptions import InvalidHashError, VerificationError, VerifyMismatchError
from argon2.low_level import Type

# Modest Argon2id cost for local sign-in on Windows 10 with 8 GB RAM.
_HASHER = PasswordHasher(
    time_cost=2,
    memory_cost=19456,
    parallelism=1,
    hash_len=32,
    salt_len=16,
    type=Type.ID,
)


def hash_secret(value: str) -> str:
    return _HASHER.hash(value)


def verify_secret(hashed: str, value: str) -> bool:
    try:
        return _HASHER.verify(hashed, value)
    except (VerifyMismatchError, VerificationError, InvalidHashError):
        return False


def new_recovery_code() -> str:
    raw = secrets.token_hex(8).upper()
    return f"{raw[0:4]}-{raw[4:8]}-{raw[8:12]}-{raw[12:16]}"


def new_session_token() -> str:
    return secrets.token_urlsafe(32)


def hash_session_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()

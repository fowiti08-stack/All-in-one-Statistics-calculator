import os
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[3]
DATA_DIR = Path(os.environ.get("STATS_CALC_DATA_DIR", REPO_ROOT / "data"))
SQLITE_PATH = DATA_DIR / "stats_calc.sqlite"
DATABASE_URL = os.environ.get("STATS_CALC_DATABASE_URL", f"sqlite:///{SQLITE_PATH}")
ENGINE_VERSION = "0.1.0-accounts"
SESSION_COOKIE = "stats_calc_session"
SESSION_DAYS = 14
PASSWORD_MIN_LENGTH = 8
PASSWORD_MAX_LENGTH = 128
USERNAME_MAX_LENGTH = 64

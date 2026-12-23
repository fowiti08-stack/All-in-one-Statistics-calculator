from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[3]
DATA_DIR = REPO_ROOT / "data"
SQLITE_PATH = DATA_DIR / "stats_calc.sqlite"
DATABASE_URL = f"sqlite:///{SQLITE_PATH}"
ENGINE_VERSION = "0.0.0-setup"

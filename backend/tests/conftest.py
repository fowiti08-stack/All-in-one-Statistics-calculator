import os
from pathlib import Path

TEST_DB = Path("/tmp/stats-calc-auth-tests.sqlite")
if TEST_DB.exists():
    TEST_DB.unlink()
os.environ["STATS_CALC_DATABASE_URL"] = f"sqlite:///{TEST_DB}"

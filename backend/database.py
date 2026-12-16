
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# MySQL Database Configuration
DATABASE_URL = "mysql+pymysql://root:@127.0.0.1:3306/civiclink_db"

# Create Database Engine
engine = create_engine(
    DATABASE_URL,
    echo=True
)

# Create Database Session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base Class for Database Models
Base = declarative_base()


# Database Connection Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

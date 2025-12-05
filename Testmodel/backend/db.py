from sqlalchemy import create_engine, Column, Integer, String, Float, Text, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

DATABASE_URL = "postgresql://postgres:1234567@localhost:5432/Atharna"

Base = declarative_base()
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind=engine)

class Museum(Base):
    __tablename__ = 'Museum'
    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True)
    type = Column(String, default="UNKNOWN")          
    location = Column(String, default="CAIRO")
    info = Column(Text)        


class Rating(Base):
    __tablename__ = 'Rating'
    id = Column(Integer,primary_key=True)
    userId = Column(Integer)
    placeId = Column(Integer,ForeignKey('Museum.id'))
    rating = Column(Float)
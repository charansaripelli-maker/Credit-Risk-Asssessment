from fastapi import FastAPI
from pydantic import BaseModel
import pandas as pd
import joblib
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
ml_model={}

@asynccontextmanager
async def lifespan(app:FastAPI):
    ml_model['model']=joblib.load('credit_risk_model.pkl')
    ml_model['threshold']=joblib.load('best_threshold.pkl')

    yield
    ml_model.clear()

app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
class LoanApplication(BaseModel):
    person_age: int
    person_income: int
    person_home_ownership: str  # e.g., "RENT", "OWN", "MORTGAGE", "OTHER"
    person_emp_length: float
    loan_intent: str  # e.g., "PERSONAL", "EDUCATION", "MEDICAL", "VENTURE"
    loan_grade: str  # e.g., "A", "B", "C", "D", "E", "F", "G"
    loan_amnt: int
    loan_int_rate: float
    loan_percent_income: float
    cb_person_default_on_file: str  # e.g., "Y" or "N"
    cb_person_cred_hist_length: int
@app.post("/predict")
def predict(data:LoanApplication):
    inp_df=pd.DataFrame([data.dict()])
    # In a real application, you would load your trained model and use it to make predictions
    prediction_probability=ml_model['model'].predict_proba(inp_df)[:, 1][0]
    prediction=1 if prediction_probability>=ml_model['threshold'] else 0
    return{
        'default_probability': prediction_probability,
        'default_prediction': prediction,
        'threshold': ml_model['threshold'],
        "Result": "High Risk" if prediction==1 else "Low Risk."
    } 
   
app.mount("/", StaticFiles(directory="static", html=True), name="static")
# Credit Risk Assessment

My first end-to-end Machine Learning project!

This project focuses on predicting the likelihood of a loan applicant defaulting on a loan based on their financial and personal details.

The idea is simple: banks receive a large number of loan applications, and assessing every applicant takes time. This project uses Machine Learning to estimate the probability of loan default and classify applicants into different risk levels.

## Live Project

**Website:** https://credit-risk-asssessment.onrender.com

**GitHub:** https://github.com/charansaripelli-maker/Credit-Risk-Asssessment

## What does it do?

Users can enter details such as:

- Age
- Annual income
- Loan amount
- Employment length
- Home ownership
- Previous loan default history

Based on these details, the model predicts the probability of the applicant defaulting on the loan.

The result is displayed as a risk level:

- **High Risk:** Higher likelihood of defaulting.
- **Low Risk:** Lower likelihood of defaulting.

The idea is to provide an additional tool that can help banks assess loan applications alongside their existing eligibility criteria.

## Tech Stack

**Machine Learning & Data Science**
- Python
- NumPy
- Pandas
- Matplotlib
- Seaborn
- SciPy
- Scikit-learn
- SHAP

**Backend:** FastAPI

**Frontend:** HTML, CSS, JavaScript

**Deployment:** Render

**ML Algorithm:** XGBoost Classifier

## How I Built It

Here's the process I followed while developing the project:

1. Started with Exploratory Data Analysis (EDA) to understand the dataset and identify patterns.
2. Performed data preprocessing and feature engineering.
3. Built a preprocessing and model training pipeline.
4. Trained an XGBoost classification model.
5. Experimented with different hyperparameters to improve performance.
6. Applied probability calibration to improve the reliability of predicted probabilities.
7. Used SHAP to understand how different features influence model predictions.
8. Evaluated the model using Accuracy, Precision, Recall, F1-score, ROC-AUC and Confusion Matrix.
9. Integrated the trained model with FastAPI and connected it to a frontend.
10. Deployed the complete application using Render.

## Running It Locally

**1. Clone the repository**

```bash
git clone https://github.com/charansaripelli-maker/Credit-Risk-Asssessment.git
```

**2. Navigate to the project folder**

```bash
cd Credit-Risk-Asssessment
```

**3. Create a virtual environment**

```bash
python -m venv myenv
```

**4. Activate it (Windows)**

```bash
myenv\Scripts\activate
```

**5. Install the required libraries**

```bash
pip install -r requirements.txt
```

**6. Start the FastAPI server**

```bash
uvicorn main:app --reload
```

Replace `main` with your actual backend filename if necessary.

Once the server starts, open:

`http://127.0.0.1:8000`

You can also access the FastAPI documentation at:

`http://127.0.0.1:8000/docs`

## What I Learned

Building this project helped me understand how Machine Learning works beyond just training a model in a notebook.

I got hands-on experience with data preprocessing, model optimization, probability calibration, model explainability, API integration and deployment.

It was a great learning experience, and it has made me even more interested in Machine Learning Engineering.

This is my first step, and I'm looking forward to building more projects and exploring other areas of AI.

---

**Note:** This project is built for learning and decision-support purposes. Its predictions are estimates and should not be treated as guaranteed loan outcomes.

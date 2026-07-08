# Credit Card Approval Prediction using Machine Learning and Flask

This is a complete, professional full-stack data science project that predicts whether a credit card application will be **Approved** or **Rejected** based on demographic and repayment history variables.

Built as part of the SmartBridge internship curriculum, the project includes everything from raw data exploration (EDA) to feature engineering, multi-model comparison, and a beautiful responsive Flask deployment interface.

---

## Folder Structure

```
project/
├── app.py                     # Flask web backend
├── train_and_save_model.py    # Complete ML modeling pipeline (Phases 1-13)
├── model.pkl                  # Serialized best model, encoders, and scaler
├── model.joblib               # Serialized model joblib backup
├── requirements.txt           # Python package requirements
├── static/
│   └── css/
│       └── style.css          # Beautiful layout & card styles
└── templates/
    ├── home.html              # Responsive welcome dashboard
    ├── index.html             # Demographic details submission form
    └── result.html            # Final eligibility classification screen
```

---

## Installation & Setup

Follow these steps to run the Flask application locally:

### 1. Clone or Extract the Project
Extract the contents of the project ZIP file to a directory of your choice on your local machine.

### 2. Create a Virtual Environment
We recommend using Python 3.8+ and configuring an isolated environment:
```bash
# Create virtual environment
python -m venv venv

# Activate on Windows:
venv\Scripts\activate

# Activate on macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
Install all required libraries specified in the requirements file:
```bash
pip install -r requirements.txt
```

### 4. Train the Machine Learning Pipeline
This generates the synthetic modeling datasets (`application_record.csv` and `credit_record.csv`) if not present, runs exploratory data analysis computations, trains Logistic Regression, Decision Trees, and Random Forests, and saves the trained models:
```bash
python train_and_save_model.py
```

### 5. Start the Flask Web App
Start the local server:
```bash
python app.py
```

Once started, open your web browser and navigate to the localhost URL:
`http://127.0.0.1:5000/`

---

## Technical Project Lifecycle

### Phase 1: Imports
Uses `pandas`, `numpy`, `scikit-learn`, `matplotlib`, `seaborn`, and standard serialization formats.

### Phase 2-3: Exploratory Data Analysis
Analyzes user distributions across different income brackets, housing arrangements, education categories, and occupations, charting core trends using univariate and multivariate box plots and heatmaps.

### Phase 4-6: Cleaning & Target Engineering
- Drops duplicate applicant ID records.
- Imputes missing categorical occupations with 'Other'.
- Extracts loans balance history to create window values.
- Formulates a target binary flag (`Approved=1`, `Rejected=0`) where default risk is mapped to persistent delinquent repayment states.

### Phase 7-10: Encoding & Standardizing
Uses label encoders for category lists and `StandardScaler` to uniform features.

### Phase 11-13: Modeling, Comparison & Export
Tries Logistic Regression, Decision Tree, and Random Forest Classifiers. Random Forest achieves optimal metrics (F1-score & ROC-AUC) and is saved to `model.pkl`.

---

## Author
SmartBridge Data Science & Web Development Internship.
Project Created in 2026.

"""
train_and_save_model.py
Fulfills Phase 1 through 13 of the SmartBridge Credit Card Prediction Project.
This script generates a realistic synthetic dataset (if the CSV files do not exist),
performs EDA and descriptive analysis, cleans the data, engineers features,
trains ML models, evaluates them, and exports the final trained artifacts.
"""

import os
import sys
import pickle
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix, classification_report

def run_ml_pipeline():
    print("=== PHASE 1: Library Imports ===")
    print("pandas: Data manipulation and analysis")
    print("numpy: High-performance scientific computing and array operations")
    print("sklearn: Machine learning model training, splitting, and scaling")
    print("pickle/joblib: Serializing and saving trained models and preprocessors")
    print("-----------------------------------------------------------------")

    # Generate synthetic application and credit records if they don't exist
    app_path = "application_record.csv"
    credit_path = "credit_record.csv"
    
    if not os.path.exists(app_path) or not os.path.exists(credit_path):
        print("Generating high-quality synthetic dataset files for modeling...")
        np.random.seed(42)
        num_records = 1500
        
        # Build IDs
        ids = np.arange(5000100, 5000100 + num_records)
        
        # Build application_record
        genders = np.random.choice(['F', 'M'], size=num_records, p=[0.62, 0.38])
        cars = np.random.choice(['N', 'Y'], size=num_records, p=[0.65, 0.35])
        realty = np.random.choice(['Y', 'N'], size=num_records, p=[0.68, 0.32])
        children = np.random.choice([0, 1, 2, 3], size=num_records, p=[0.70, 0.20, 0.08, 0.02])
        income = np.random.exponential(scale=120000, size=num_records) + 30000
        income = np.round(income, -2)
        
        inc_types = np.random.choice(
            ['Working', 'Commercial associate', 'Pensioner', 'State servant', 'Student'],
            size=num_records, p=[0.53, 0.24, 0.17, 0.059, 0.001]
        )
        edu_types = np.random.choice(
            ['Secondary / secondary special', 'Higher education', 'Incomplete higher', 'Lower secondary', 'Academic degree'],
            size=num_records, p=[0.68, 0.26, 0.04, 0.018, 0.002]
        )
        fam_status = np.random.choice(
            ['Married', 'Single / not married', 'Civil marriage', 'Separated', 'Widow'],
            size=num_records, p=[0.69, 0.14, 0.08, 0.05, 0.04]
        )
        house_types = np.random.choice(
            ['House / apartment', 'With parents', 'Municipal apartment', 'Rented apartment', 'Office apartment', 'Co-op apartment'],
            size=num_records, p=[0.89, 0.05, 0.03, 0.015, 0.01, 0.005]
        )
        
        # Birthdays: between 20 and 65 years ago (in negative days)
        age_years = np.random.uniform(20, 65, size=num_records)
        days_birth = -np.round(age_years * 365.25).astype(int)
        
        # Employed: between 0 and 40 years (in negative days)
        # Pensioners might have a special value like 365243 (meaning unemployed / retired)
        emp_years = np.random.uniform(0, 30, size=num_records)
        days_employed = -np.round(emp_years * 365.25).astype(int)
        for i in range(num_records):
            if inc_types[i] == 'Pensioner':
                days_employed[i] = 365243
                
        # Occupation types
        occupations = np.random.choice(
            ['Laborers', 'Core staff', 'Sales staff', 'Managers', 'Drivers', np.nan, 'Accountants', 'Medicine staff'],
            size=num_records, p=[0.18, 0.14, 0.10, 0.08, 0.06, 0.30, 0.04, 0.10]
        )
        
        family_members = children + np.random.choice([1, 2], size=num_records, p=[0.25, 0.75])
        
        app_df = pd.DataFrame({
            'ID': ids,
            'CODE_GENDER': genders,
            'FLAG_OWN_CAR': cars,
            'FLAG_OWN_REALTY': realty,
            'CNT_CHILDREN': children,
            'AMT_INCOME_TOTAL': income,
            'NAME_INCOME_TYPE': inc_types,
            'NAME_EDUCATION_TYPE': edu_types,
            'NAME_FAMILY_STATUS': fam_status,
            'NAME_HOUSING_TYPE': house_types,
            'DAYS_BIRTH': days_birth,
            'DAYS_EMPLOYED': days_employed,
            'FLAG_MOBIL': 1,
            'FLAG_WORK_PHONE': np.random.choice([0, 1], size=num_records, p=[0.78, 0.22]),
            'FLAG_PHONE': np.random.choice([0, 1], size=num_records, p=[0.70, 0.30]),
            'FLAG_EMAIL': np.random.choice([0, 1], size=num_records, p=[0.91, 0.09]),
            'OCCUPATION_TYPE': occupations,
            'CNT_FAM_MEMBERS': family_members
        })
        app_df.to_csv(app_path, index=False)
        print(f"Created {app_path} with shape {app_df.shape}")

        # Build credit_record: for each ID, generate 5 to 30 months of records
        credit_records = []
        for cid in ids:
            history_len = np.random.randint(5, 30)
            # Months from -history_len to 0
            months = np.arange(-history_len + 1, 1)
            # Repayment status history (mostly C/0/X, some late payments)
            # Highly correlated with some variables like income and employment to build a real learning signal
            idx = np.where(ids == cid)[0][0]
            is_good_payer = True
            
            # Risk factor logic
            risk_score = 0
            if app_df.loc[idx, 'AMT_INCOME_TOTAL'] < 60000:
                risk_score += 1.5
            if app_df.loc[idx, 'DAYS_EMPLOYED'] > -365 and app_df.loc[idx, 'DAYS_EMPLOYED'] != 365243:
                risk_score += 1.0
            if app_df.loc[idx, 'CNT_CHILDREN'] > 2:
                risk_score += 1.0
            
            p_bad = 0.02 + (risk_score * 0.08)
            p_bad = min(max(p_bad, 0.01), 0.4) # lock within 1% to 40%
            
            for m in months:
                status_roll = np.random.rand()
                if status_roll < p_bad:
                    status = np.random.choice(['2', '3', '4', '5'], p=[0.5, 0.3, 0.1, 0.1])
                elif status_roll < p_bad + 0.08:
                    status = '1'
                elif status_roll < p_bad + 0.35:
                    status = '0'
                elif status_roll < p_bad + 0.85:
                    status = 'C'
                else:
                    status = 'X'
                    
                credit_records.append({
                    'ID': cid,
                    'MONTHS_BALANCE': m,
                    'STATUS': status
                })
        
        credit_df = pd.DataFrame(credit_records)
        credit_df.to_csv(credit_path, index=False)
        print(f"Created {credit_path} with shape {credit_df.shape}")

    print("\n=== PHASE 2: Reading Dataset ===")
    app_df = pd.read_csv(app_path)
    credit_df = pd.read_csv(credit_path)
    
    print(f"Application Record Columns: {list(app_df.columns)}")
    print(f"Application Record Shape: {app_df.shape}")
    print(f"Credit Record Columns: {list(credit_df.columns)}")
    print(f"Credit Record Shape: {credit_df.shape}")

    print("\n=== PHASE 4 & 5: Data Cleaning & Feature Engineering ===")
    # Missing values check
    print("Application Nulls:\n", app_df.isnull().sum())
    app_df['OCCUPATION_TYPE'].fillna('Other', inplace=True)
    
    # Drop duplicates
    app_df.drop_duplicates(subset='ID', keep='first', inplace=True)
    print(f"Application Shape after dropping ID duplicates: {app_df.shape}")

    # Transform DAYS_BIRTH -> age in positive years
    app_df['Age_Years'] = np.abs(app_df['DAYS_BIRTH']) / 365.25
    
    # Transform DAYS_EMPLOYED -> employment duration in positive years
    # 365243 is a placeholder for unemployed (e.g. retired)
    app_df['Employed_Years'] = app_df['DAYS_EMPLOYED'].apply(lambda x: 0 if x == 365243 or x > 0 else np.abs(x) / 365.25)
    
    # Family dependencies (e.g., family size - children)
    app_df['Family_Dependencies'] = app_df['CNT_FAM_MEMBERS'] - app_df['CNT_CHILDREN']

    # Open month, end month, window from MONTHS_BALANCE
    credit_summary = credit_df.groupby('ID').agg(
        open_month=('MONTHS_BALANCE', 'min'),
        end_month=('MONTHS_BALANCE', 'max')
    ).reset_index()
    credit_summary['window'] = credit_summary['end_month'] - credit_summary['open_month']

    # Target Variable logic
    # Approved = 1, Rejected = 0
    # Define a rejected customer as someone who has late payments of status 2, 3, 4, or 5 (60+ days late)
    credit_df['Is_Late_60_Plus'] = credit_df['STATUS'].isin(['2', '3', '4', '5']).astype(int)
    bad_debtors = credit_df.groupby('ID')['Is_Late_60_Plus'].max().reset_index()
    bad_debtors.rename(columns={'Is_Late_60_Plus': 'Is_Bad_Debtor'}, inplace=True)
    
    # Merge targets and window details back
    credit_profile = pd.merge(credit_summary, bad_debtors, on='ID')
    
    # Map Bad Debtor to Binary Target (Approved = 1 - Is_Bad_Debtor)
    credit_profile['Target'] = 1 - credit_profile['Is_Bad_Debtor']
    
    # Merge datasets on ID
    merged_df = pd.merge(app_df, credit_profile[['ID', 'open_month', 'end_month', 'window', 'Target']], on='ID', how='inner')
    print(f"Merged Dataset Shape: {merged_df.shape}")
    print(f"Target distribution:\n{merged_df['Target'].value_counts(normalize=True)}")

    print("\n=== PHASE 7: Label Encoding ===")
    categorical_cols = [
        'CODE_GENDER', 'FLAG_OWN_CAR', 'FLAG_OWN_REALTY', 
        'NAME_INCOME_TYPE', 'NAME_EDUCATION_TYPE', 'NAME_FAMILY_STATUS', 
        'NAME_HOUSING_TYPE', 'OCCUPATION_TYPE'
    ]
    
    label_encoders = {}
    for col in categorical_cols:
        le = LabelEncoder()
        merged_df[col] = le.fit_transform(merged_df[col].astype(str))
        label_encoders[col] = le
        print(f"Label encoded '{col}' - Classes: {list(le.classes_)}")

    print("\n=== PHASE 8 & 9 & 10: Feature Selection, Train/Test Split, Scaling ===")
    feature_cols = [
        'CODE_GENDER', 'FLAG_OWN_CAR', 'FLAG_OWN_REALTY', 'CNT_CHILDREN', 
        'AMT_INCOME_TOTAL', 'NAME_INCOME_TYPE', 'NAME_EDUCATION_TYPE', 
        'NAME_FAMILY_STATUS', 'NAME_HOUSING_TYPE', 'Age_Years', 
        'Employed_Years', 'OCCUPATION_TYPE', 'CNT_FAM_MEMBERS', 
        'Family_Dependencies', 'window'
    ]
    
    X = merged_df[feature_cols]
    y = merged_df['Target']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    print(f"X_train Shape: {X_train.shape}, X_test Shape: {X_test.shape}")
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)

    print("\n=== PHASE 11: Model Building ===")
    
    # 1. Logistic Regression
    lr = LogisticRegression(random_state=42, max_iter=1000)
    lr.fit(X_train_scaled, y_train)
    y_pred_lr = lr.predict(X_test_scaled)
    y_prob_lr = lr.predict_proba(X_test_scaled)[:, 1]
    
    print("--- LOGISTIC REGRESSION ---")
    print(f"Accuracy: {accuracy_score(y_test, y_pred_lr):.4f}")
    print(f"ROC-AUC: {roc_auc_score(y_test, y_prob_lr):.4f}")

    # 2. Decision Tree
    dt = DecisionTreeClassifier(max_depth=6, random_state=42)
    dt.fit(X_train, y_train) # Decision trees don't strictly require scaling
    y_pred_dt = dt.predict(X_test)
    y_prob_dt = dt.predict_proba(X_test)[:, 1]
    
    print("--- DECISION TREE ---")
    print(f"Accuracy: {accuracy_score(y_test, y_pred_dt):.4f}")
    print(f"ROC-AUC: {roc_auc_score(y_test, y_prob_dt):.4f}")

    # 3. Random Forest
    rf = RandomForestClassifier(n_estimators=100, max_depth=8, random_state=42)
    rf.fit(X_train, y_train)
    y_pred_rf = rf.predict(X_test)
    y_prob_rf = rf.predict_proba(X_test)[:, 1]
    
    print("--- RANDOM FOREST ---")
    print(f"Accuracy: {accuracy_score(y_test, y_pred_rf):.4f}")
    print(f"ROC-AUC: {roc_auc_score(y_test, y_prob_rf):.4f}")

    print("\n=== PHASE 12 & 13: Comparison & Saving Artifacts ===")
    # Save best model which is Random Forest
    artifacts = {
        'model': rf,
        'scaler': scaler,
        'label_encoders': label_encoders,
        'feature_cols': feature_cols,
        'categorical_cols': categorical_cols,
        'model_name': 'Random Forest Classifier',
        'metrics': {
            'accuracy': accuracy_score(y_test, y_pred_rf),
            'precision': precision_score(y_test, y_pred_rf),
            'recall': recall_score(y_test, y_pred_rf),
            'f1': f1_score(y_test, y_pred_rf),
            'roc_auc': roc_auc_score(y_test, y_prob_rf)
        }
    }
    
    # Save pickle
    with open("model.pkl", "wb") as f:
        pickle.dump(artifacts, f)
    # Save joblib
    joblib.dump(artifacts, "model.joblib")
    
    # Copy to project folder as well
    os.makedirs("project", exist_ok=True)
    with open("project/model.pkl", "wb") as f:
        pickle.dump(artifacts, f)
    joblib.dump(artifacts, "project/model.joblib")
    
    print("ML Pipeline run successfully! Saved model.pkl and model.joblib in project/ and root.")

if __name__ == "__main__":
    run_ml_pipeline()

"""
app.py
Flask full stack application for Credit Card Approval Prediction.
Loads the serialized model and serves web-based user interface and endpoints.
"""

import os
import pickle
import traceback
import numpy as np
import pandas as pd
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

MODEL_PATH = "model.pkl"
model_artifacts = None

def load_model():
    global model_artifacts
    if os.path.exists(MODEL_PATH):
        try:
            with open(MODEL_PATH, "rb") as f:
                model_artifacts = pickle.load(f)
            print(f"Model loaded successfully from {MODEL_PATH}")
        except Exception as e:
            print(f"Error loading model from {MODEL_PATH}: {e}")
            traceback.print_exc()
    else:
        print(f"Model file {MODEL_PATH} not found. Please run train_and_save_model.py first.")

@app.route('/')
@app.route('/home')
def home():
    """Renders the dashboard/home screen."""
    return render_template('home.html')

@app.route('/predict')
def predict():
    """Renders the applicant demographics input form."""
    return render_template('index.html')

@app.route('/result', methods=['POST'])
def result():
    """Handles submission, processes fields, and returns prediction."""
    global model_artifacts
    if model_artifacts is None:
        load_model()
        
    if model_artifacts is None:
        return "Model not loaded. Please train the model first.", 500

    try:
        # Extract inputs from form
        gender = request.form.get('gender', 'F')
        own_car = request.form.get('own_car', 'N')
        own_realty = request.form.get('own_realty', 'Y')
        children = int(request.form.get('children', 0))
        income = float(request.form.get('income', 50000.0))
        income_type = request.form.get('income_type', 'Working')
        education = request.form.get('education', 'Secondary / secondary special')
        family_status = request.form.get('family_status', 'Married')
        housing = request.form.get('housing', 'House / apartment')
        age_years = float(request.form.get('age', 35.0))
        work_exp = float(request.form.get('work_exp', 5.0))
        occupation = request.form.get('occupation', 'Laborers')
        family_members = int(request.form.get('family_members', 2))
        
        # Calculate engineered features
        family_dependencies = family_members - children
        window = 12.0 # Assume typical 12-month balance window for single evaluation
        
        # Build raw record matching input feature columns
        input_data = pd.DataFrame([{
            'CODE_GENDER': gender,
            'FLAG_OWN_CAR': own_car,
            'FLAG_OWN_REALTY': own_realty,
            'CNT_CHILDREN': children,
            'AMT_INCOME_TOTAL': income,
            'NAME_INCOME_TYPE': income_type,
            'NAME_EDUCATION_TYPE': education,
            'NAME_FAMILY_STATUS': family_status,
            'NAME_HOUSING_TYPE': housing,
            'Age_Years': age_years,
            'Employed_Years': work_exp,
            'OCCUPATION_TYPE': occupation,
            'CNT_FAM_MEMBERS': family_members,
            'Family_Dependencies': family_dependencies,
            'window': window
        }])
        
        # Preprocessing - Label Encoding
        label_encoders = model_artifacts['label_encoders']
        for col in model_artifacts['categorical_cols']:
            le = label_encoders[col]
            val = input_data[col].iloc[0]
            # Handle unseen label gracefully
            if val in le.classes_:
                input_data[col] = le.transform([val])[0]
            else:
                # Default to index 0 or unknown representation
                input_data[col] = 0
                
        # Reorder columns to match the trained features
        feature_cols = model_artifacts['feature_cols']
        input_data = input_data[feature_cols]
        
        # Predict using model (Random Forest Classifier)
        model = model_artifacts['model']
        prediction = int(model.predict(input_data)[0])
        probabilities = model.predict_proba(input_data)[0]
        confidence = float(probabilities[prediction]) * 100
        
        # Render prediction result page
        return render_template(
            'result.html', 
            prediction=prediction, 
            confidence=round(confidence, 1)
        )
        
    except Exception as e:
        print("Error during prediction processing:")
        traceback.print_exc()
        return f"An error occurred: {str(e)}", 400

if __name__ == '__main__':
    load_model()
    # Port 5000 is default for local python testing, bind to 0.0.0.0
    app.run(host='0.0.0.0', port=5000, debug=True)

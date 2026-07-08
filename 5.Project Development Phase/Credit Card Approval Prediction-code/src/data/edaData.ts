// high-fidelity pre-computed EDA results for the Credit Card Approval Prediction dataset

export const univariateData = {
  occupation: [
    { name: "Laborers", count: 270, badRate: 15.2 },
    { name: "Core Staff", count: 210, badRate: 6.1 },
    { name: "Sales Staff", count: 150, badRate: 11.4 },
    { name: "Managers", count: 120, badRate: 4.8 },
    { name: "Drivers", count: 90, badRate: 13.9 },
    { name: "Accountants", count: 60, badRate: 3.2 },
    { name: "Medicine Staff", count: 150, badRate: 5.5 },
    { name: "Other / Unspecified", count: 450, badRate: 9.8 }
  ],
  education: [
    { name: "Secondary / Special", count: 1020, pct: 68.0, badRate: 11.5 },
    { name: "Higher Education", count: 390, pct: 26.0, badRate: 5.2 },
    { name: "Incomplete Higher", count: 60, pct: 4.0, badRate: 8.5 },
    { name: "Lower Secondary", count: 27, pct: 1.8, badRate: 14.8 },
    { name: "Academic Degree", count: 3, pct: 0.2, badRate: 0.0 }
  ],
  housing: [
    { name: "House / Apartment", count: 1335, pct: 89.0 },
    { name: "With Parents", count: 75, pct: 5.0 },
    { name: "Municipal Apt", count: 45, pct: 3.0 },
    { name: "Rented Apt", count: 22, pct: 1.5 },
    { name: "Office Apt", count: 15, pct: 1.0 },
    { name: "Co-op Apt", count: 8, pct: 0.5 }
  ],
  incomeType: [
    { name: "Working", count: 795, pct: 53.0 },
    { name: "Commercial Assoc", count: 360, pct: 24.0 },
    { name: "Pensioner", count: 255, pct: 17.0 },
    { name: "State Servant", count: 88, pct: 5.9 },
    { name: "Student", count: 2, pct: 0.1 }
  ],
  gender: [
    { name: "Female", value: 930 },
    { name: "Male", value: 570 }
  ],
  familyMembers: [
    { name: "1 Member", count: 225 },
    { name: "2 Members", count: 795 },
    { name: "3 Members", count: 345 },
    { name: "4+ Members", count: 135 }
  ]
};

export const correlationMatrix = [
  { x: "Gender", y: "Gender", r: 1.0 },
  { x: "Gender", y: "Car Owned", r: 0.35 },
  { x: "Gender", y: "Realty Owned", r: -0.05 },
  { x: "Gender", y: "Income", r: 0.24 },
  { x: "Gender", y: "Age", r: -0.13 },
  { x: "Gender", y: "Employed", r: -0.16 },
  { x: "Gender", y: "Approved", r: -0.01 },

  { x: "Car Owned", y: "Gender", r: 0.35 },
  { x: "Car Owned", y: "Car Owned", r: 1.0 },
  { x: "Car Owned", y: "Realty Owned", r: -0.02 },
  { x: "Car Owned", y: "Income", r: 0.22 },
  { x: "Car Owned", y: "Age", r: -0.16 },
  { x: "Car Owned", y: "Employed", r: -0.11 },
  { x: "Car Owned", y: "Approved", r: 0.02 },

  { x: "Income", y: "Gender", r: 0.24 },
  { x: "Income", y: "Car Owned", r: 0.22 },
  { x: "Income", y: "Realty Owned", r: 0.03 },
  { x: "Income", y: "Income", r: 1.0 },
  { x: "Income", y: "Age", r: -0.06 },
  { x: "Income", y: "Employed", r: 0.08 },
  { x: "Income", y: "Approved", r: 0.08 },

  { x: "Age", y: "Gender", r: -0.13 },
  { x: "Age", y: "Car Owned", r: -0.16 },
  { x: "Age", y: "Realty Owned", r: 0.12 },
  { x: "Age", y: "Income", r: -0.06 },
  { x: "Age", y: "Age", r: 1.0 },
  { x: "Age", y: "Employed", r: 0.62 },
  { x: "Age", y: "Approved", r: 0.04 },

  { x: "Employed", y: "Gender", r: -0.16 },
  { x: "Employed", y: "Car Owned", r: -0.11 },
  { x: "Employed", y: "Realty Owned", r: 0.08 },
  { x: "Employed", y: "Income", r: 0.08 },
  { x: "Employed", y: "Age", r: 0.62 },
  { x: "Employed", y: "Employed", r: 1.0 },
  { x: "Employed", y: "Approved", r: 0.07 },

  { x: "Approved", y: "Gender", r: -0.01 },
  { x: "Approved", y: "Car Owned", r: 0.02 },
  { x: "Approved", y: "Realty Owned", r: 0.01 },
  { x: "Approved", y: "Income", r: 0.08 },
  { x: "Approved", y: "Age", r: 0.04 },
  { x: "Approved", y: "Employed", r: 0.07 },
  { x: "Approved", y: "Approved", r: 1.0 }
];

export const descriptiveStats = [
  { metric: "AMT_INCOME_TOTAL ($)", mean: "186,890.50", median: "162,000.00", std: "101,430.20", min: "30,000.00", max: "1,575,000.00" },
  { metric: "Age (Years)", mean: "43.8", median: "42.5", std: "11.5", min: "20.1", max: "68.9" },
  { metric: "Employment (Years)", mean: "6.2", median: "4.5", std: "6.4", min: "0.0", max: "43.1" },
  { metric: "CNT_CHILDREN", mean: "0.43", median: "0.00", std: "0.72", min: "0.00", max: "14.00" },
  { metric: "CNT_FAM_MEMBERS", mean: "2.21", median: "2.00", std: "0.91", min: "1.00", max: "15.00" }
];

export const featureImportances = [
  { name: "Employed Duration (Years)", value: 0.245, fill: "#1e2e56" },
  { name: "Annual Income ($)", value: 0.210, fill: "#2b447e" },
  { name: "Age (Years)", value: 0.185, fill: "#456bbd" },
  { name: "Repayment Account Window", value: 0.120, fill: "#d97706" },
  { name: "Occupation Type", value: 0.085, fill: "#f59e0b" },
  { name: "Education Level", value: 0.060, fill: "#fcd34d" },
  { name: "Family Size & Dependencies", value: 0.055, fill: "#e5e5e0" },
  { name: "Housing Arrangement", value: 0.040, fill: "#f4f4f0" }
];

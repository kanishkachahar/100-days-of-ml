// CampusX ML Companion — Unified Data File (V2 Architecture)
// Contains: LECTURES, ML_DB, SS_MAPPING, ML_WIZARD_NODES, ML_DIAGNOSTIC_DB, ML_GENERAL_DIAGNOSTICS

const LECTURES = [
  {
    "num": 1,
    "title": "What is Machine Learning? | 100 Days of Machine Learning",
    "videoRef": "001 - What is Machine Learning? | 100 Days of Machine Learning \uff5c Day 001 \uff5c 100 Days of Machine Learning [ ZftI2fEz0Fw ].mp4",
    "videoId": "ZftI2fEz0Fw"
  },
  {
    "num": 2,
    "title": "AI Vs ML Vs DL for Beginners in Hindi",
    "videoRef": "002 - AI Vs ML Vs DL for Beginners in Hindi \uff5c Day 002 \uff5c 100 Days of Machine Learning [ 1v3_AQ26jZ0 ].mp4",
    "videoId": "1v3_AQ26jZ0"
  },
  {
    "num": 3,
    "title": "Types of Machine Learning for Beginners | Types of Machine learning in Hindi | Types of ML in Depth",
    "videoRef": "003 - Types of Machine Learning for Beginners | Types of Machine learning in Hindi | Types of ML in Depth \uff5c Day 003 \uff5c 100 Days of Machine Learning [ 81ymPYEtFOw ].mp4",
    "videoId": "81ymPYEtFOw"
  },
  {
    "num": 4,
    "title": "Batch Machine Learning | Offline Vs Online Learning | Machine Learning Types",
    "videoRef": "004 - Batch Machine Learning | Offline Vs Online Learning | Machine Learning Types \uff5c Day 004 \uff5c 100 Days of Machine Learning [ nPrhFxEuTYU ].mp4",
    "videoId": "nPrhFxEuTYU"
  },
  {
    "num": 5,
    "title": "Online Machine Learning | Online Learning | Online Vs Offline Machine Learning",
    "videoRef": "005 - Online Machine Learning | Online Learning | Online Vs Offline Machine Learning \uff5c Day 005 \uff5c 100 Days of Machine Learning [ 3oOipgCbLIk ].mp4",
    "videoId": "3oOipgCbLIk"
  },
  {
    "num": 6,
    "title": "Instance-Based Vs Model-Based Learning | Types of Machine Learning",
    "videoRef": "006 - Instance-Based Vs Model-Based Learning | Types of Machine Learning \uff5c Day 006 \uff5c 100 Days of Machine Learning [ ntAOq1ioTKo ].mp4",
    "videoId": "ntAOq1ioTKo"
  },
  {
    "num": 7,
    "title": "Challenges in Machine Learning | Problems in Machine Learning",
    "videoRef": "007 - Challenges in Machine Learning | Problems in Machine Learning \uff5c Day 007 \uff5c 100 Days of Machine Learning [ WGUNAJki2S4 ].mp4",
    "videoId": "WGUNAJki2S4"
  },
  {
    "num": 8,
    "title": "Application of Machine Learning | Real Life Machine Learning Applications",
    "videoRef": "008 - Application of Machine Learning | Real Life Machine Learning Applications \uff5c Day 008 \uff5c 100 Days of Machine Learning [ UZio8TcTMrI ].mp4",
    "videoId": "UZio8TcTMrI"
  },
  {
    "num": 9,
    "title": "Machine Learning Development Life Cycle | MLDLC in Data Science",
    "videoRef": "009 - Machine Learning Development Life Cycle | MLDLC in Data Science \uff5c Day 009 \uff5c 100 Days of Machine Learning [ iDbhQGz_rEo ].mp4",
    "videoId": "iDbhQGz_rEo"
  },
  {
    "num": 10,
    "title": "Data Engineer Vs Data Analyst Vs Data Scientist Vs ML Engineer | Data Science Job Roles",
    "videoRef": "010 - Data Engineer Vs Data Analyst Vs Data Scientist Vs ML Engineer | Data Science Job Roles \uff5c Day 010 \uff5c 100 Days of Machine Learning [ 93rKZs0MkgU ].mp4",
    "videoId": "93rKZs0MkgU"
  },
  {
    "num": 11,
    "title": "What are Tensors | Tensor In-depth Explanation | Tensor in Machine Learning",
    "videoRef": "011 - What are Tensors | Tensor In-depth Explanation | Tensor in Machine Learning \uff5c Day 011 \uff5c 100 Days of Machine Learning [ vVhD2EyS41Y ].mp4",
    "videoId": "vVhD2EyS41Y"
  },
  {
    "num": 12,
    "title": "Installing Anaconda For Data Science | Jupyter Notebook for Machine Learning | Google Colab for ML",
    "videoRef": "012 - Installing Anaconda For Data Science | Jupyter Notebook for Machine Learning | Google Colab for ML \uff5c Day 012 \uff5c 100 Days of Machine Learning [ 82P5N2m41jE ].mp4",
    "videoId": "82P5N2m41jE"
  },
  {
    "num": 13,
    "title": "End to End Toy Project | Day 13 | 100 Days of Machine Learning",
    "videoRef": "013 - End to End Toy Project | Day 13 | 100 Days of Machine Learning \uff5c Day 013 \uff5c 100 Days of Machine Learning [ dr7z7a_8lQw ].mp4",
    "videoId": "dr7z7a_8lQw"
  },
  {
    "num": 14,
    "title": "How to Frame a Machine Learning Problem | How to plan a Data Science Project Effectively",
    "videoRef": "014 - How to Frame a Machine Learning Problem | How to plan a Data Science Project Effectively \uff5c Day 014 \uff5c 100 Days of Machine Learning [ A9SezQlvakw ].mp4",
    "videoId": "A9SezQlvakw"
  },
  {
    "num": 15,
    "title": "Working with CSV files | Day 15 | 100 Days of Machine Learning",
    "videoRef": "015 - Working with CSV files | Day 15 | 100 Days of Machine Learning \uff5c Day 015 \uff5c 100 Days of Machine Learning [ a_XrmKlaGTs ].mp4",
    "videoId": "a_XrmKlaGTs"
  },
  {
    "num": 16,
    "title": "Working with JSON/SQL | Day 16 | 100 Days of Machine Learning",
    "videoRef": "016 - Working with JSON/SQL | Day 16 | 100 Days of Machine Learning \uff5c Day 016 \uff5c 100 Days of Machine Learning [ fFwRC-fapIU ].mp4",
    "videoId": "fFwRC-fapIU"
  },
  {
    "num": 17,
    "title": "Fetching Data From an API | Day 17 | 100 Days of Machine Learning",
    "videoRef": "017 - Fetching Data From an API | Day 17 | 100 Days of Machine Learning \uff5c Day 017 \uff5c 100 Days of Machine Learning [ roTZJaxjnJc ].mp4",
    "videoId": "roTZJaxjnJc"
  },
  {
    "num": 18,
    "title": "Fetching data using Web Scraping | Day 18 | 100 Days of Machine Learning",
    "videoRef": "018 - Fetching data using Web Scraping | Day 18 | 100 Days of Machine Learning \uff5c Day 018 \uff5c 100 Days of Machine Learning [ 8NOdgjC1988 ].mp4",
    "videoId": "8NOdgjC1988"
  },
  {
    "num": 19,
    "title": "Understanding Your Data | Day 19 | 100 Days of Machine Learning",
    "videoRef": "019 - Understanding Your Data | Day 19 | 100 Days of Machine Learning \uff5c Day 019 \uff5c 100 Days of Machine Learning [ mJlRTUuVr04 ].mp4",
    "videoId": "mJlRTUuVr04"
  },
  {
    "num": 20,
    "title": "EDA using Univariate Analysis | Day 20 | 100 Days of Machine Learning",
    "videoRef": "020 - EDA using Univariate Analysis | Day 20 | 100 Days of Machine Learning \uff5c Day 020 \uff5c 100 Days of Machine Learning [ 4HyTlbHUKSw ].mp4",
    "videoId": "4HyTlbHUKSw"
  },
  {
    "num": 21,
    "title": "EDA using Bivariate and Multivariate Analysis | Day 21 | 100 Days of Machine Learning",
    "videoRef": "021 - EDA using Bivariate and Multivariate Analysis | Day 21 | 100 Days of Machine Learning \uff5c Day 021 \uff5c 100 Days of Machine Learning [ 6D3VtEfCw7w ].mp4",
    "videoId": "6D3VtEfCw7w"
  },
  {
    "num": 22,
    "title": "Pandas Profiling | Day 22 | 100 Days of Machine Learning",
    "videoRef": "022 - Pandas Profiling | Day 22 | 100 Days of Machine Learning \uff5c Day 022 \uff5c 100 Days of Machine Learning [ E69Lg2ZgOxg ].mp4",
    "videoId": "E69Lg2ZgOxg"
  },
  {
    "num": 23,
    "title": "What is Feature Engineering | Day 23 | 100 Days of Machine Learning",
    "videoRef": "023 - What is Feature Engineering | Day 23 | 100 Days of Machine Learning \uff5c Day 023 \uff5c 100 Days of Machine Learning [ sluoVhT0ehg ].mp4",
    "videoId": "sluoVhT0ehg"
  },
  {
    "num": 24,
    "title": "Feature Scaling - Standardization | Day 24 | 100 Days of Machine Learning",
    "videoRef": "024 - Feature Scaling - Standardization | Day 24 | 100 Days of Machine Learning \uff5c Day 024 \uff5c 100 Days of Machine Learning [ 1Yw9sC0PNwY ].mp4",
    "videoId": "1Yw9sC0PNwY"
  },
  {
    "num": 25,
    "title": "Feature Scaling - Normalization | MinMaxScaling | MaxAbsScaling | RobustScaling",
    "videoRef": "025 - Feature Scaling - Normalization | MinMaxScaling | MaxAbsScaling | RobustScaling \uff5c Day 025 \uff5c 100 Days of Machine Learning [ eBrGyuA2MIg ].mp4",
    "videoId": "eBrGyuA2MIg"
  },
  {
    "num": 26,
    "title": "Encoding Categorical Data | Ordinal Encoding | Label Encoding",
    "videoRef": "026 - Encoding Categorical Data | Ordinal Encoding | Label Encoding \uff5c Day 026 \uff5c 100 Days of Machine Learning [ w2GglmYHfmM ].mp4",
    "videoId": "w2GglmYHfmM"
  },
  {
    "num": 27,
    "title": "One Hot Encoding | Handling Categorical Data | Day 27 | 100 Days of Machine Learning",
    "videoRef": "027 - One Hot Encoding | Handling Categorical Data | Day 27 | 100 Days of Machine Learning \uff5c Day 027 \uff5c 100 Days of Machine Learning [ U5oCv3JKWKA ].mp4",
    "videoId": "U5oCv3JKWKA"
  },
  {
    "num": 28,
    "title": "Column Transformer in Machine Learning | How to use ColumnTransformer in Sklearn",
    "videoRef": "028 - Column Transformer in Machine Learning | How to use ColumnTransformer in Sklearn \uff5c Day 028 \uff5c 100 Days of Machine Learning [ 5TVj6iEBR4I ].mp4",
    "videoId": "5TVj6iEBR4I"
  },
  {
    "num": 29,
    "title": "Machine Learning Pipelines A-Z | Day 29 | 100 Days of Machine Learning",
    "videoRef": "029 - Machine Learning Pipelines A-Z | Day 29 | 100 Days of Machine Learning \uff5c Day 029 \uff5c 100 Days of Machine Learning [ xOccYkgRV4Q ].mp4",
    "videoId": "xOccYkgRV4Q"
  },
  {
    "num": 30,
    "title": "Function Transformer | Log Transform | Reciprocal Transform | Square Root Transform",
    "videoRef": "030 - Function Transformer | Log Transform | Reciprocal Transform | Square Root Transform \uff5c Day 030 \uff5c 100 Days of Machine Learning [ cTjj3LE8E90 ].mp4",
    "videoId": "cTjj3LE8E90"
  },
  {
    "num": 31,
    "title": "Power Transformer | Box - Cox Transform | Yeo - Johnson Transform",
    "videoRef": "031 - Power Transformer | Box - Cox Transform | Yeo - Johnson Transform \uff5c Day 031 \uff5c 100 Days of Machine Learning [ lV_Z4HbNAx0 ].mp4",
    "videoId": "lV_Z4HbNAx0"
  },
  {
    "num": 32,
    "title": "Binning and Binarization | Discretization | Quantile Binning | KMeans Binning",
    "videoRef": "032 - Binning and Binarization | Discretization | Quantile Binning | KMeans Binning \uff5c Day 032 \uff5c 100 Days of Machine Learning [ kKWsJGKcMvo ].mp4",
    "videoId": "kKWsJGKcMvo"
  },
  {
    "num": 33,
    "title": "Handling Mixed Variables | Feature Engineering",
    "videoRef": "033 - Handling Mixed Variables | Feature Engineering \uff5c Day 033 \uff5c 100 Days of Machine Learning [ 9xiX-I5_LQY ].mp4",
    "videoId": "9xiX-I5_LQY"
  },
  {
    "num": 34,
    "title": "Handling Date and Time Variables | Day 34 | 100 Days of Machine Learning",
    "videoRef": "034 - Handling Date and Time Variables | Day 34 | 100 Days of Machine Learning \uff5c Day 034 \uff5c 100 Days of Machine Learning [ J73mvgG9fFs ].mp4",
    "videoId": "J73mvgG9fFs"
  },
  {
    "num": 35,
    "title": "Handling Missing Data | Part 1 | Complete Case Analysis",
    "videoRef": "035 - Handling Missing Data | Part 1 | Complete Case Analysis \uff5c Day 035 \uff5c 100 Days of Machine Learning [ aUnNWZorGmk ].mp4",
    "videoId": "aUnNWZorGmk"
  },
  {
    "num": 36,
    "title": "Handling missing data | Numerical Data | Simple Imputer",
    "videoRef": "036 - Handling missing data | Numerical Data | Simple Imputer \uff5c Day 036 \uff5c 100 Days of Machine Learning [ mCL2xLBDw8M ].mp4",
    "videoId": "mCL2xLBDw8M"
  },
  {
    "num": 37,
    "title": "Handling Missing Categorical Data | Simple Imputer | Most Frequent Imputation | Missing Category Imp",
    "videoRef": "037 - Handling Missing Categorical Data | Simple Imputer | Most Frequent Imputation | Missing Category Imp \uff5c Day 037 \uff5c 100 Days of Machine Learning [ l_Wip8bEDFQ ].mp4",
    "videoId": "l_Wip8bEDFQ"
  },
  {
    "num": 38,
    "title": "Missing Indicator | Random Sample Imputation | Handling Missing Data Part 4",
    "videoRef": "038 - Missing Indicator | Random Sample Imputation | Handling Missing Data Part 4 \uff5c Day 038 \uff5c 100 Days of Machine Learning [ Ratcir3p03w ].mp4",
    "videoId": "Ratcir3p03w"
  },
  {
    "num": 39,
    "title": "KNN Imputer | Multivariate Imputation | Handling Missing Data Part 5",
    "videoRef": "039 - KNN Imputer | Multivariate Imputation | Handling Missing Data Part 5 \uff5c Day 039 \uff5c 100 Days of Machine Learning [ -fK-xEev2I8 ].mp4",
    "videoId": "-fK-xEev2I8"
  },
  {
    "num": 40,
    "title": "Multivariate Imputation by Chained Equations for Missing Value | MICE Algorithm | Iterative Imputer",
    "videoRef": "040 - Multivariate Imputation by Chained Equations for Missing Value | MICE Algorithm | Iterative Imputer \uff5c Day 040 \uff5c 100 Days of Machine Learning [ a38ehxv3kyk ].mp4",
    "videoId": "a38ehxv3kyk"
  },
  {
    "num": 41,
    "title": "What are Outliers | Outliers in Machine Learning",
    "videoRef": "041 - What are Outliers | Outliers in Machine Learning \uff5c Day 041 \uff5c 100 Days of Machine Learning [ Lln1PKgGr_M ].mp4",
    "videoId": "Lln1PKgGr_M"
  },
  {
    "num": 42,
    "title": "Outlier Detection and Removal using Z-score Method | Handling Outliers Part 2",
    "videoRef": "042 - Outlier Detection and Removal using Z-score Method | Handling Outliers Part 2 \uff5c Day 042 \uff5c 100 Days of Machine Learning [ OnPE-Z8jtqM ].mp4",
    "videoId": "OnPE-Z8jtqM"
  },
  {
    "num": 43,
    "title": "Outlier Detection and Removal using the IQR Method | Handing Outliers Part 3",
    "videoRef": "043 - Outlier Detection and Removal using the IQR Method | Handing Outliers Part 3 \uff5c Day 043 \uff5c 100 Days of Machine Learning [ Ccv1-W5ilak ].mp4",
    "videoId": "Ccv1-W5ilak"
  },
  {
    "num": 44,
    "title": "Outlier Detection using the Percentile Method | Winsorization Technique",
    "videoRef": "044 - Outlier Detection using the Percentile Method | Winsorization Technique \uff5c Day 044 \uff5c 100 Days of Machine Learning [ bcXA4CqRXvM ].mp4",
    "videoId": "bcXA4CqRXvM"
  },
  {
    "num": 45,
    "title": "Feature Construction | Feature Splitting",
    "videoRef": "045 - Feature Construction | Feature Splitting \uff5c Day 045 \uff5c 100 Days of Machine Learning [ ma-h30PoFms ].mp4",
    "videoId": "ma-h30PoFms"
  },
  {
    "num": 46,
    "title": "Curse of Dimensionality",
    "videoRef": "046 - Curse of Dimensionality \uff5c Day 046 \uff5c 100 Days of Machine Learning [ ToGuhynu-No ].mp4",
    "videoId": "ToGuhynu-No"
  },
  {
    "num": 47,
    "title": "Principle Component Analysis  (PCA) | Part 1 | Geometric Intuition",
    "videoRef": "047 - Principle Component Analysis  (PCA) | Part 1 | Geometric Intuition \uff5c Day 047 \uff5c 100 Days of Machine Learning [ iRbsBi5W0-c ].mp4",
    "videoId": "iRbsBi5W0-c"
  },
  {
    "num": 48,
    "title": "Principle Component Analysis (PCA) | Part 2 | Problem Formulation and Step by Step Solution",
    "videoRef": "048 - Principle Component Analysis (PCA) | Part 2 | Problem Formulation and Step by Step Solution \uff5c Day 048 \uff5c 100 Days of Machine Learning [ tXXnxjj2wM4 ].mp4",
    "videoId": "tXXnxjj2wM4"
  },
  {
    "num": 49,
    "title": "Principle Component Analysis(PCA) | Part 3 | Code Example and Visualization",
    "videoRef": "049 - Principle Component Analysis(PCA) | Part 3 | Code Example and Visualization \uff5c Day 049 \uff5c 100 Days of Machine Learning [ tofVCUDrg4M ].mp4",
    "videoId": "tofVCUDrg4M"
  },
  {
    "num": 50,
    "title": "Simple Linear Regression | Code + Intuition | Simplest Explanation in Hindi",
    "videoRef": "050 - Simple Linear Regression | Code + Intuition | Simplest Explanation in Hindi \uff5c Day 050 \uff5c 100 Days of Machine Learning [ UZPfbG0jNec ].mp4",
    "videoId": "UZPfbG0jNec"
  },
  {
    "num": 51,
    "title": "Simple Linear Regression | Mathematical Formulation | Coding from Scratch",
    "videoRef": "051 - Simple Linear Regression | Mathematical Formulation | Coding from Scratch \uff5c Day 051 \uff5c 100 Days of Machine Learning [ dXHIDLPKdmA ].mp4",
    "videoId": "dXHIDLPKdmA"
  },
  {
    "num": 52,
    "title": "Regression Metrics | MSE, MAE & RMSE | R2 Score & Adjusted R2 Score",
    "videoRef": "052 - Regression Metrics | MSE, MAE & RMSE | R2 Score & Adjusted R2 Score \uff5c Day 052 \uff5c 100 Days of Machine Learning [ Ti7c-Hz7GSM ].mp4",
    "videoId": "Ti7c-Hz7GSM"
  },
  {
    "num": 53,
    "title": "Multiple Linear Regression | Geometric Intuition & Code",
    "videoRef": "053 - Multiple Linear Regression | Geometric Intuition & Code \uff5c Day 053 \uff5c 100 Days of Machine Learning [ ashGekqstl8 ].mp4",
    "videoId": "ashGekqstl8"
  },
  {
    "num": 54,
    "title": "Multiple Linear Regression | Part 2 | Mathematical Formulation From Scratch",
    "videoRef": "054 - Multiple Linear Regression | Part 2 | Mathematical Formulation From Scratch \uff5c Day 054 \uff5c 100 Days of Machine Learning [ NU37mF5q8VE ].mp4",
    "videoId": "NU37mF5q8VE"
  },
  {
    "num": 55,
    "title": "Multiple Linear Regression | Part 3 | Code From Scratch",
    "videoRef": "055 - Multiple Linear Regression | Part 3 | Code From Scratch \uff5c Day 055 \uff5c 100 Days of Machine Learning [ VmZWXzxmNrE ].mp4",
    "videoId": "VmZWXzxmNrE"
  },
  {
    "num": 56,
    "title": "What are the main Assumptions of Linear Regression? | Top 5 Assumptions of Linear Regression",
    "videoRef": "056 - What are the main Assumptions of Linear Regression? | Top 5 Assumptions of Linear Regression \uff5c Day 056 \uff5c 100 Days of Machine Learning [ EmSNAtcHLm8 ].mp4",
    "videoId": "EmSNAtcHLm8"
  },
  {
    "num": 57,
    "title": "Gradient Descent From Scratch | End to End Gradient Descent | Gradient Descent Animation",
    "videoRef": "057 - Gradient Descent From Scratch | End to End Gradient Descent | Gradient Descent Animation \uff5c Day 057 \uff5c 100 Days of Machine Learning [ ORyfPJypKuU ].mp4",
    "videoId": "ORyfPJypKuU"
  },
  {
    "num": 58,
    "title": "Batch Gradient Descent with Code Demo | Simple Explanation in Hindi",
    "videoRef": "058 - Batch Gradient Descent with Code Demo | Simple Explanation in Hindi \uff5c Day 058 \uff5c 100 Days of Machine Learning [ Jyo53pAyVAM ].mp4",
    "videoId": "Jyo53pAyVAM"
  },
  {
    "num": 59,
    "title": "Stochastic Gradient Descent",
    "videoRef": "059 - Stochastic Gradient Descent \uff5c Day 059 \uff5c 100 Days of Machine Learning [ V7KBAa_gh4c ].mp4",
    "videoId": "V7KBAa_gh4c"
  },
  {
    "num": 60,
    "title": "Mini-Batch Gradient Descent",
    "videoRef": "060 - Mini-Batch Gradient Descent \uff5c Day 060 \uff5c 100 Days of Machine Learning [ _scscQ4HVTY ].mp4",
    "videoId": "_scscQ4HVTY"
  },
  {
    "num": 61,
    "title": "Polynomial Regression | Machine Learning",
    "videoRef": "061 - Polynomial Regression | Machine Learning \uff5c Day 061 \uff5c 100 Days of Machine Learning [ BNWLf3cKdbQ ].mp4",
    "videoId": "BNWLf3cKdbQ"
  },
  {
    "num": 62,
    "title": "Bias Variance Trade-off | Overfitting and Underfitting in Machine Learning",
    "videoRef": "062 - Bias Variance Trade-off | Overfitting and Underfitting in Machine Learning \uff5c Day 062 \uff5c 100 Days of Machine Learning [ 74DU02Fyrhk ].mp4",
    "videoId": "74DU02Fyrhk"
  },
  {
    "num": 63,
    "title": "Ridge Regression Part 1 | Geometric Intuition and Code | Regularized Linear Models",
    "videoRef": "063 - Ridge Regression Part 1 | Geometric Intuition and Code | Regularized Linear Models \uff5c Day 063 \uff5c 100 Days of Machine Learning [ aEow1QoTLo0 ].mp4",
    "videoId": "aEow1QoTLo0"
  },
  {
    "num": 64,
    "title": "Ridge Regression Part 2 | Mathematical Formulation & Code from scratch | Regularized Linear Models",
    "videoRef": "064 - Ridge Regression Part 2 | Mathematical Formulation & Code from scratch | Regularized Linear Models \uff5c Day 064 \uff5c 100 Days of Machine Learning [ oDlZBQjk_3A ].mp4",
    "videoId": "oDlZBQjk_3A"
  },
  {
    "num": 65,
    "title": "Ridge Regression Part 3 | Gradient Descent | Regularized Linear Models",
    "videoRef": "065 - Ridge Regression Part 3 | Gradient Descent | Regularized Linear Models \uff5c Day 065 \uff5c 100 Days of Machine Learning [ Fci_wwMp8G8 ].mp4",
    "videoId": "Fci_wwMp8G8"
  },
  {
    "num": 66,
    "title": "5 Key Points - Ridge Regression | Part 4 | Regularized Linear Models",
    "videoRef": "066 - 5 Key Points - Ridge Regression | Part 4 | Regularized Linear Models \uff5c Day 066 \uff5c 100 Days of Machine Learning [ 8osKeShYVRQ ].mp4",
    "videoId": "8osKeShYVRQ"
  },
  {
    "num": 67,
    "title": "Lasso Regression | Intuition and Code Sample | Regularized Linear Models",
    "videoRef": "067 - Lasso Regression | Intuition and Code Sample | Regularized Linear Models \uff5c Day 067 \uff5c 100 Days of Machine Learning [ HLF4bFbBgwk ].mp4",
    "videoId": "HLF4bFbBgwk"
  },
  {
    "num": 68,
    "title": "Why Lasso Regression creates sparsity?",
    "videoRef": "068 - Why Lasso Regression creates sparsity? \uff5c Day 068 \uff5c 100 Days of Machine Learning [ FN4aZPIAfI4 ].mp4",
    "videoId": "FN4aZPIAfI4"
  },
  {
    "num": 69,
    "title": "ElasticNet Regression | Intuition and Code Example | Regularized Linear Models",
    "videoRef": "069 - ElasticNet Regression | Intuition and Code Example | Regularized Linear Models \uff5c Day 069 \uff5c 100 Days of Machine Learning [ 2g2DBkFhTTY ].mp4",
    "videoId": "2g2DBkFhTTY"
  },
  {
    "num": 70,
    "title": "Logistic Regression Part 1 | Perceptron Trick",
    "videoRef": "070 - Logistic Regression Part 1 | Perceptron Trick \uff5c Day 070 \uff5c 100 Days of Machine Learning [ XNXzVfItWGY ].mp4",
    "videoId": "XNXzVfItWGY"
  },
  {
    "num": 71,
    "title": "Logistic Regression Part 2 | Perceptron Trick Code",
    "videoRef": "071 - Logistic Regression Part 2 | Perceptron Trick Code \uff5c Day 071 \uff5c 100 Days of Machine Learning [ tLezwPKvPK4 ].mp4",
    "videoId": "tLezwPKvPK4"
  },
  {
    "num": 72,
    "title": "Logistic Regression Part 3 | Sigmoid Function | 100 Days of ML",
    "videoRef": "072 - Logistic Regression Part 3 | Sigmoid Function | 100 Days of ML \uff5c Day 072 \uff5c 100 Days of Machine Learning [ ehO0-6i9qD4 ].mp4",
    "videoId": "ehO0-6i9qD4"
  },
  {
    "num": 73,
    "title": "Logistic Regression Part 4 | Loss Function | Maximum Likelihood | Binary Cross Entropy",
    "videoRef": "073 - Logistic Regression Part 4 | Loss Function | Maximum Likelihood | Binary Cross Entropy \uff5c Day 073 \uff5c 100 Days of Machine Learning [ 6bXOo0sxY5c ].mp4",
    "videoId": "6bXOo0sxY5c"
  },
  {
    "num": 74,
    "title": "Derivative of Sigmoid Function",
    "videoRef": "074 - Derivative of Sigmoid Function \uff5c Day 074 \uff5c 100 Days of Machine Learning [ awjXaFR1jOM ].mp4",
    "videoId": "awjXaFR1jOM"
  },
  {
    "num": 75,
    "title": "Logistic Regression Part 5 | Gradient Descent & Code From Scratch",
    "videoRef": "075 - Logistic Regression Part 5 | Gradient Descent & Code From Scratch \uff5c Day 075 \uff5c 100 Days of Machine Learning [ ABrrSwMYWSg ].mp4",
    "videoId": "ABrrSwMYWSg"
  },
  {
    "num": 76,
    "title": "Accuracy and Confusion Matrix | Type 1 and Type 2 Errors | Classification Metrics Part 1",
    "videoRef": "076 - Accuracy and Confusion Matrix | Type 1 and Type 2 Errors | Classification Metrics Part 1 \uff5c Day 076 \uff5c 100 Days of Machine Learning [ c09drtuCS3c ].mp4",
    "videoId": "c09drtuCS3c"
  },
  {
    "num": 77,
    "title": "Precision, Recall and F1 Score | Classification Metrics Part 2",
    "videoRef": "077 - Precision, Recall and F1 Score | Classification Metrics Part 2 \uff5c Day 077 \uff5c 100 Days of Machine Learning [ iK-kdhJ-7yI ].mp4",
    "videoId": "iK-kdhJ-7yI"
  },
  {
    "num": 78,
    "title": "ROC Curve in Machine Learning | ROC-AUC in Machine Learning Simplified | CampusX",
    "videoRef": "078 - ROC Curve in Machine Learning | ROC-AUC in Machine Learning Simplified | CampusX \uff5c Day 078 \uff5c 100 Days of Machine Learning [ gdW6hj9IXaA ].mp4",
    "videoId": "gdW6hj9IXaA"
  },
  {
    "num": 79,
    "title": "Softmax Regression || Multinomial Logistic Regression || Logistic Regression Part 6",
    "videoRef": "079 - Softmax Regression || Multinomial Logistic Regression || Logistic Regression Part 6 \uff5c Day 079 \uff5c 100 Days of Machine Learning [ Z8noL_0M4tw ].mp4",
    "videoId": "Z8noL_0M4tw"
  },
  {
    "num": 80,
    "title": "Polynomial Features in Logistic Regression | Non Linear Logistic Regression | Logistic Regression 7",
    "videoRef": "080 - Polynomial Features in Logistic Regression | Non Linear Logistic Regression | Logistic Regression 7 \uff5c Day 080 \uff5c 100 Days of Machine Learning [ WnBYW_DX3sM ].mp4",
    "videoId": "WnBYW_DX3sM"
  },
  {
    "num": 81,
    "title": "Logistic Regression Hyperparameters || Logistic Regression Part 8",
    "videoRef": "081 - Logistic Regression Hyperparameters || Logistic Regression Part 8 \uff5c Day 081 \uff5c 100 Days of Machine Learning [ ay_OcblJasE ].mp4",
    "videoId": "ay_OcblJasE"
  },
  {
    "num": 82,
    "title": "Naive Bayes Classifier | Part 1 | Conditional Probability",
    "videoRef": "082 - Naive Bayes Classifier | Part 1 | Conditional Probability \uff5c Day 082 \uff5c 100 Days of Machine Learning [ Ty7knppVo9E ].mp4",
    "videoId": "Ty7knppVo9E"
  },
  {
    "num": 83,
    "title": "Naive Bayes Classifier | Part 2 | Independent Events in Probability",
    "videoRef": "083 - Naive Bayes Classifier | Part 2 | Independent Events in Probability \uff5c Day 083 \uff5c 100 Days of Machine Learning [ 0GD480CnrO4 ].mp4",
    "videoId": "0GD480CnrO4"
  },
  {
    "num": 84,
    "title": "Naive Bayes Classifier | Part 3 | Mutually Exclusive Events",
    "videoRef": "084 - Naive Bayes Classifier | Part 3 | Mutually Exclusive Events \uff5c Day 084 \uff5c 100 Days of Machine Learning [ nneTjTYikBE ].mp4",
    "videoId": "nneTjTYikBE"
  },
  {
    "num": 85,
    "title": "Naive Bayes Classifier | Part 4 | Bayes Theorem in Probability",
    "videoRef": "085 - Naive Bayes Classifier | Part 4 | Bayes Theorem in Probability \uff5c Day 085 \uff5c 100 Days of Machine Learning [ Oqw-v-Z7PuU ].mp4",
    "videoId": "Oqw-v-Z7PuU"
  },
  {
    "num": 86,
    "title": "Naive Bayes Classifier | Part 5 | Problem based upon Bayes Theorem",
    "videoRef": "086 - Naive Bayes Classifier | Part 5 | Problem based upon Bayes Theorem \uff5c Day 086 \uff5c 100 Days of Machine Learning [ aAEHjXDHtbE ].mp4",
    "videoId": "aAEHjXDHtbE"
  },
  {
    "num": 87,
    "title": "Naive Bayes Classifier | Part 6 | Intuition",
    "videoRef": "087 - Naive Bayes Classifier | Part 6 | Intuition \uff5c Day 087 \uff5c 100 Days of Machine Learning [ ZR1_QtLk_4U ].mp4",
    "videoId": "ZR1_QtLk_4U"
  },
  {
    "num": 88,
    "title": "Naive Bayes Classifier | Part 7 | Mathematics behind Naive Bayes Algorithm",
    "videoRef": "088 - Naive Bayes Classifier | Part 7 | Mathematics behind Naive Bayes Algorithm \uff5c Day 088 \uff5c 100 Days of Machine Learning [ 2PVRG45eVrY ].mp4",
    "videoId": "2PVRG45eVrY"
  },
  {
    "num": 89,
    "title": "Naive Bayes Classifier | Part 8 | Simple Example Code",
    "videoRef": "089 - Naive Bayes Classifier | Part 8 | Simple Example Code \uff5c Day 089 \uff5c 100 Days of Machine Learning [ DeeWsqoY4Eo ].mp4",
    "videoId": "DeeWsqoY4Eo"
  },
  {
    "num": 90,
    "title": "Naive Bayes Part 9 | Handling Numerical Data",
    "videoRef": "090 - Naive Bayes Part 9 | Handling Numerical Data \uff5c Day 090 \uff5c 100 Days of Machine Learning [ TCgK2nBJx9o ].mp4",
    "videoId": "TCgK2nBJx9o"
  },
  {
    "num": 91,
    "title": "What is K Nearest Neighbors? | KNN Explained in Hindi | Simple Overview in 1 Video | CampusX",
    "videoRef": "091 - What is K Nearest Neighbors? | KNN Explained in Hindi | Simple Overview in 1 Video | CampusX \uff5c Day 091 \uff5c 100 Days of Machine Learning [ abnL_GUGub4 ].mp4",
    "videoId": "abnL_GUGub4"
  },
  {
    "num": 92,
    "title": "Support Vector Machines | Geometric Intuition",
    "videoRef": "092 - Support Vector Machines | Geometric Intuition \uff5c Day 092 \uff5c 100 Days of Machine Learning [ ugTxMLjLS8M ].mp4",
    "videoId": "ugTxMLjLS8M"
  },
  {
    "num": 93,
    "title": "Mathematics of SVM | Support Vector Machines | Hard margin SVM",
    "videoRef": "093 - Mathematics of SVM | Support Vector Machines | Hard margin SVM \uff5c Day 093 \uff5c 100 Days of Machine Learning [ yCAlHPDgWtM ].mp4",
    "videoId": "yCAlHPDgWtM"
  },
  {
    "num": 94,
    "title": "Mathematics of Support Vector Machine | Soft Margin SVM",
    "videoRef": "094 - Mathematics of Support Vector Machine | Soft Margin SVM \uff5c Day 094 \uff5c 100 Days of Machine Learning [ utqrvIFAE1k ].mp4",
    "videoId": "utqrvIFAE1k"
  },
  {
    "num": 95,
    "title": "Kernel Trick in SVM | Geometric Intuition",
    "videoRef": "095 - Kernel Trick in SVM | Geometric Intuition \uff5c Day 095 \uff5c 100 Days of Machine Learning [ egxjT0p7_K8 ].mp4",
    "videoId": "egxjT0p7_K8"
  },
  {
    "num": 96,
    "title": "Kernel Trick in SVM | Code Example",
    "videoRef": "096 - Kernel Trick in SVM | Code Example \uff5c Day 096 \uff5c 100 Days of Machine Learning [ pjvmVMDrzVU ].mp4",
    "videoId": "pjvmVMDrzVU"
  },
  {
    "num": 97,
    "title": "Decision Trees Geometric Intuition | Entropy | Gini impurity | Information Gain",
    "videoRef": "097 - Decision Trees Geometric Intuition | Entropy | Gini impurity | Information Gain \uff5c Day 097 \uff5c 100 Days of Machine Learning [ IZnno-dKgVQ ].mp4",
    "videoId": "IZnno-dKgVQ"
  },
  {
    "num": 98,
    "title": "Decision Trees - Hyperparameters | Overfitting and Underfitting in Decision Trees",
    "videoRef": "098 - Decision Trees - Hyperparameters | Overfitting and Underfitting in Decision Trees \uff5c Day 098 \uff5c 100 Days of Machine Learning [ mDEV0Iucwz0 ].mp4",
    "videoId": "mDEV0Iucwz0"
  },
  {
    "num": 99,
    "title": "Regression Trees | Decision Trees Part 3",
    "videoRef": "099 - Regression Trees | Decision Trees Part 3 \uff5c Day 099 \uff5c 100 Days of Machine Learning [ RANHxyAvtM4 ].mp4",
    "videoId": "RANHxyAvtM4"
  },
  {
    "num": 100,
    "title": "Awesome Decision Tree Visualization using dtreeviz library",
    "videoRef": "100 - Awesome Decision Tree Visualization using dtreeviz library \uff5c Day 100 \uff5c 100 Days of Machine Learning [ SlMZqfvl5uw ].mp4",
    "videoId": "SlMZqfvl5uw"
  },
  {
    "num": 101,
    "title": "Introduction to Ensemble Learning | Ensemble Techniques in Machine Learning",
    "videoRef": "101 - Introduction to Ensemble Learning | Ensemble Techniques in Machine Learning \uff5c Day 101 \uff5c 100 Days of Machine Learning [ bHK1fE_BUms ].mp4",
    "videoId": "bHK1fE_BUms"
  },
  {
    "num": 102,
    "title": "Voting Ensemble |  Introduction and Core Idea | Part 1",
    "videoRef": "102 - Voting Ensemble |  Introduction and Core Idea | Part 1 \uff5c Day 102 \uff5c 100 Days of Machine Learning [ _W1i-c_6rOk ].mp4",
    "videoId": "_W1i-c_6rOk"
  },
  {
    "num": 103,
    "title": "Voting Ensemble | Classification | Voting Classifier | Hard Voting Vs Soft Voting | Part 2",
    "videoRef": "103 - Voting Ensemble | Classification | Voting Classifier | Hard Voting Vs Soft Voting | Part 2 \uff5c Day 103 \uff5c 100 Days of Machine Learning [ pGQnNYdPTvY ].mp4",
    "videoId": "pGQnNYdPTvY"
  },
  {
    "num": 104,
    "title": "Voting Ensemble | Regression | Part 3",
    "videoRef": "104 - Voting Ensemble | Regression | Part 3 \uff5c Day 104 \uff5c 100 Days of Machine Learning [ ut4vh59rGkw ].mp4",
    "videoId": "ut4vh59rGkw"
  },
  {
    "num": 105,
    "title": "Bagging | Introduction | Part 1",
    "videoRef": "105 - Bagging | Introduction | Part 1 \uff5c Day 105 \uff5c 100 Days of Machine Learning [ LUiBOAy7x6Y ].mp4",
    "videoId": "LUiBOAy7x6Y"
  },
  {
    "num": 106,
    "title": "Bagging Ensemble | Part 2 | Bagging Classifiers",
    "videoRef": "106 - Bagging Ensemble | Part 2 | Bagging Classifiers \uff5c Day 106 \uff5c 100 Days of Machine Learning [ -1T54G_E-ys ].mp4",
    "videoId": "-1T54G_E-ys"
  },
  {
    "num": 107,
    "title": "Bagging Ensemble | Part 3 | Bagging Regressor",
    "videoRef": "107 - Bagging Ensemble | Part 3 | Bagging Regressor \uff5c Day 107 \uff5c 100 Days of Machine Learning [ HYVzrETXbkE ].mp4",
    "videoId": "HYVzrETXbkE"
  },
  {
    "num": 108,
    "title": "Introduction to Random Forest | Intuition behind the Algorithm",
    "videoRef": "108 - Introduction to Random Forest | Intuition behind the Algorithm \uff5c Day 108 \uff5c 100 Days of Machine Learning [ F9uESCHGjhA ].mp4",
    "videoId": "F9uESCHGjhA"
  },
  {
    "num": 109,
    "title": "How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest",
    "videoRef": "109 - How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest \uff5c Day 109 \uff5c 100 Days of Machine Learning [ jHgG4gjuFAk ].mp4",
    "videoId": "jHgG4gjuFAk"
  },
  {
    "num": 110,
    "title": "Bagging Vs Random Forest | What is the difference between Bagging and Random Forest | Very Important",
    "videoRef": "110 - Bagging Vs Random Forest | What is the difference between Bagging and Random Forest | Very Important \uff5c Day 110 \uff5c 100 Days of Machine Learning [ l93jRojZMqU ].mp4",
    "videoId": "l93jRojZMqU"
  },
  {
    "num": 111,
    "title": "Random Forest Hyper-parameters",
    "videoRef": "111 - Random Forest Hyper-parameters \uff5c Day 111 \uff5c 100 Days of Machine Learning [ WOFVY_wQ9wU ].mp4",
    "videoId": "WOFVY_wQ9wU"
  },
  {
    "num": 112,
    "title": "Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV | Code Example",
    "videoRef": "112 - Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV | Code Example \uff5c Day 112 \uff5c 100 Days of Machine Learning [ 4Im0CT43QxY ].mp4",
    "videoId": "4Im0CT43QxY"
  },
  {
    "num": 113,
    "title": "OOB Score | Out of Bag Evaluation in Random Forest | Machine Learning",
    "videoRef": "113 - OOB Score | Out of Bag Evaluation in Random Forest | Machine Learning \uff5c Day 113 \uff5c 100 Days of Machine Learning [ tdDhyFoSG94 ].mp4",
    "videoId": "tdDhyFoSG94"
  },
  {
    "num": 114,
    "title": "Feature Importance using Random Forest and Decision Trees | How is Feature Importance calculated",
    "videoRef": "114 - Feature Importance using Random Forest and Decision Trees | How is Feature Importance calculated \uff5c Day 114 \uff5c 100 Days of Machine Learning [ R47JAob1xBY ].mp4",
    "videoId": "R47JAob1xBY"
  },
  {
    "num": 115,
    "title": "How Adaboost Classifier Works? | Geometric Intuition",
    "videoRef": "115 - How Adaboost Classifier Works? | Geometric Intuition \uff5c Day 115 \uff5c 100 Days of Machine Learning [ sFKnP0iP0K0 ].mp4",
    "videoId": "sFKnP0iP0K0"
  },
  {
    "num": 116,
    "title": "AdaBoost - A Step by Step Explanation",
    "videoRef": "116 - AdaBoost - A Step by Step Explanation \uff5c Day 116 \uff5c 100 Days of Machine Learning [ RT0t9a3Xnfw ].mp4",
    "videoId": "RT0t9a3Xnfw"
  },
  {
    "num": 117,
    "title": "AdaBoost Algorithm | Code from Scratch",
    "videoRef": "117 - AdaBoost Algorithm | Code from Scratch \uff5c Day 117 \uff5c 100 Days of Machine Learning [ a20TaKNsriE ].mp4",
    "videoId": "a20TaKNsriE"
  },
  {
    "num": 118,
    "title": "AdaBoost Hyperparameters | GridSearchCV in Adaboost",
    "videoRef": "118 - AdaBoost Hyperparameters | GridSearchCV in Adaboost \uff5c Day 118 \uff5c 100 Days of Machine Learning [ JmXnztjULnQ ].mp4",
    "videoId": "JmXnztjULnQ"
  },
  {
    "num": 119,
    "title": "Bagging Vs Boosting | What is the difference between Bagging and Boosting",
    "videoRef": "119 - Bagging Vs Boosting | What is the difference between Bagging and Boosting \uff5c Day 119 \uff5c 100 Days of Machine Learning [ 7M5oWXCpDEw ].mp4",
    "videoId": "7M5oWXCpDEw"
  },
  {
    "num": 120,
    "title": "Gradient Boosting Explained | How Gradient Boosting Works?",
    "videoRef": "120 - Gradient Boosting Explained | How Gradient Boosting Works? \uff5c Day 120 \uff5c 100 Days of Machine Learning [ fbKz7N92mhQ ].mp4",
    "videoId": "fbKz7N92mhQ"
  },
  {
    "num": 121,
    "title": "Gradient Boosting Regression Part 2 | Mathematics of Gradient Boosting",
    "videoRef": "121 - Gradient Boosting Regression Part 2 | Mathematics of Gradient Boosting \uff5c Day 121 \uff5c 100 Days of Machine Learning [ nMNiTZm-qY0 ].mp4",
    "videoId": "nMNiTZm-qY0"
  },
  {
    "num": 122,
    "title": "Gradient Boosting for Classification | Geometric Intuition | CampusX",
    "videoRef": "122 - Gradient Boosting for Classification | Geometric Intuition | CampusX \uff5c Day 122 \uff5c 100 Days of Machine Learning [ 4p5EQtyxSyI ].mp4",
    "videoId": "4p5EQtyxSyI"
  },
  {
    "num": 123,
    "title": "Introduction to XGBOOST | Machine Learning | CampusX",
    "videoRef": "123 - Introduction to XGBOOST | Machine Learning | CampusX \uff5c Day 123 \uff5c 100 Days of Machine Learning [ C6aDw4y8qJ0 ].mp4",
    "videoId": "C6aDw4y8qJ0"
  },
  {
    "num": 124,
    "title": "XGBoost for Regression | XGBoost Part 2 | CampusX",
    "videoRef": "124 - XGBoost for Regression | XGBoost Part 2 | CampusX \uff5c Day 124 \uff5c 100 Days of Machine Learning [ gmp2tS2joaA ].mp4",
    "videoId": "gmp2tS2joaA"
  },
  {
    "num": 125,
    "title": "XGBoost For Classification | How XGBoost works on Classification Problems | CampusX",
    "videoRef": "125 - XGBoost For Classification | How XGBoost works on Classification Problems | CampusX \uff5c Day 125 \uff5c 100 Days of Machine Learning [ mELtxVUNNrw ].mp4",
    "videoId": "mELtxVUNNrw"
  },
  {
    "num": 126,
    "title": "The Maths Behind XGBoost | Machine Learning | CampusX",
    "videoRef": "126 - The Maths Behind XGBoost | Machine Learning | CampusX \uff5c Day 126 \uff5c 100 Days of Machine Learning [ 0Eo-_5bfers ].mp4",
    "videoId": "0Eo-_5bfers"
  },
  {
    "num": 127,
    "title": "Stacking and Blending Ensembles",
    "videoRef": "127 - Stacking and Blending Ensembles \uff5c Day 127 \uff5c 100 Days of Machine Learning [ O-aDHBGMqXA ].mp4",
    "videoId": "O-aDHBGMqXA"
  },
  {
    "num": 128,
    "title": "K-Means Clustering Algorithm | Geometric Intuition | Clustering | Unsupervised Learning",
    "videoRef": "128 - K-Means Clustering Algorithm | Geometric Intuition | Clustering | Unsupervised Learning \uff5c Day 128 \uff5c 100 Days of Machine Learning [ 5shTLzwAdEc ].mp4",
    "videoId": "5shTLzwAdEc"
  },
  {
    "num": 129,
    "title": "K-Means Clustering Algorithm in Python | Practical Example | Student Clustering Example | sklearn",
    "videoRef": "129 - K-Means Clustering Algorithm in Python | Practical Example | Student Clustering Example | sklearn \uff5c Day 129 \uff5c 100 Days of Machine Learning [ UPvv9SprgVo ].mp4",
    "videoId": "UPvv9SprgVo"
  },
  {
    "num": 130,
    "title": "K-Means Clustering Algorithm From Scratch In Python | ML Algorithms From Scratch",
    "videoRef": "130 - K-Means Clustering Algorithm From Scratch In Python | ML Algorithms From Scratch \uff5c Day 130 \uff5c 100 Days of Machine Learning [ MFraC1JObUo ].mp4",
    "videoId": "MFraC1JObUo"
  },
  {
    "num": 131,
    "title": "Agglomerative Hierarchical Clustering | Python Code Example",
    "videoRef": "131 - Agglomerative Hierarchical Clustering | Python Code Example \uff5c Day 131 \uff5c 100 Days of Machine Learning [ Ka5i9TVUT-E ].mp4",
    "videoId": "Ka5i9TVUT-E"
  },
  {
    "num": 132,
    "title": "DBSCAN Clustering Algorithms | Density Based Clustering | How DBSCAN Works | CampusX",
    "videoRef": "132 - DBSCAN Clustering Algorithms | Density Based Clustering | How DBSCAN Works | CampusX \uff5c Day 132 \uff5c 100 Days of Machine Learning [ 1_bLnsNmhCI ].mp4",
    "videoId": "1_bLnsNmhCI"
  },
  {
    "num": 133,
    "title": "Imbalanced Data in Machine Learning | Undersampling | Oversampling | SMOTE",
    "videoRef": "133 - Imbalanced Data in Machine Learning | Undersampling | Oversampling | SMOTE \uff5c Day 133 \uff5c 100 Days of Machine Learning [ yh2AKoJCV3k ].mp4",
    "videoId": "yh2AKoJCV3k"
  },
  {
    "num": 134,
    "title": "Hyperparameter Tuning using Optuna | Bayesian Optimization using Optuna",
    "videoRef": "134 - Hyperparameter Tuning using Optuna | Bayesian Optimization using Optuna \uff5c Day 134 \uff5c 100 Days of Machine Learning [ E2b3SKMw934 ].mp4",
    "videoId": "E2b3SKMw934"
  }
];

const ML_DB = [
  {
    "id": "what-is-machine-learning",
    "name": "What is Machine Learning?",
    "lectureNum": 1,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "001 - What is Machine Learning? | 100 Days of Machine Learning \uff5c Day 001 \uff5c 100 Days of Machine Learning [ ZftI2fEz0Fw ].mp4",
    "videoNum": "1",
    "notebookPath": "Code/day1-what-is-machine-learning/day1.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for What is Machine Learning?: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "ai-vs-ml-vs-dl-for-beginners-in-hindi",
    "name": "AI Vs ML Vs DL for Beginners in Hindi",
    "lectureNum": 2,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "002 - AI Vs ML Vs DL for Beginners in Hindi \uff5c Day 002 \uff5c 100 Days of Machine Learning [ 1v3_AQ26jZ0 ].mp4",
    "videoNum": "2",
    "notebookPath": "Code/day2-ai-vs-ml-vs-dl-for-beginners-in-hindi/day2.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for AI Vs ML Vs DL for Beginners in Hindi: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "types-of-machine-learning-for-beginners",
    "name": "Types of Machine Learning for Beginners",
    "lectureNum": 3,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "003 - Types of Machine Learning for Beginners | Types of Machine learning in Hindi | Types of ML in Depth \uff5c Day 003 \uff5c 100 Days of Machine Learning [ 81ymPYEtFOw ].mp4",
    "videoNum": "3",
    "notebookPath": "Code/day3-types-of-machine-learning-for-beginners/day3.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Types of Machine Learning for Beginners: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "batch-machine-learning",
    "name": "Batch Machine Learning",
    "lectureNum": 4,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "004 - Batch Machine Learning | Offline Vs Online Learning | Machine Learning Types \uff5c Day 004 \uff5c 100 Days of Machine Learning [ nPrhFxEuTYU ].mp4",
    "videoNum": "4",
    "notebookPath": "Code/day4-batch-machine-learning/day4.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Batch Machine Learning: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "online-machine-learning",
    "name": "Online Machine Learning",
    "lectureNum": 5,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "005 - Online Machine Learning | Online Learning | Online Vs Offline Machine Learning \uff5c Day 005 \uff5c 100 Days of Machine Learning [ 3oOipgCbLIk ].mp4",
    "videoNum": "5",
    "notebookPath": "Code/day5-online-machine-learning/day5.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Online Machine Learning: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "instance-based-vs-model-based-learning",
    "name": "Instance-Based Vs Model-Based Learning",
    "lectureNum": 6,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "006 - Instance-Based Vs Model-Based Learning | Types of Machine Learning \uff5c Day 006 \uff5c 100 Days of Machine Learning [ ntAOq1ioTKo ].mp4",
    "videoNum": "6",
    "notebookPath": "Code/day6-instance-based-vs-model-based-learning/day6.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Instance-Based Vs Model-Based Learning: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "challenges-in-machine-learning",
    "name": "Challenges in Machine Learning",
    "lectureNum": 7,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "007 - Challenges in Machine Learning | Problems in Machine Learning \uff5c Day 007 \uff5c 100 Days of Machine Learning [ WGUNAJki2S4 ].mp4",
    "videoNum": "7",
    "notebookPath": "Code/day7-challenges-in-machine-learning/day7.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Challenges in Machine Learning: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "application-of-machine-learning",
    "name": "Application of Machine Learning",
    "lectureNum": 8,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "008 - Application of Machine Learning | Real Life Machine Learning Applications \uff5c Day 008 \uff5c 100 Days of Machine Learning [ UZio8TcTMrI ].mp4",
    "videoNum": "8",
    "notebookPath": "Code/day8-application-of-machine-learning/day8.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Application of Machine Learning: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "machine-learning-development-life-cycle",
    "name": "Machine Learning Development Life Cycle",
    "lectureNum": 9,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "009 - Machine Learning Development Life Cycle | MLDLC in Data Science \uff5c Day 009 \uff5c 100 Days of Machine Learning [ iDbhQGz_rEo ].mp4",
    "videoNum": "9",
    "notebookPath": "Code/day9-machine-learning-development-life-cycle/day9.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Machine Learning Development Life Cycle: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "data-engineer-vs-data-analyst-vs-data-scientist-vs-ml-engineer",
    "name": "Data Engineer Vs Data Analyst Vs Data Scientist Vs ML Engineer",
    "lectureNum": 10,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "010 - Data Engineer Vs Data Analyst Vs Data Scientist Vs ML Engineer | Data Science Job Roles \uff5c Day 010 \uff5c 100 Days of Machine Learning [ 93rKZs0MkgU ].mp4",
    "videoNum": "10",
    "notebookPath": "Code/day10-data-engineer-vs-data-analyst-vs-data-scientist-vs-ml-engineer/day10.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Data Engineer Vs Data Analyst Vs Data Scientist Vs ML Engineer: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "what-are-tensors",
    "name": "What are Tensors",
    "lectureNum": 11,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "011 - What are Tensors | Tensor In-depth Explanation | Tensor in Machine Learning \uff5c Day 011 \uff5c 100 Days of Machine Learning [ vVhD2EyS41Y ].mp4",
    "videoNum": "11",
    "notebookPath": "Code/day11-what-are-tensors/day11.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for What are Tensors: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "installing-anaconda-for-data-science",
    "name": "Installing Anaconda For Data Science",
    "lectureNum": 12,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "012 - Installing Anaconda For Data Science | Jupyter Notebook for Machine Learning | Google Colab for ML \uff5c Day 012 \uff5c 100 Days of Machine Learning [ 82P5N2m41jE ].mp4",
    "videoNum": "12",
    "notebookPath": "Code/day12-installing-anaconda-for-data-science/day12.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Installing Anaconda For Data Science: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "end-to-end-toy-project",
    "name": "End to End Toy Project",
    "lectureNum": 13,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "013 - End to End Toy Project | Day 13 | 100 Days of Machine Learning \uff5c Day 013 \uff5c 100 Days of Machine Learning [ dr7z7a_8lQw ].mp4",
    "videoNum": "13",
    "notebookPath": "Code/day13-end-to-end-toy-project/day13.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for End to End Toy Project: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "how-to-frame-a-machine-learning-problem",
    "name": "How to Frame a Machine Learning Problem",
    "lectureNum": 14,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "014 - How to Frame a Machine Learning Problem | How to plan a Data Science Project Effectively \uff5c Day 014 \uff5c 100 Days of Machine Learning [ A9SezQlvakw ].mp4",
    "videoNum": "14",
    "notebookPath": "Code/day14-how-to-frame-a-machine-learning-problem/day14.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for How to Frame a Machine Learning Problem: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "working-with-csv-files",
    "name": "Working with CSV files",
    "lectureNum": 15,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "015 - Working with CSV files | Day 15 | 100 Days of Machine Learning \uff5c Day 015 \uff5c 100 Days of Machine Learning [ a_XrmKlaGTs ].mp4",
    "videoNum": "15",
    "notebookPath": "Code/day15-working-with-csv-files/day15.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Working with CSV files: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "working-with-json-sql",
    "name": "Working with JSON/SQL",
    "lectureNum": 16,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "016 - Working with JSON/SQL | Day 16 | 100 Days of Machine Learning \uff5c Day 016 \uff5c 100 Days of Machine Learning [ fFwRC-fapIU ].mp4",
    "videoNum": "16",
    "notebookPath": "Code/day16-working-with-json-sql/day16.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Working with JSON/SQL: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "fetching-data-from-an-api",
    "name": "Fetching Data From an API",
    "lectureNum": 17,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "017 - Fetching Data From an API | Day 17 | 100 Days of Machine Learning \uff5c Day 017 \uff5c 100 Days of Machine Learning [ roTZJaxjnJc ].mp4",
    "videoNum": "17",
    "notebookPath": "Code/day17-fetching-data-from-an-api/day17.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Fetching Data From an API: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "fetching-data-using-web-scraping",
    "name": "Fetching data using Web Scraping",
    "lectureNum": 18,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "018 - Fetching data using Web Scraping | Day 18 | 100 Days of Machine Learning \uff5c Day 018 \uff5c 100 Days of Machine Learning [ 8NOdgjC1988 ].mp4",
    "videoNum": "18",
    "notebookPath": "Code/day18-fetching-data-using-web-scraping/day18.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Fetching data using Web Scraping: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "understanding-your-data",
    "name": "Understanding Your Data",
    "lectureNum": 19,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "019 - Understanding Your Data | Day 19 | 100 Days of Machine Learning \uff5c Day 019 \uff5c 100 Days of Machine Learning [ mJlRTUuVr04 ].mp4",
    "videoNum": "19",
    "notebookPath": "Code/day19-understanding-your-data/day19.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Understanding Your Data: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "eda-using-univariate-analysis",
    "name": "EDA using Univariate Analysis",
    "lectureNum": 20,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "020 - EDA using Univariate Analysis | Day 20 | 100 Days of Machine Learning \uff5c Day 020 \uff5c 100 Days of Machine Learning [ 4HyTlbHUKSw ].mp4",
    "videoNum": "20",
    "notebookPath": "Code/day20-eda-using-univariate-analysis/day20.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for EDA using Univariate Analysis: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "eda-using-bivariate-and-multivariate-analysis",
    "name": "EDA using Bivariate and Multivariate Analysis",
    "lectureNum": 21,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "021 - EDA using Bivariate and Multivariate Analysis | Day 21 | 100 Days of Machine Learning \uff5c Day 021 \uff5c 100 Days of Machine Learning [ 6D3VtEfCw7w ].mp4",
    "videoNum": "21",
    "notebookPath": "Code/day21-eda-using-bivariate-and-multivariate-analysis/day21.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for EDA using Bivariate and Multivariate Analysis: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "pandas-profiling",
    "name": "Pandas Profiling",
    "lectureNum": 22,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "022 - Pandas Profiling | Day 22 | 100 Days of Machine Learning \uff5c Day 022 \uff5c 100 Days of Machine Learning [ E69Lg2ZgOxg ].mp4",
    "videoNum": "22",
    "notebookPath": "Code/day22-pandas-profiling/day22.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for Pandas Profiling: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "what-is-feature-engineering",
    "name": "What is Feature Engineering",
    "lectureNum": 23,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "023 - What is Feature Engineering | Day 23 | 100 Days of Machine Learning \uff5c Day 023 \uff5c 100 Days of Machine Learning [ sluoVhT0ehg ].mp4",
    "videoNum": "23",
    "notebookPath": "Code/day23-what-is-feature-engineering/day23.ipynb",
    "subtopics": [
      "Class imbalance resampling",
      "Bayesian parameter search",
      "Optuna studies"
    ],
    "intuition": "Intuition for What is Feature Engineering: Resolves class distribution skewness using synthetically created minor class elements and automates parameter tuning.",
    "advantages": [
      "Improves predictions on rare positive labels",
      "Saves manual developer tuning effort using Bayesian logic"
    ],
    "disadvantages": [
      "SMOTE can create synthetic noise in overlaps",
      "Bayesian search takes longer CPU runtimes"
    ],
    "bestPractices": [
      "Resample ONLY the training partition to avoid data leakage",
      "Set timeout constraints in Optuna study trials"
    ],
    "code": "import optuna\ndef objective(trial):\n    alpha = trial.suggest_float('alpha', 1e-5, 1e-1, log=True)\n    return score\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=100)"
  },
  {
    "id": "standard-scaler",
    "name": "Standardization (StandardScaler)",
    "lectureNum": 24,
    "category": "scaling",
    "categoryName": "Feature Scaling",
    "videoRef": "24 Feature Scaling - Standardization \uff5c Day 24 \uff5c 100 Days of Machine Learning [1Yw9sC0PNwY].mp4",
    "videoNum": "24",
    "notebookPath": "Code/day24-standardization/day24.ipynb",
    "subtopics": [
      "Centering",
      "Variance Scaling",
      "Z-Score",
      "Gaussian Distribution assumptions"
    ],
    "intuition": "Centers the distribution of each feature to have a mean of 0 and standard deviation of 1. It scales features by subtracting the mean and dividing by the standard deviation:\n\n    z = (x - \u03bc) / \u03c3\n\nThis transformation does not change the shape of the original distribution (e.g., if the feature was skewed, it remains skewed). It simply shifts the center to 0 and scales the width to unit variance.",
    "advantages": [
      "Crucial for algorithms assuming normally distributed data.",
      "Maintains the shape of the original distribution (no range compression).",
      "Essential for distance-based models (KNN, SVM) and gradient descent-based models (Linear/Logistic Regression, Neural Networks)."
    ],
    "disadvantages": [
      "Does not bound values to a specific range (values can go from -infinity to +infinity).",
      "Mean and standard deviation are heavily influenced by extreme outliers, meaning outliers can skew the scaling results."
    ],
    "bestPractices": [
      "Fit the scaler ONLY on the training set (scaler.fit(X_train)) and then transform both train and test sets to avoid data leakage.",
      "Do not apply to sparse data matrices (use MaxAbsScaler instead) as subtracting the mean will destroy the sparsity (turns zeros into non-zeros)."
    ],
    "code": "from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)"
  },
  {
    "id": "min-max-scaler",
    "name": "Normalization (MinMaxScaler)",
    "lectureNum": 25,
    "category": "scaling",
    "categoryName": "Feature Scaling",
    "videoRef": "25 Feature Scaling - Normalization \uff5c MinMaxScaling \uff5c MaxAbsScaling \uff5c RobustScaling [eBrGyuA2MIg].mp4",
    "videoNum": "25",
    "notebookPath": "Code/day25-normalization/day25.ipynb",
    "subtopics": [
      "Bounding ranges",
      "Min-Max boundaries",
      "Non-Gaussian scaling"
    ],
    "intuition": "Scales features to a fixed range, typically [0, 1] or [-1, 1]. It subtracts the minimum value and divides by the range:\n\n    x_scaled = (x - x_min) / (x_max - x_min)\n\nThis is useful when the distribution is not normal and the model requires bounded values.",
    "advantages": [
      "Bounds values to a strict range, making it highly useful for neural networks (e.g., scaling image pixels from 0-255 to 0-1).",
      "Preserves zero values in sparse datasets (when scaling to [0, 1])."
    ],
    "disadvantages": [
      "Extremely sensitive to outliers. A single extreme outlier will compress the normal values into a very tiny range, destroying feature variance."
    ],
    "bestPractices": [
      "Use when you know features do not follow a Gaussian distribution and are bounded (like coordinates, percentages, or RGB data).",
      "Avoid if data contains unaddressed outliers."
    ],
    "code": "from sklearn.preprocessing import MinMaxScaler\n\nscaler = MinMaxScaler(feature_range=(0, 1))\nX_train_norm = scaler.fit_transform(X_train)\nX_test_norm = scaler.transform(X_test)"
  },
  {
    "id": "robust-scaler",
    "name": "Robust Scaling (RobustScaler)",
    "lectureNum": 25,
    "category": "scaling",
    "categoryName": "Feature Scaling",
    "videoRef": "25 Feature Scaling - Normalization \uff5c MinMaxScaling \uff5c MaxAbsScaling \uff5c RobustScaling [eBrGyuA2MIg].mp4",
    "videoNum": "25",
    "notebookPath": "Code/day25-normalization/day25.ipynb",
    "subtopics": [
      "Median centering",
      "IQR scaling",
      "Outlier resilience"
    ],
    "intuition": "Scales features using statistics that are robust to outliers. It subtracts the median and divides by the Interquartile Range (IQR = Q3 - Q1):\n\n    x_scaled = (x - Median) / IQR\n\nBy using median and quartiles, outliers do not affect the centering or scaling factors.",
    "advantages": [
      "Outliers do not influence the scaling factors (median and IQR are robust statistics).",
      "Excellent default scaler when features have significant, unremoved outliers."
    ],
    "disadvantages": [
      "Scaled values are not bounded to a strict range.",
      "Outliers are preserved in the scaled dataset (they are not removed or clipped, just scaled robustly)."
    ],
    "bestPractices": [
      "Use as your default scaler when your dataset has outliers that you cannot drop and you plan to use an outlier-sensitive model like KNN."
    ],
    "code": "from sklearn.preprocessing import RobustScaler\n\nscaler = RobustScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)"
  },
  {
    "id": "max-abs-scaler",
    "name": "MaxAbs Scaling (MaxAbsScaler)",
    "lectureNum": 25,
    "category": "scaling",
    "categoryName": "Feature Scaling",
    "videoRef": "25 Feature Scaling - Normalization \uff5c MinMaxScaling \uff5c MaxAbsScaling \uff5c RobustScaling [eBrGyuA2MIg].mp4",
    "videoNum": "25",
    "notebookPath": "Code/day25-normalization/day25.ipynb",
    "subtopics": [
      "Maximum absolute value",
      "Sparse matrix scaling",
      "Zero-centering preservation"
    ],
    "intuition": "Scales each feature by dividing by its maximum absolute value:\n\n    x_scaled = x / |x_max|\n\nThis maps values into the range [-1, 1]. It does not shift/center the data, which preserves zero values.",
    "advantages": [
      "Does not destroy sparsity in sparse matrices because it does not subtract a mean.",
      "Very fast and computationally trivial."
    ],
    "disadvantages": [
      "Highly sensitive to outliers (similar to MinMaxScaler)."
    ],
    "bestPractices": [
      "Use when processing sparse matrices (e.g., text TF-IDF matrices or sparse bag-of-words) that need scaling without blowing up memory."
    ],
    "code": "from sklearn.preprocessing import MaxAbsScaler\n\nscaler = MaxAbsScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)"
  },
  {
    "id": "ordinal-encoder",
    "name": "Ordinal Encoding (OrdinalEncoder)",
    "lectureNum": 26,
    "category": "encoding",
    "categoryName": "Categorical Encoding",
    "videoRef": "26 Encoding Categorical Data \uff5c Ordinal Encoding \uff5c Label Encoding [w2GglmYHfmM].mp4",
    "videoNum": "26",
    "notebookPath": "Code/day26-ordinal-encoding/day26.ipynb",
    "subtopics": [
      "Rank representation",
      "Ordinal vs Nominal",
      "LabelEncoder differences"
    ],
    "intuition": "Converts ordered categorical variables into integer values (0, 1, 2...) based on a specific, user-defined order. It maps categories to numbers while preserving their mathematical hierarchy.",
    "advantages": [
      "Preserves the natural rank/order of the categories.",
      "Keeps the feature space compact (does not create multiple columns)."
    ],
    "disadvantages": [
      "Inappropriate for nominal features. If applied to nominal data, models will assume a false order of categories (e.g., city codes)."
    ],
    "bestPractices": [
      "Always explicitly define the hierarchy using the `categories` argument. Do not let scikit-learn sort them alphabetically.",
      "Use LabelEncoder ONLY for the target variable (y). For input features (X), always use OrdinalEncoder."
    ],
    "code": "from sklearn.preprocessing import OrdinalEncoder\n\n# Define explicit rank hierarchy\neducation_levels = ['High School', 'Bachelors', 'Masters', 'PhD']\nencoder = OrdinalEncoder(categories=[education_levels])\n\nX_train_encoded = encoder.fit_transform(X_train[['education']])"
  },
  {
    "id": "one-hot-encoder",
    "name": "One-Hot Encoding (OneHotEncoder)",
    "lectureNum": 27,
    "category": "encoding",
    "categoryName": "Categorical Encoding",
    "videoRef": "27 One Hot Encoding \uff5c Handling Categorical Data \uff5c Day 27 \uff5c 100 Days of Machine Learning [U5oCv3JKWKA].mp4",
    "videoNum": "27",
    "notebookPath": "Code/day27-one-hot-encoding/day27.ipynb",
    "subtopics": [
      "Dummy variables",
      "Nominal features",
      "Dummy Variable Trap",
      "Multicollinearity"
    ],
    "intuition": "Converts categorical features into multiple binary columns (dummy variables), where 1 indicates presence and 0 indicates absence. For a feature with C categories, it creates C columns (or C-1 columns if the first is dropped).",
    "advantages": [
      "Perfect for nominal variables (no natural order, e.g., Country, Color).",
      "Prevents models from assuming false relationships between nominal categories."
    ],
    "disadvantages": [
      "Creates high-dimensional sparse representations (curse of dimensionality) if features have high cardinality.",
      "Introduces multicollinearity (the Dummy Variable Trap), which must be handled in linear models."
    ],
    "bestPractices": [
      "Set `drop='first'` to drop the first category, resolving the dummy variable trap in linear models.",
      "Set `handle_unknown='ignore'` when using inside a Pipeline to ensure the model doesn't crash on unseen test categories (Note: `drop` and `handle_unknown='ignore'` cannot be used together, choose based on model type)."
    ],
    "code": "from sklearn.preprocessing import OneHotEncoder\n\n# Set sparse_output=False (modern replacement for sparse=False in older sklearn)\nohe = OneHotEncoder(drop='first', sparse_output=False)\nX_train_ohe = ohe.fit_transform(X_train[['city']])"
  },
  {
    "id": "target-encoder",
    "name": "Target Encoding (TargetEncoder)",
    "lectureNum": 27,
    "category": "encoding",
    "categoryName": "Categorical Encoding",
    "videoRef": "27 One Hot Encoding \uff5c Handling Categorical Data \uff5c Day 27 \uff5c 100 Days of Machine Learning [U5oCv3JKWKA].mp4",
    "videoNum": "27",
    "notebookPath": "",
    "subtopics": [
      "High Cardinality Encoding",
      "Mean Encoding",
      "Target-based encoding",
      "Modern scikit-learn updates"
    ],
    "intuition": "Replaces each category value with the mean of the target variable for that category. To prevent severe overfitting (target leakage), scikit-learn uses a smoothed mean incorporating the global target mean and cross-fitting.",
    "advantages": [
      "Extremely effective for high-cardinality features (e.g., Zip Codes, Device IDs) because it represents them in a single column without expanding dimensions.",
      "Directly captures the correlation between categorical values and the target."
    ],
    "disadvantages": [
      "Highly prone to overfitting (target leakage) if smoothing and cross-fitting are not applied.",
      "Cannot represent categories that were not present in the training set well."
    ],
    "bestPractices": [
      "Use scikit-learn's built-in `TargetEncoder` (added in version 1.2), which uses cross-fitting and shrinkage to automatically handle smoothing and prevent data leakage."
    ],
    "code": "# Available in scikit-learn >= 1.2\nfrom sklearn.preprocessing import TargetEncoder\n\nencoder = TargetEncoder(smooth=\"auto\", cv=5)\nX_train_encoded = encoder.fit_transform(X_train[['zip_code']], y_train)"
  },
  {
    "id": "column-transformer",
    "name": "Column Transformer (ColumnTransformer)",
    "lectureNum": 28,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "28 Column Transformer in Machine Learning \uff5c How to use ColumnTransformer in Sklearn [5TVj6iEBR4I].mp4",
    "videoNum": "28",
    "notebookPath": "Code/day28-column-transformer/day28.ipynb",
    "subtopics": [
      "Parallel preprocessing",
      "Column subsets",
      "Passthrough and drop"
    ],
    "intuition": "Enables applying different preprocessing steps (scaling, encoding, imputing) to different subsets/columns of your dataset in parallel, combining the outputs into a single NumPy array or DataFrame.",
    "advantages": [
      "Consolidates feature-specific preprocessing into a single scikit-learn object.",
      "Prevents messy, manual coding where you split pandas DataFrames and merge them back.",
      "Crucial for building deployment-ready Scikit-Learn Pipelines."
    ],
    "disadvantages": [
      "Drops pandas column names initially (outputs NumPy arrays, though modern scikit-learn supports `set_output(transform='pandas')`)."
    ],
    "bestPractices": [
      "Use `remainder='passthrough'` to keep columns that do not need any transformation, or `remainder='drop'` to discard them.",
      "Call `ct.get_feature_names_out()` to inspect the names of the generated features."
    ],
    "code": "from sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n\npreprocessor = ColumnTransformer(\n    transformers=[\n        ('num', StandardScaler(), ['age', 'fare']),\n        ('cat', OneHotEncoder(drop='first'), ['gender', 'embarked'])\n    ],\n    remainder='passthrough'\n)\nX_train_processed = preprocessor.fit_transform(X_train)"
  },
  {
    "id": "pipelines",
    "name": "Scikit-Learn Pipelines (Pipeline)",
    "lectureNum": 29,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "29 Machine Learning Pipelines A-Z \uff5c Day 29 \uff5c 100 Days of Machine Learning [xOccYkgRV4Q].mp4",
    "videoNum": "29",
    "notebookPath": "Code/day29-sklearn-pipelines/titanic-using-pipeline.ipynb",
    "subtopics": [
      "Sequential workflows",
      "Data leakage prevention",
      "Cross-validation integration"
    ],
    "intuition": "Chains multiple preprocessing steps and a final model estimator into a single, cohesive workflow. When calling `fit()`, it sequentially runs `fit_transform()` on all steps and `fit()` on the estimator. When calling `predict()`, it runs `transform()` on preprocessors and `predict()` on the estimator.",
    "advantages": [
      "Completely prevents data leakage because preprocessing parameters are fit ONLY on the cross-validation/training folds.",
      "Simplifies model deployment: save a single pipeline pickle file, and your server can accept raw inputs.",
      "Enables grid-searching hyperparameters of both the preprocessors and the model together."
    ],
    "disadvantages": [
      "Intermediate data states between steps cannot be easily inspected using standard pandas commands."
    ],
    "bestPractices": [
      "Never do scaling or imputation outside a Pipeline. Group the preprocessor (ColumnTransformer) and model (estimator) inside a final Pipeline object."
    ],
    "code": "from sklearn.pipeline import Pipeline\nfrom sklearn.ensemble import RandomForestClassifier\n\n# Combine preprocessing (ColumnTransformer) + model\nclf = Pipeline(steps=[\n    ('preprocessor', preprocessor),\n    ('classifier', RandomForestClassifier())\n])\n\nclf.fit(X_train, y_train)"
  },
  {
    "id": "log-transformer",
    "name": "Log Transformation",
    "lectureNum": 30,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "30 Function Transformer \uff5c Log Transform \uff5c Reciprocal Transform \uff5c Square Root Transform [cTjj3LE8E90].mp4",
    "videoNum": "30",
    "notebookPath": "Code/day30-function-transformer/day30.ipynb",
    "subtopics": [
      "Right-skewed data",
      "Logarithmic scaling",
      "np.log1p usage",
      "Skewness correction"
    ],
    "intuition": "Applies the mathematical logarithm to a feature: y = log(x) or log(x + 1). This pulls extreme values closer, compressing long right-skewed tails into a normal shape.",
    "advantages": [
      "Highly effective at converting right-skewed distributions into symmetric/normal distributions.",
      "Helps linear models meet the assumption of homoscedasticity (constant variance of errors)."
    ],
    "disadvantages": [
      "Cannot be applied to negative numbers or zero (log(0) is undefined).",
      "Reduces interpretability of the raw values (requires taking the exponent to interpret results)."
    ],
    "bestPractices": [
      "Use `np.log1p(x)` which calculates `log(x + 1)`. This safely handles zero values in your data without returning negative infinity."
    ],
    "code": "import numpy as np\nfrom sklearn.preprocessing import FunctionTransformer\n\n# Log(x + 1) transformer\nlog_transformer = FunctionTransformer(np.log1p)\nX_train_log = log_transformer.fit_transform(X_train[['fare']])"
  },
  {
    "id": "power-transformer",
    "name": "Power Transformers (Box-Cox & Yeo-Johnson)",
    "lectureNum": 31,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "31 Power Transformer \uff5c Box - Cox Transform \uff5c Yeo - Johnson Transform [lV_Z4HbNAx0].mp4",
    "videoNum": "31",
    "notebookPath": "Code/day31-power-transformer/day31.ipynb",
    "subtopics": [
      "Lambda search",
      "Variance stabilization",
      "Normalizing transformations"
    ],
    "intuition": "Applies parameter-based power transformations to stabilize variance and normalize data. Box-Cox works only on positive values; Yeo-Johnson supports zero and negative values.",
    "advantages": [
      "Optimizes the transform parameters (lambda) automatically to force the feature as close to a normal distribution as possible.",
      "Extremely robust for preprocessing features in regression models."
    ],
    "disadvantages": [
      "Computationally slower because it must numerically search for the optimal lambda parameter.",
      "Transforms are complex and difficult to explain or calculate manually."
    ],
    "bestPractices": [
      "Use Yeo-Johnson by default, as real-world features often contain zeros or negative values (e.g., profit, temperature). Only use Box-Cox if you have strictly positive data (>0)."
    ],
    "code": "from sklearn.preprocessing import PowerTransformer\n\n# Automatically normalizes positive and negative data using Yeo-Johnson\npt = PowerTransformer(method='yeo-johnson')\nX_train_norm = pt.fit_transform(X_train[['income', 'profit']])"
  },
  {
    "id": "binning-discretization",
    "name": "Binarization & Discretization (Binning)",
    "lectureNum": 32,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "32 Binning and Binarization \uff5c Discretization \uff5c Quantile Binning \uff5c KMeans Binning [kKWsJGKcMvo].mp4",
    "videoNum": "32",
    "notebookPath": "Code/day32-binning-and-binarization/binarization.ipynb",
    "subtopics": [
      "Uniform Binning",
      "Quantile Binning",
      "K-Means Binning",
      "Binarizer",
      "KBinsDiscretizer"
    ],
    "intuition": "Discretization splits continuous features into discrete intervals (bins). It can be uniform (equal width), quantile (equal frequency), or based on K-Means clusters. Binarization thresholds a feature into a binary value (0 or 1) based on a threshold.",
    "advantages": [
      "Handles non-linear relationships in linear models by converting a continuous variable into categorical bins.",
      "Reduces the impact of minor noise and outliers."
    ],
    "disadvantages": [
      "Discards granular quantitative information, converting a scale into blocks.",
      "Bin boundaries are arbitrary and can create edge-case issues."
    ],
    "bestPractices": [
      "Use `KBinsDiscretizer` with `encode='ordinal'` or `encode='onehot'`. Select `strategy='quantile'` if you want bins with an equal number of points, or `strategy='uniform'` for equal-width intervals."
    ],
    "code": "from sklearn.preprocessing import KBinsDiscretizer, Binarizer\n\n# Discretize into 5 bins using K-Means clustering\ndiscretizer = KBinsDiscretizer(n_bins=5, encode='ordinal', strategy='kmeans')\nX_train_bins = discretizer.fit_transform(X_train[['age']])\n\n# Binarize values based on a threshold (e.g. values > 18 become 1)\nbinarizer = Binarizer(threshold=18.0)\nX_train_binary = binarizer.transform(X_train[['age']])"
  },
  {
    "id": "mixed-variables",
    "name": "Handling Mixed Variables",
    "lectureNum": 33,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "33 Handling Mixed Variables \uff5c Feature Engineering [9xiX-I5_LQY].mp4",
    "videoNum": "33",
    "notebookPath": "Code/day33-handling-mixed-variables/Untitled.ipynb",
    "subtopics": [
      "Mixed columns",
      "Alpha-numeric splitting",
      "Custom feature extractors"
    ],
    "intuition": "Mixed variables contain both numbers and string categories in the same column (e.g., Titanic Cabin numbers like 'C123' or Ticket codes). To handle them, you must split them into distinct numerical and categorical features.",
    "advantages": [
      "Recovers valuable hidden features that standard encoders would treat as noisy strings.",
      "Significantly cleans the feature space."
    ],
    "disadvantages": [
      "Requires custom pandas/regex splitting logic because scikit-learn does not have a native mixed-variable splitter."
    ],
    "bestPractices": [
      "Write a custom FunctionTransformer or write a pandas cleaning step in your pipeline. Extract the alphabetical prefix into a categorical column and the numerical suffix into a continuous column."
    ],
    "code": "import pandas as pd\nimport re\n\ndef split_mixed_cabin(df):\n    # Extract letter prefix (Cabin deck)\n    df['cabin_num'] = df['cabin'].str.extract('(\\d+)') # Numerical part\n    df['cabin_cat'] = df['cabin'].str.extract('([a-zA-Z]+)') # Alphabetical part\n    df['cabin_num'] = pd.to_numeric(df['cabin_num'], errors='coerce')\n    return df[['cabin_num', 'cabin_cat']]"
  },
  {
    "id": "datetime-variables",
    "name": "Handling Date & Time Variables",
    "lectureNum": 34,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "34 Handling Date and Time Variables \uff5c Day 34 \uff5c 100 Days of Machine Learning [J73mvgG9fFs].mp4",
    "videoNum": "34",
    "notebookPath": "Code/day34-handling-date-and-time/working-with-dates-and-time.ipynb",
    "subtopics": [
      "Datetime extraction",
      "Cyclical features",
      "Day of week",
      "Elapsed time"
    ],
    "intuition": "Raw datetime strings cannot be parsed by models. Preprocessing extracts descriptive numerical features: Year, Month, Day, Hour, Day of Week, Is Weekend, and elapsed time since an event. For cyclical time variables (e.g. Month 12 -> 1, Hour 23 -> 0), sine/cosine transforms preserve mathematical closeness.",
    "advantages": [
      "Enables models to capture seasonality, weekly patterns, and time-based trends.",
      "Reduces overfitting by replacing absolute datetimes with repeating features."
    ],
    "disadvantages": [
      "Sine/cosine transforms double the number of columns and require additional math."
    ],
    "bestPractices": [
      "For cyclical features (e.g. hour), calculate: `x_sin = sin(2*pi*hour/24)` and `x_cos = cos(2*pi*hour/24)`. This ensures hour 23 and hour 00 are treated as adjacent."
    ],
    "code": "import numpy as np\nimport pandas as pd\n\n# Convert string to datetime\ndf['date'] = pd.to_datetime(df['date_string'])\ndf['year'] = df['date'].dt.year\ndf['month'] = df['date'].dt.month\ndf['day_of_week'] = df['date'].dt.dayofweek\n\n# Cyclical transform for Month (1-12)\ndf['month_sin'] = np.sin(2 * np.pi * df['month'] / 12.0)\ndf['month_cos'] = np.cos(2 * np.pi * df['month'] / 12.0)"
  },
  {
    "id": "cca",
    "name": "Complete Case Analysis (CCA)",
    "lectureNum": 35,
    "category": "imputation",
    "categoryName": "Imputation",
    "videoRef": "35 Handling Missing Data \uff5c Part 1 \uff5c Complete Case Analysis [aUnNWZorGmk].mp4",
    "videoNum": "35",
    "notebookPath": "Code/day35-complete-case-analysis/day35.ipynb",
    "subtopics": [
      "Listwise deletion",
      "Row removal",
      "MCAR assumptions"
    ],
    "intuition": "Simply discarding/dropping any rows that contain missing values in any feature. Also known as listwise deletion.",
    "advantages": [
      "Extremely simple to implement.",
      "No statistical distortion of features because no values are fabricated.",
      "Preserves relationships (covariance/correlation) between features."
    ],
    "disadvantages": [
      "Can result in severe loss of training data (e.g., if 10 features each have 5% randomly missing values, you could lose 40%+ of your dataset).",
      "Introduces bias if the missingness is not Missing Completely at Random (MCAR). If values are missing because of a factor (e.g., high-income people not reporting income), dropping them biases the model."
    ],
    "bestPractices": [
      "Only use CCA when the proportion of missing data in a feature is extremely low (typically < 5%) and the values are verified to be missing completely at random (MCAR)."
    ],
    "code": "# Drop rows with missing values in specific columns\nX_clean = X_train.dropna(subset=['age', 'salary'])"
  },
  {
    "id": "mean-median-imputer",
    "name": "Mean & Median Imputation (SimpleImputer)",
    "lectureNum": 36,
    "category": "imputation",
    "categoryName": "Imputation",
    "videoRef": "36 Handling missing data \uff5c Numerical Data \uff5c Simple Imputer [mCL2xLBDw8M].mp4",
    "videoNum": "36",
    "notebookPath": "Code/day36-imputing-numerical-data/mean-median-imputation.ipynb",
    "subtopics": [
      "Central tendency",
      "Variance distortion",
      "Histogram spikes"
    ],
    "intuition": "Replaces missing values in numerical columns with the mean (for normal distributions) or median (for skewed distributions) of the observed values in that column.",
    "advantages": [
      "Very fast, computationally cheap, and simple.",
      "Easy to put into production (only requires saving a single value per column from training)."
    ],
    "disadvantages": [
      "Distorts the variance of the feature (underestimates variance because many points are filled with the exact same central value).",
      "Creates artificial peaks in the histogram.",
      "Destroys covariance/correlation relationships between the imputed feature and other variables."
    ],
    "bestPractices": [
      "Use Median imputation for skewed columns and Mean imputation for normally distributed columns.",
      "Limit to columns with < 5% missingness. Combine with `add_indicator=True` to flag which entries were originally missing."
    ],
    "code": "from sklearn.impute import SimpleImputer\n\n# Impute median and add indicator column to capture missingness status\nimputer = SimpleImputer(strategy='median', add_indicator=True)\nX_train_imputed = imputer.fit_transform(X_train)"
  },
  {
    "id": "missing-categorical-imputer",
    "name": "Categorical Imputation (SimpleImputer)",
    "lectureNum": 37,
    "category": "imputation",
    "categoryName": "Imputation",
    "videoRef": "37 Handling Missing Categorical Data \uff5c Simple Imputer \uff5c Most Frequent Imputation \uff5c Missing Category Imp [l_Wip8bEDFQ].mp4",
    "videoNum": "37",
    "notebookPath": "Code/day37-handling-missing-categorical-data/frequent-value-imputation.ipynb",
    "subtopics": [
      "Mode imputation",
      "Missing label assignment",
      "Categorical missingness"
    ],
    "intuition": "For categorical columns, missing values are replaced either with the most frequent class (mode) or by creating a brand new category named 'Missing'.",
    "advantages": [
      "Mode Imputation: Simple, does not expand the feature space.",
      "Missing Category Imputation: Treats missingness as a valuable signal, which is critical if data is Missing Not at Random (MNAR) (e.g., people refusing to specify a credit rating)."
    ],
    "disadvantages": [
      "Mode Imputation: Distorts the proportion of categories, artificially inflating the popularity of the mode class.",
      "Missing Category Imputation: Adds a new category, increasing cardinality slightly."
    ],
    "bestPractices": [
      "Use Mode imputation if missingness is very low (<2%). Use 'Missing' category imputation if missingness is higher or if the missingness itself contains predictive pattern."
    ],
    "code": "from sklearn.impute import SimpleImputer\n\n# Impute a new category label 'Missing'\ncat_imputer = SimpleImputer(strategy='constant', fill_value='Missing')\nX_train_cat = cat_imputer.fit_transform(X_train[['city', 'gender']])"
  },
  {
    "id": "missing-indicator",
    "name": "Missing Indicator",
    "lectureNum": 38,
    "category": "imputation",
    "categoryName": "Imputation",
    "videoRef": "38 Missing Indicator \uff5c Random Sample Imputation \uff5c Handling Missing Data Part 4 [Ratcir3p03w].mp4",
    "videoNum": "38",
    "notebookPath": "Code/day38-missing-indicator/automatically-select-imputer-parameters.ipynb",
    "subtopics": [
      "Missingness indicator",
      "Flagging features",
      "Data leakage control"
    ],
    "intuition": "Creates a binary column indicating whether a value was originally missing. For a column with missing values, it adds a helper column where 1 = originally missing, 0 = not missing, and then imputes the original column.",
    "advantages": [
      "Explicitly captures the pattern of missingness, which is valuable if the fact that data is missing carries predictive signal (MNAR).",
      "Natively supported inside SimpleImputer as a boolean flag."
    ],
    "disadvantages": [
      "Doubles the feature space for columns with missing values."
    ],
    "bestPractices": [
      "Always set `add_indicator=True` in your SimpleImputer classes to get the benefits of both imputation and missingness flagging automatically."
    ],
    "code": "from sklearn.impute import SimpleImputer\n\n# Automatically adds binary indicators for columns containing NaNs\nimputer = SimpleImputer(strategy='median', add_indicator=True)\nX_train_imputed = imputer.fit_transform(X_train)"
  },
  {
    "id": "knn-imputer",
    "name": "K-Nearest Neighbors Imputation (KNNImputer)",
    "lectureNum": 39,
    "category": "imputation",
    "categoryName": "Imputation",
    "videoRef": "39 KNN Imputer \uff5c Multivariate Imputation \uff5c Handling Missing Data Part 5 [-fK-xEev2I8].mp4",
    "videoNum": "39",
    "notebookPath": "Code/day39-knn-imputer/day39.ipynb",
    "subtopics": [
      "Distance-based imputation",
      "Multivariate relationships",
      "Scaling dependency"
    ],
    "intuition": "A multivariate method that imputes missing values by identifying the 'k' nearest samples based on non-missing features and averaging their values.",
    "advantages": [
      "Highly accurate because it uses relationships across multiple features to estimate missing values.",
      "Preserves the variance and statistical distributions of data much better than mean/median imputation."
    ],
    "disadvantages": [
      "Extremely slow and computationally expensive during prediction/inference, because it must calculate distances to all training points for every new prediction.",
      "Sensitive to the scale of features. Scaling (StandardScaler) MUST be performed before running KNNImputer."
    ],
    "bestPractices": [
      "Create a Pipeline where you scale the data first, and then run KNNImputer. Set k between 3 and 7. Avoid for large, real-time prediction databases."
    ],
    "code": "from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.impute import KNNImputer\n\n# KNN is distance-based, so StandardScaler must run first!\nimputation_pipeline = Pipeline([\n    ('scaler', StandardScaler()),\n    ('imputer', KNNImputer(n_neighbors=5))\n])\n\nX_train_imputed = imputation_pipeline.fit_transform(X_train)"
  },
  {
    "id": "iterative-imputer",
    "name": "Multivariate Imputation by Chained Equations (MICE / IterativeImputer)",
    "lectureNum": 40,
    "category": "imputation",
    "categoryName": "Imputation",
    "videoRef": "40 Multivariate Imputation by Chained Equations for Missing Value \uff5c MICE Algorithm \uff5c Iterative Imputer [a38ehxv3kyk].mp4",
    "videoNum": "40",
    "notebookPath": "Code/day40-iterative-imputer/step-by-step.ipynb",
    "subtopics": [
      "MICE Algorithm",
      "Sequential regression",
      "Bayesian Ridge estimators"
    ],
    "intuition": "Models each feature with missing values as a function of all other features. It does this in a round-robin (chained) fashion, training regressors sequentially to impute each feature.",
    "advantages": [
      "The gold standard for missing data imputation; captures complex, multivariate relationships.",
      "Preserves covariance, correlations, and variances exceptionally well.",
      "Much faster at prediction time than KNNImputer because it uses pre-trained regression models."
    ],
    "disadvantages": [
      "Requires training multiple internal machine learning models, making the initial fitting phase slow.",
      "Experimental in scikit-learn (requires importing an enabling statement)."
    ],
    "bestPractices": [
      "Use this for datasets with high missingness (>10%) across multiple columns, where relationships between columns are strong. Use `BayesianRidge` as the default estimator."
    ],
    "code": "# IterativeImputer is experimental, must enable it first\nfrom sklearn.experimental import enable_iterative_imputer\nfrom sklearn.impute import IterativeImputer\nfrom sklearn.linear_model import BayesianRidge\n\nimputer = IterativeImputer(estimator=BayesianRidge(), max_iter=10, random_state=0)\nX_train_imputed = imputer.fit_transform(X_train)"
  },
  {
    "id": "what-are-outliers",
    "name": "What are Outliers",
    "lectureNum": 41,
    "category": "outliers",
    "categoryName": "Outliers",
    "videoRef": "041 - What are Outliers | Outliers in Machine Learning \uff5c Day 041 \uff5c 100 Days of Machine Learning [ Lln1PKgGr_M ].mp4",
    "videoNum": "41",
    "notebookPath": "Code/day41-what-are-outliers/day41.ipynb",
    "subtopics": [
      "Standard deviations",
      "Interquartile range",
      "Trimming vs Capping"
    ],
    "intuition": "Intuition for What are Outliers: Identifies and handles extreme data points that deviate significantly from other observations in the distribution.",
    "advantages": [
      "Improves linear model accuracy and stability",
      "Reduces leverage of anomalous observations"
    ],
    "disadvantages": [
      "Can discard real, valuable anomaly data",
      "Capping thresholds can be arbitrary"
    ],
    "bestPractices": [
      "Use IQR method for skewed distributions",
      "Use Z-score method for normally distributed data"
    ],
    "code": "q1 = df['val'].quantile(0.25)\nq3 = df['val'].quantile(0.75)\niqr = q3 - q1\nlower_bound = q1 - 1.5 * iqr\nupper_bound = q3 + 1.5 * iqr\ndf_clean = df[(df['val'] >= lower_bound) & (df['val'] <= upper_bound)]"
  },
  {
    "id": "zscore-outlier",
    "name": "Z-Score Outlier Method",
    "lectureNum": 42,
    "category": "outliers",
    "categoryName": "Outliers",
    "videoRef": "42 Outlier Detection and Removal using Z-score Method \uff5c Handling Outliers Part 2 [OnPE-Z8jtqM].mp4",
    "videoNum": "42",
    "notebookPath": "Code/day42-outlier-removal-using-zscore/day42.ipynb",
    "subtopics": [
      "Standard deviations",
      "Normally distributed outliers",
      "Capping limits"
    ],
    "intuition": "Identifies outliers as values that lie beyond 3 standard deviations from the mean (Z > 3 or Z < -3). Assumes the feature follows a Normal (Gaussian) distribution.",
    "advantages": [
      "Mathematically grounded for normal distributions.",
      "Standard and easy to interpret (marks the extreme 0.3% of data as outliers)."
    ],
    "disadvantages": [
      "Completely unreliable if the data is highly skewed or bimodal, as the mean and standard deviation themselves will be skewed by the outliers."
    ],
    "bestPractices": [
      "Check the skewness and plot a histogram first. Only use this method if the feature has a symmetric, bell-shaped Gaussian distribution. You can either trim (remove rows) or cap (Winsorize) the values."
    ],
    "code": "import numpy as np\n\n# Find limits\nmean = X_train['age'].mean()\nstd = X_train['age'].std()\nupper_limit = mean + 3 * std\nlower_limit = mean - 3 * std\n\n# Capping (Winsorization)\nX_train['age'] = np.clip(X_train['age'], lower_limit, upper_limit)"
  },
  {
    "id": "iqr-outlier",
    "name": "IQR Outlier Method",
    "lectureNum": 43,
    "category": "outliers",
    "categoryName": "Outliers",
    "videoRef": "43 Outlier Detection and Removal using the IQR Method \uff5c Handing Outliers Part 3 [Ccv1-W5ilak].mp4",
    "videoNum": "43",
    "notebookPath": "Code/day43-outlier-removal-using-iqr-method/day43.ipynb",
    "subtopics": [
      "Interquartile Range",
      "Skewed data outliers",
      "Trimming rows"
    ],
    "intuition": "Identifies outliers using quartiles. It calculates the Interquartile Range (IQR = Q3 - Q1) and marks values outside [Q1 - 1.5 * IQR, Q3 + 1.5 * IQR] as outliers.",
    "advantages": [
      "Highly effective for skewed, non-normal distributions.",
      "Robust to outliers because Q1 and Q3 are not pulled by extreme values (unlike mean and standard deviation)."
    ],
    "disadvantages": [
      "The 1.5 multiplier is a heuristic; sometimes it flags normal data points in highly skewed variables as outliers."
    ],
    "bestPractices": [
      "Use this as your default outlier handler for most tabular features (like income, transaction amount, etc.) which are typically right-skewed."
    ],
    "code": "import numpy as np\n\n# Calculate IQR limits\nq1 = X_train['salary'].quantile(0.25)\nq3 = X_train['salary'].quantile(0.75)\niqr = q3 - q1\nlower_fence = q1 - 1.5 * iqr\nupper_fence = q3 + 1.5 * iqr\n\n# Trimming\nX_train_trimmed = X_train[(X_train['salary'] >= lower_fence) & (X_train['salary'] <= upper_fence)]"
  },
  {
    "id": "percentile-outlier",
    "name": "Percentile Method / Winsorization",
    "lectureNum": 44,
    "category": "outliers",
    "categoryName": "Outliers",
    "videoRef": "44 Outlier Detection using the Percentile Method \uff5c Winsorization Technique [bcXA4CqRXvM].mp4",
    "videoNum": "44",
    "notebookPath": "Code/day44-outlier-detection-using-percentiles/day44.ipynb",
    "subtopics": [
      "Percentiles",
      "Quantile boundaries",
      "Winsorization capping"
    ],
    "intuition": "Detects outliers by defining hard percentile thresholds (e.g. 1st and 99th percentiles) and capping or removing values outside this range.",
    "advantages": [
      "Extremely flexible; does not assume any specific statistical distribution.",
      "Guarantees that a fixed percentage of extreme points will be managed."
    ],
    "disadvantages": [
      "Arbitrary thresholds (e.g., choosing 99% vs 99.5% is subjective and depends on manual visual inspection)."
    ],
    "bestPractices": [
      "Winsorization (capping instead of dropping) is generally preferred because it handles the outliers without discarding the rest of the information in that data row."
    ],
    "code": "import numpy as np\n\n# Find percentiles\nlow_limit = X_train['height'].quantile(0.01)\nhigh_limit = X_train['height'].quantile(0.99)\n\n# Capping (Winsorization)\nX_train['height'] = np.clip(X_train['height'], low_limit, high_limit)"
  },
  {
    "id": "feature-construction",
    "name": "Feature Construction & Feature Splitting",
    "lectureNum": 45,
    "category": "transformers",
    "categoryName": "Feature Transformers",
    "videoRef": "45 Feature Construction \uff5c Feature Splitting [ma-h30PoFms].mp4",
    "videoNum": "45",
    "notebookPath": "Code/day45-feature-construction-and-feature-splitting/day45.ipynb",
    "subtopics": [
      "Feature mathematics",
      "String parsing",
      "Titanic Name splitting",
      "Family size construction"
    ],
    "intuition": "Feature construction creates brand new features from existing columns using domain knowledge (e.g. combining SibSp and Parch on Titanic to create FamilySize). Feature splitting breaks apart complex strings (e.g., parsing 'Mr. Jack Dawson' to extract the title 'Mr.').",
    "advantages": [
      "Significantly boosts accuracy by giving models clean, highly-correlated indicators.",
      "Reduces noise and consolidates redundant variables."
    ],
    "disadvantages": [
      "Requires manual domain analysis and custom pandas code (cannot be automated easily)."
    ],
    "bestPractices": [
      "Always construct features that combine overlapping information (like sum of expenses, ratio of transactions, or age brackets). In pipelines, implement these via custom transformers or FunctionTransformers."
    ],
    "code": "import pandas as pd\nfrom sklearn.preprocessing import FunctionTransformer\n\n# Construct FamilySize feature\ndef construct_family_size(df):\n    df['family_size'] = df['sibsp'] + df['parch'] + 1\n    return df[['family_size']]\n\n# Use in scikit-learn\nfamily_transformer = FunctionTransformer(construct_family_size)\nX_train_fam = family_transformer.fit_transform(X_train)"
  },
  {
    "id": "curse-of-dimensionality",
    "name": "Curse of Dimensionality",
    "lectureNum": 46,
    "category": "transformers",
    "categoryName": "Transformers",
    "videoRef": "046 - Curse of Dimensionality \uff5c Day 046 \uff5c 100 Days of Machine Learning [ ToGuhynu-No ].mp4",
    "videoNum": "46",
    "notebookPath": "Code/day46-curse-of-dimensionality/day46.ipynb",
    "subtopics": [
      "Pipelines",
      "FunctionTransformer",
      "PowerTransformer"
    ],
    "intuition": "Intuition for Curse of Dimensionality: Applies mathematical functions (log, square root, Box-Cox) to transform skewed distributions into normal-like curves.",
    "advantages": [
      "Stabilizes variance across features",
      "Reduces skewness for regression assumptions"
    ],
    "disadvantages": [
      "Requires strictly positive values for log/Box-Cox",
      "Makes model inputs less interpretable"
    ],
    "bestPractices": [
      "Check value range before applying log transform",
      "Use Yeo-Johnson transform for negative values"
    ],
    "code": "from sklearn.preprocessing import PowerTransformer\npt = PowerTransformer(method='box-cox')\nX_train_transformed = pt.fit_transform(X_train + 1)"
  },
  {
    "id": "pca",
    "name": "Principal Component Analysis (PCA)",
    "lectureNum": 47,
    "category": "dim-red",
    "categoryName": "Dimensionality Reduction",
    "videoRef": "47 Principle Component Analysis  (PCA) \uff5c Part 1 \uff5c Geometric Intuition [iRbsBi5W0-c].mp4",
    "videoNum": "47",
    "notebookPath": "Code/day47-pca/day47.ipynb",
    "subtopics": [
      "Eigenvectors",
      "Eigenvalues",
      "Variance maximization",
      "Scree plot",
      "Explained variance"
    ],
    "intuition": "An unsupervised technique that projects data onto a lower-dimensional space by finding orthogonal directions (principal components) of maximum variance.",
    "advantages": [
      "Reduces dimensionality, solving the 'curse of dimensionality' and reducing overfitting.",
      "Speeds up training times for models.",
      "Removes multicollinearity because all principal components are orthogonal (uncorrelated)."
    ],
    "disadvantages": [
      "Principal components are linear combinations of features, making them completely uninterpretable in real-world terms.",
      "Can lose important predictive information if the target variable's relationship is aligned with low-variance directions."
    ],
    "bestPractices": [
      "Feature scaling (StandardScaler) is MANDATORY before PCA. If features are on different scales, PCA will be completely dominated by high-magnitude columns.",
      "Use `explained_variance_ratio_` to plot a cumulative variance chart (Scree plot) and select the number of components that retain 90-95% of variance."
    ],
    "code": "from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import Pipeline\n\npca_pipe = Pipeline([\n    ('scaler', StandardScaler()),\n    ('pca', PCA(n_components=0.95)) # Retain 95% of explained variance\n])\n\nX_train_pca = pca_pipe.fit_transform(X_train)"
  },
  {
    "id": "principle-component-analysis-pca",
    "name": "Principle Component Analysis (PCA)",
    "lectureNum": 48,
    "category": "dim-red",
    "categoryName": "Dim Reduction",
    "videoRef": "048 - Principle Component Analysis (PCA) | Part 2 | Problem Formulation and Step by Step Solution \uff5c Day 048 \uff5c 100 Days of Machine Learning [ tXXnxjj2wM4 ].mp4",
    "videoNum": "48",
    "notebookPath": "Code/day48-principle-component-analysis-pca/day48.ipynb",
    "subtopics": [
      "Orthogonal projection",
      "Variance maximization",
      "Principal components"
    ],
    "intuition": "Intuition for Principle Component Analysis (PCA): Projects high-dimensional data onto a lower-dimensional space while retaining the maximum variance in the observations.",
    "advantages": [
      "Reduces storage and computational complexity",
      "Solves multicollinearity in linear models"
    ],
    "disadvantages": [
      "Transformed features are linear combinations (hard to interpret)",
      "Information loss during projection"
    ],
    "bestPractices": [
      "Always standardize features before running PCA",
      "Choose number of components using explained variance ratio"
    ],
    "code": "from sklearn.decomposition import PCA\npca = PCA(n_components=2)\nX_train_pca = pca.fit_transform(X_train_scaled)"
  },
  {
    "id": "principle-component-analysispca",
    "name": "Principle Component Analysis(PCA)",
    "lectureNum": 49,
    "category": "dim-red",
    "categoryName": "Dim Reduction",
    "videoRef": "049 - Principle Component Analysis(PCA) | Part 3 | Code Example and Visualization \uff5c Day 049 \uff5c 100 Days of Machine Learning [ tofVCUDrg4M ].mp4",
    "videoNum": "49",
    "notebookPath": "Code/day49-principle-component-analysispca/day49.ipynb",
    "subtopics": [
      "Orthogonal projection",
      "Variance maximization",
      "Principal components"
    ],
    "intuition": "Intuition for Principle Component Analysis(PCA): Projects high-dimensional data onto a lower-dimensional space while retaining the maximum variance in the observations.",
    "advantages": [
      "Reduces storage and computational complexity",
      "Solves multicollinearity in linear models"
    ],
    "disadvantages": [
      "Transformed features are linear combinations (hard to interpret)",
      "Information loss during projection"
    ],
    "bestPractices": [
      "Always standardize features before running PCA",
      "Choose number of components using explained variance ratio"
    ],
    "code": "from sklearn.decomposition import PCA\npca = PCA(n_components=2)\nX_train_pca = pca.fit_transform(X_train_scaled)"
  },
  {
    "id": "simple-linear-regression",
    "name": "Simple Linear Regression",
    "lectureNum": 50,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "050 - Simple Linear Regression | Code + Intuition | Simplest Explanation in Hindi \uff5c Day 050 \uff5c 100 Days of Machine Learning [ UZPfbG0jNec ].mp4",
    "videoNum": "50",
    "notebookPath": "Code/day50-simple-linear-regression/day50.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Simple Linear Regression: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "simple-lr-math",
    "name": "Simple LR Mathematical Formulation",
    "lectureNum": 51,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "051 - Simple Linear Regression | Mathematical Formulation | Coding from Scratch \uff5c Day 051 \uff5c 100 Days of Machine Learning [ dXHIDLPKdmA ].mp4",
    "videoNum": "51",
    "notebookPath": "Code/day51-simple-lr-math/day51.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Simple LR Mathematical Formulation: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "regression-metrics",
    "name": "Regression Metrics",
    "lectureNum": 52,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "052 - Regression Metrics | MSE, MAE & RMSE | R2 Score & Adjusted R2 Score \uff5c Day 052 \uff5c 100 Days of Machine Learning [ Ti7c-Hz7GSM ].mp4",
    "videoNum": "52",
    "notebookPath": "Code/day52-regression-metrics/day52.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Regression Metrics: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "linear-regression",
    "name": "Linear Regression (Simple & Multiple)",
    "lectureNum": 53,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "53 Multiple Linear Regression \uff5c Geometric Intuition & Code [ashGekqstl8].mp4",
    "videoNum": "53",
    "notebookPath": "Code/day48-simple-linear-regression/day48.ipynb",
    "subtopics": [
      "OLS (Ordinary Least Squares)",
      "Coefficients",
      "Intercept",
      "Residuals minimizing"
    ],
    "intuition": "Fits a linear equation to model the relationship between independent variables X and a continuous target y. It minimizes the sum of squared residuals (OLS method):\n\n    \u0177 = w\u2081x\u2081 + w\u2082x\u2082 + ... + w_n x_n + b\n\nIt attempts to find the hyperplane of best fit in N-dimensional space.",
    "advantages": [
      "Highly interpretable coefficients (tells you the exact direction and impact of each feature).",
      "Very fast to train and predict.",
      "Serves as an excellent simple baseline for regression tasks."
    ],
    "disadvantages": [
      "Assumes relationships are linear.",
      "Highly sensitive to outliers.",
      "Struggles if features are highly collinear (multicollinearity)."
    ],
    "bestPractices": [
      "Check residual plots (errors should be randomly distributed around zero).",
      "Always inspect model coefficient weights for domain sanity checks."
    ],
    "code": "from sklearn.linear_model import LinearRegression\n\nlr = LinearRegression()\nlr.fit(X_train, y_train)\nprint(\"Coefficients:\", lr.coef_)\nprint(\"Intercept:\", lr.intercept_)"
  },
  {
    "id": "multiple-linear-regression",
    "name": "Multiple Linear Regression",
    "lectureNum": 54,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "054 - Multiple Linear Regression | Part 2 | Mathematical Formulation From Scratch \uff5c Day 054 \uff5c 100 Days of Machine Learning [ NU37mF5q8VE ].mp4",
    "videoNum": "54",
    "notebookPath": "Code/day54-multiple-linear-regression/day54.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Multiple Linear Regression: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "multiple-lr-scratch",
    "name": "Multiple LR Code From Scratch",
    "lectureNum": 55,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "055 - Multiple Linear Regression | Part 3 | Code From Scratch \uff5c Day 055 \uff5c 100 Days of Machine Learning [ VmZWXzxmNrE ].mp4",
    "videoNum": "55",
    "notebookPath": "Code/day55-multiple-lr-scratch/day55.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Multiple LR Code From Scratch: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "linear-assumptions",
    "name": "Assumptions of Linear Regression",
    "lectureNum": 56,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "56 What are the main Assumptions of Linear Regression\uff1f \uff5c Top 5 Assumptions of Linear Regression [EmSNAtcHLm8].mp4",
    "videoNum": "56",
    "notebookPath": "",
    "subtopics": [
      "Linearity",
      "Homoscedasticity",
      "Normality of Residuals",
      "No Multicollinearity",
      "No Autocorrelation"
    ],
    "intuition": "For OLS linear regression models to provide reliable coefficients and minimum variance unbiased estimators, 5 statistical assumptions must hold: 1) Linearity (linear relationship), 2) Homoscedasticity (constant variance of error terms), 3) Normality of residuals, 4) No Multicollinearity (features shouldn't be highly correlated), and 5) No Autocorrelation (error terms must be independent).",
    "advantages": [
      "Ensures the statistical validity and unbiased nature of your regression results.",
      "Helps diagnose why a linear model is underperforming."
    ],
    "disadvantages": [
      "Real-world data almost always violates one or more of these assumptions, requiring transformations (e.g. log transform, robust regression)."
    ],
    "bestPractices": [
      "Use Variance Inflation Factor (VIF) to detect multicollinearity (VIF > 5 indicates high correlation). Check QQ plots for normality of residuals."
    ],
    "code": "import statsmodels.api as sm\nfrom statsmodels.stats.outliers_influence import variance_inflation_factor\n\n# 1. Add constant for Statsmodels\nX_constant = sm.add_constant(X_train)\nmodel = sm.OLS(y_train, X_constant).fit()\n\n# 2. Check Multicollinearity (VIF)\nvifs = [variance_inflation_factor(X_constant.values, i) for i in range(X_constant.shape[1])]"
  },
  {
    "id": "gradient-descent",
    "name": "Gradient Descent Variations",
    "lectureNum": 57,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "57 Gradient Descent From Scratch \uff5c End to End Gradient Descent \uff5c Gradient Descent Animation [ORyfPJypKuU].mp4",
    "videoNum": "57",
    "notebookPath": "Code/day51-gradient-descent/gradient_descent_step_by_step.ipynb",
    "subtopics": [
      "Batch GD",
      "Stochastic GD (SGD)",
      "Mini-batch GD",
      "Learning rate",
      "Epochs"
    ],
    "intuition": "An optimization algorithm that minimizes the cost function by iteratively stepping in the opposite direction of the gradient. Batch GD updates weights using the entire dataset (smooth but slow). Stochastic GD (SGD) updates weights after every single row (fast but highly noisy/fluctuating). Mini-batch GD updates weights after small subsets (e.g. 32 or 64 rows), combining speed and stability.",
    "advantages": [
      "Batch GD: Guaranteed to converge to global minimum for convex functions.",
      "SGD: Extremely fast; can escape local minima due to noise.",
      "Mini-batch: Highly efficient, utilizes vectorization in modern GPUs."
    ],
    "disadvantages": [
      "Finding the optimal learning rate (step size) requires tuning. Too large will overshoot; too small will take forever."
    ],
    "bestPractices": [
      "Always standard scale features before running Gradient Descent, otherwise the cost function contour is stretched, causing convergence to take much longer.",
      "Use learning rate decay schedulers."
    ],
    "code": "from sklearn.linear_model import SGDRegressor\n\n# SGDRegressor fits linear models using Stochastic Gradient Descent\nsgd_reg = SGDRegressor(max_iter=1000, tol=1e-3, penalty=None, eta0=0.01)\nsgd_reg.fit(X_train_scaled, y_train)"
  },
  {
    "id": "batch-gradient-descent-with-code-demo",
    "name": "Batch Gradient Descent with Code Demo",
    "lectureNum": 58,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "058 - Batch Gradient Descent with Code Demo | Simple Explanation in Hindi \uff5c Day 058 \uff5c 100 Days of Machine Learning [ Jyo53pAyVAM ].mp4",
    "videoNum": "58",
    "notebookPath": "Code/day58-batch-gradient-descent-with-code-demo/day58.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Batch Gradient Descent with Code Demo: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "stochastic-gradient-descent",
    "name": "Stochastic Gradient Descent",
    "lectureNum": 59,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "059 - Stochastic Gradient Descent \uff5c Day 059 \uff5c 100 Days of Machine Learning [ V7KBAa_gh4c ].mp4",
    "videoNum": "59",
    "notebookPath": "Code/day59-stochastic-gradient-descent/day59.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Stochastic Gradient Descent: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "mini-batch-gradient-descent",
    "name": "Mini-Batch Gradient Descent",
    "lectureNum": 60,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "060 - Mini-Batch Gradient Descent \uff5c Day 060 \uff5c 100 Days of Machine Learning [ _scscQ4HVTY ].mp4",
    "videoNum": "60",
    "notebookPath": "Code/day60-mini-batch-gradient-descent/day60.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Mini-Batch Gradient Descent: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "polynomial-regression",
    "name": "Polynomial Regression",
    "lectureNum": 61,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "61 Polynomial Regression \uff5c Machine Learning [BNWLf3cKdbQ].mp4",
    "videoNum": "61",
    "notebookPath": "Code/day53-polynomial-regression/day53.ipynb",
    "subtopics": [
      "Non-linear curves",
      "PolynomialFeatures",
      "Interaction terms",
      "Overfitting degree"
    ],
    "intuition": "Models non-linear relationships by raising independent features to mathematical powers (e.g. x\u00b2, x\u00b3) and adding interaction terms (x\u2081 \u00d7 x\u2082). The resulting model is still linear with respect to coefficients, allowing standard OLS fitting:\n\n    y = w\u2080 + w\u2081x + w\u2082x\u00b2 + w\u2083x\u00b3 + b",
    "advantages": [
      "Fits complex, curved relationships while keeping the simplicity and speed of linear regression."
    ],
    "disadvantages": [
      "High degrees (degree > 3) overfit extremely fast, especially at the boundaries of data (Runaway boundary predictions)."
    ],
    "bestPractices": [
      "Keep the degree low (usually 2). Combine with regularized models (Ridge/Lasso) to penalize excessive polynomial coefficients."
    ],
    "code": "from sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.pipeline import make_pipeline\n\n# Pipeline raises features to 2nd degree and fits a linear regressor\npoly_model = make_pipeline(PolynomialFeatures(degree=2), LinearRegression())\npoly_model.fit(X_train, y_train)"
  },
  {
    "id": "bias-variance-trade-off",
    "name": "Bias Variance Trade-off",
    "lectureNum": 62,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "062 - Bias Variance Trade-off | Overfitting and Underfitting in Machine Learning \uff5c Day 062 \uff5c 100 Days of Machine Learning [ 74DU02Fyrhk ].mp4",
    "videoNum": "62",
    "notebookPath": "Code/day62-bias-variance-trade-off/day62.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Bias Variance Trade-off: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "ridge-regression",
    "name": "Ridge Regression (L2 Regularization)",
    "lectureNum": 63,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "63 Ridge Regression Part 1 \uff5c Geometric Intuition and Code \uff5c Regularized Linear Models [aEow1QoTLo0].mp4",
    "videoNum": "63",
    "notebookPath": "Code/day55-regularized-linear-models/day55.ipynb",
    "subtopics": [
      "L2 Penalty",
      "Weight shrinkage",
      "Multicollinearity solution",
      "Alpha hyperparameter"
    ],
    "intuition": "Adds a penalty proportional to the sum of squared weights (L2 penalty) to the loss function:\n\n    Loss = OLS_Loss + \u03b1 * \u2211(w_i\u00b2)\n\nThis forces the coefficients to shrink close to zero, reducing model variance (overfitting) while maintaining all features.",
    "advantages": [
      "Excellent at preventing overfitting.",
      "Handles multicollinearity cleanly by distributing weight shrinkage among correlated features."
    ],
    "disadvantages": [
      "Does not perform feature selection (coefficients are shrunk close to zero, but never exactly to zero)."
    ],
    "bestPractices": [
      "Standard scaling is absolutely mandatory before Ridge, otherwise features with larger magnitudes will be penalized unfairly.",
      "Tune the alpha (regularization strength) parameter using cross-validation."
    ],
    "code": "from sklearn.linear_model import Ridge\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(StandardScaler(), Ridge(alpha=10.0))\nmodel.fit(X_train, y_train)"
  },
  {
    "id": "ridge-regression-part-2",
    "name": "Ridge Regression Part 2",
    "lectureNum": 64,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "064 - Ridge Regression Part 2 | Mathematical Formulation & Code from scratch | Regularized Linear Models \uff5c Day 064 \uff5c 100 Days of Machine Learning [ oDlZBQjk_3A ].mp4",
    "videoNum": "64",
    "notebookPath": "Code/day64-ridge-regression-part-2/day64.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Ridge Regression Part 2: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "ridge-regression-part-3",
    "name": "Ridge Regression Part 3",
    "lectureNum": 65,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "065 - Ridge Regression Part 3 | Gradient Descent | Regularized Linear Models \uff5c Day 065 \uff5c 100 Days of Machine Learning [ Fci_wwMp8G8 ].mp4",
    "videoNum": "65",
    "notebookPath": "Code/day65-ridge-regression-part-3/day65.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Ridge Regression Part 3: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "key-points---ridge-regression",
    "name": "Key Points - Ridge Regression",
    "lectureNum": 66,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "066 - 5 Key Points - Ridge Regression | Part 4 | Regularized Linear Models \uff5c Day 066 \uff5c 100 Days of Machine Learning [ 8osKeShYVRQ ].mp4",
    "videoNum": "66",
    "notebookPath": "Code/day66-key-points---ridge-regression/day66.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Key Points - Ridge Regression: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "lasso-regression",
    "name": "Lasso Regression (L1 Regularization)",
    "lectureNum": 67,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "67 Lasso Regression \uff5c Intuition and Code Sample \uff5c Regularized Linear Models [HLF4bFbBgwk].mp4",
    "videoNum": "67",
    "notebookPath": "Code/day56-lasso-regression/day56.ipynb",
    "subtopics": [
      "L1 Penalty",
      "Sparsity creation",
      "Feature selection",
      "Weight zeroing"
    ],
    "intuition": "Adds a penalty proportional to the sum of absolute values of weights (L1 penalty) to the loss function:\n\n    Loss = OLS_Loss + \u03b1 * \u2211(|w_i|)\n\nBecause of the diamond shape of L1 constraint contours, Lasso shrinks unhelpful coefficients to exactly zero, performing automatic feature selection.",
    "advantages": [
      "Creates sparse models, performing automatic feature selection.",
      "Greatly simplifies models by removing unneeded variables."
    ],
    "disadvantages": [
      "If a group of features is highly correlated, Lasso arbitrarily selects one and discards the rest."
    ],
    "bestPractices": [
      "Always scale features first.",
      "Use Lasso when you suspect only a small fraction of features are actually predictive."
    ],
    "code": "from sklearn.linear_model import Lasso\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(StandardScaler(), Lasso(alpha=1.0))\nmodel.fit(X_train, y_train)"
  },
  {
    "id": "why-lasso-regression-creates-sparsity",
    "name": "Why Lasso Regression creates sparsity?",
    "lectureNum": 68,
    "category": "regression",
    "categoryName": "Regression",
    "videoRef": "068 - Why Lasso Regression creates sparsity? \uff5c Day 068 \uff5c 100 Days of Machine Learning [ FN4aZPIAfI4 ].mp4",
    "videoNum": "68",
    "notebookPath": "Code/day68-why-lasso-regression-creates-sparsity/day68.ipynb",
    "subtopics": [
      "Cost function minimization",
      "Gradient update equations",
      "Overfitting regularization"
    ],
    "intuition": "Intuition for Why Lasso Regression creates sparsity?: Models the continuous relationship between input features and target labels by fitting a linear or non-linear curve.",
    "advantages": [
      "Highly interpretable coefficients",
      "Quick training and baseline reference"
    ],
    "disadvantages": [
      "Assumes linear relationships between features",
      "Sensitive to outliers and multicollinearity"
    ],
    "bestPractices": [
      "Add L1/L2 penalties (Ridge/Lasso) to prevent overfitting",
      "Verify assumptions like homoscedasticity and normality"
    ],
    "code": "from sklearn.linear_model import Ridge\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)"
  },
  {
    "id": "elasticnet-regression",
    "name": "ElasticNet Regression",
    "lectureNum": 69,
    "category": "regression",
    "categoryName": "Regression Models",
    "videoRef": "69 ElasticNet Regression \uff5c Intuition and Code Example \uff5c Regularized Linear Models [2g2DBkFhTTY].mp4",
    "videoNum": "69",
    "notebookPath": "Code/day57-elasticnet-regression/day57.ipynb",
    "subtopics": [
      "L1 + L2 hybrid",
      "L1 ratio",
      "Grouping effect"
    ],
    "intuition": "Combines L1 (Lasso) and L2 (Ridge) penalties in a weighted fashion:\n\n    Loss = OLS_Loss + a * L\u2081_Loss + b * L\u2082_Loss\n\nIt allows you to balance weight shrinkage (L2) and sparsity (L1) using the `l1_ratio` parameter.",
    "advantages": [
      "Combines the benefits of both Ridge and Lasso.",
      "Handles groups of highly correlated features cleanly (retains/shrinks the entire group instead of randomly picking one like Lasso)."
    ],
    "disadvantages": [
      "Adds another hyperparameter to tune (`l1_ratio` between 0 and 1)."
    ],
    "bestPractices": [
      "Use when you have a high-dimensional dataset with groups of correlated features. Set `l1_ratio=0.5` as a starting point."
    ],
    "code": "from sklearn.linear_model import ElasticNet\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nmodel = make_pipeline(StandardScaler(), ElasticNet(alpha=1.0, l1_ratio=0.5))\nmodel.fit(X_train, y_train)"
  },
  {
    "id": "logistic-regression",
    "name": "Logistic Regression",
    "lectureNum": 70,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "70 Logistic Regression Part 1 \uff5c Perceptron Trick [XNXzVfItWGY].mp4",
    "videoNum": "70",
    "notebookPath": "Code/day58-logistic-regression/day58.ipynb",
    "subtopics": [
      "Perceptron trick",
      "Sigmoid function",
      "Log Loss",
      "Binary Cross Entropy",
      "Gradient descent scratch"
    ],
    "intuition": "A linear model for binary classification. It fits a linear decision boundary (z = Wx + b) and passes the result through the Sigmoid function to output probability scores:\n\n    \u03c3(z) = 1 / (1 + e^-z)\n\nIt minimizes Binary Cross Entropy / Log Loss using gradient descent.",
    "advantages": [
      "Outputs well-calibrated class probability scores.",
      "Very fast, computationally lightweight, and highly interpretable.",
      "Regularization (L1/L2) is built-in."
    ],
    "disadvantages": [
      "Can only model linear decision boundaries natively.",
      "Struggles with highly complex non-linear relationships."
    ],
    "bestPractices": [
      "Set `class_weight='balanced'` if dealing with class imbalance.",
      "Use `predict_proba()` to evaluate probabilities, allowing you to tune classification thresholds."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\n\nclf = LogisticRegression(penalty='l2', C=1.0, class_weight='balanced')\nclf.fit(X_train, y_train)"
  },
  {
    "id": "logistic-regression-part-2",
    "name": "Logistic Regression Part 2",
    "lectureNum": 71,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "071 - Logistic Regression Part 2 | Perceptron Trick Code \uff5c Day 071 \uff5c 100 Days of Machine Learning [ tLezwPKvPK4 ].mp4",
    "videoNum": "71",
    "notebookPath": "Code/day71-logistic-regression-part-2/day71.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Logistic Regression Part 2: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "logistic-regression-part-3",
    "name": "Logistic Regression Part 3",
    "lectureNum": 72,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "072 - Logistic Regression Part 3 | Sigmoid Function | 100 Days of ML \uff5c Day 072 \uff5c 100 Days of Machine Learning [ ehO0-6i9qD4 ].mp4",
    "videoNum": "72",
    "notebookPath": "Code/day72-logistic-regression-part-3/day72.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Logistic Regression Part 3: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "logistic-regression-part-4",
    "name": "Logistic Regression Part 4",
    "lectureNum": 73,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "073 - Logistic Regression Part 4 | Loss Function | Maximum Likelihood | Binary Cross Entropy \uff5c Day 073 \uff5c 100 Days of Machine Learning [ 6bXOo0sxY5c ].mp4",
    "videoNum": "73",
    "notebookPath": "Code/day73-logistic-regression-part-4/day73.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Logistic Regression Part 4: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "derivative-of-sigmoid-function",
    "name": "Derivative of Sigmoid Function",
    "lectureNum": 74,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "074 - Derivative of Sigmoid Function \uff5c Day 074 \uff5c 100 Days of Machine Learning [ awjXaFR1jOM ].mp4",
    "videoNum": "74",
    "notebookPath": "Code/day74-derivative-of-sigmoid-function/day74.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Derivative of Sigmoid Function: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "logistic-regression-part-5",
    "name": "Logistic Regression Part 5",
    "lectureNum": 75,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "075 - Logistic Regression Part 5 | Gradient Descent & Code From Scratch \uff5c Day 075 \uff5c 100 Days of Machine Learning [ ABrrSwMYWSg ].mp4",
    "videoNum": "75",
    "notebookPath": "Code/day75-logistic-regression-part-5/day75.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Logistic Regression Part 5: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "accuracy-and-confusion-matrix",
    "name": "Accuracy and Confusion Matrix",
    "lectureNum": 76,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "076 - Accuracy and Confusion Matrix | Type 1 and Type 2 Errors | Classification Metrics Part 1 \uff5c Day 076 \uff5c 100 Days of Machine Learning [ c09drtuCS3c ].mp4",
    "videoNum": "76",
    "notebookPath": "Code/day76-accuracy-and-confusion-matrix/day76.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Accuracy and Confusion Matrix: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "precision-recall-and-f1-score",
    "name": "Precision, Recall and F1 Score",
    "lectureNum": 77,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "077 - Precision, Recall and F1 Score | Classification Metrics Part 2 \uff5c Day 077 \uff5c 100 Days of Machine Learning [ iK-kdhJ-7yI ].mp4",
    "videoNum": "77",
    "notebookPath": "Code/day77-precision-recall-and-f1-score/day77.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Precision, Recall and F1 Score: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "roc-curve-in-machine-learning",
    "name": "ROC Curve in Machine Learning",
    "lectureNum": 78,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "078 - ROC Curve in Machine Learning | ROC-AUC in Machine Learning Simplified | CampusX \uff5c Day 078 \uff5c 100 Days of Machine Learning [ gdW6hj9IXaA ].mp4",
    "videoNum": "78",
    "notebookPath": "Code/day78-roc-curve-in-machine-learning/day78.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for ROC Curve in Machine Learning: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "softmax-regression",
    "name": "Softmax Regression (Multinomial Logistic Regression)",
    "lectureNum": 79,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "079 - Softmax Regression \uff5c\uff5c Multinomial Logistic Regression \uff5c\uff5c Logistic Regression Part 6 [Z8noL_0M4tw].mp4",
    "videoNum": "079",
    "notebookPath": "Code/day60-logistic-regression-contd/softmax-demo.ipynb",
    "subtopics": [
      "Multiclass classification",
      "Softmax activation",
      "Logits",
      "Cross Entropy Loss"
    ],
    "intuition": "Extends Logistic Regression to multiclass classification. Instead of a single sigmoid output, it computes separate logits for each class and passes them through the Softmax function to obtain a normalized probability distribution:\n\n    P(y=k|x) = e^(z_k) / \u2211(e^(z_j))",
    "advantages": [
      "Handles multiclass classification natively without needing separate binary models (One-vs-Rest).",
      "Outputs probabilities that sum to exactly 1."
    ],
    "disadvantages": [
      "Decision boundaries between classes remain strictly linear."
    ],
    "bestPractices": [
      "In scikit-learn, `LogisticRegression` automatically uses Softmax (multinomial) if it detects more than two classes in the target variable."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\n\n# Scikit-learn handles multinomial softmax automatically\nmulticlass_clf = LogisticRegression(multi_class='multinomial', solver='lbfgs')\nmulticlass_clf.fit(X_train, y_train)"
  },
  {
    "id": "polynomial-features-in-logistic-regression",
    "name": "Polynomial Features in Logistic Regression",
    "lectureNum": 80,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "080 - Polynomial Features in Logistic Regression | Non Linear Logistic Regression | Logistic Regression 7 \uff5c Day 080 \uff5c 100 Days of Machine Learning [ WnBYW_DX3sM ].mp4",
    "videoNum": "80",
    "notebookPath": "Code/day80-polynomial-features-in-logistic-regression/day80.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Polynomial Features in Logistic Regression: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "logistic-hyperparameters",
    "name": "Logistic Regression Hyperparameters & Polynomials",
    "lectureNum": 81,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "081 - Logistic Regression Hyperparameters \uff5c\uff5c Logistic Regression Part 8 [ay_OcblJasE].mp4",
    "videoNum": "081",
    "notebookPath": "",
    "subtopics": [
      "Solver types",
      "C penalty parameter",
      "Polynomial features in classification"
    ],
    "intuition": "Key hyperparameters in Logistic Regression include `C` (inverse regularization strength, where smaller C means stronger regularization) and the `solver` (e.g. lbfgs, liblinear, saga). Non-linear decision boundaries can be modeled by adding `PolynomialFeatures` before fitting.",
    "advantages": [
      "Enables modeling complex decision boundaries using linear classifiers.",
      "Optimizes training speed and convergence behavior for different dataset sizes."
    ],
    "disadvantages": [
      "Adding polynomial features can explode dimensionality, making the model slow and prone to overfitting."
    ],
    "bestPractices": [
      "Use `solver='liblinear'` for small datasets, and `solver='saga'` for large datasets. GridSearch the `C` parameter across a logarithmic scale (e.g. [0.01, 0.1, 1.0, 10.0])."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.pipeline import make_pipeline\n\n# Non-linear Logistic Regression pipeline\nclf = make_pipeline(\n    PolynomialFeatures(degree=2),\n    LogisticRegression(C=0.1, solver='saga', penalty='l2')\n)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-classifier",
    "name": "Naive Bayes Classifier",
    "lectureNum": 82,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "082 - Naive Bayes Classifier | Part 1 | Conditional Probability \uff5c Day 082 \uff5c 100 Days of Machine Learning [ Ty7knppVo9E ].mp4",
    "videoNum": "82",
    "notebookPath": "Code/day82-naive-bayes-classifier/day82.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes Classifier: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-independent",
    "name": "Naive Bayes: Independent Events",
    "lectureNum": 83,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "083 - Naive Bayes Classifier | Part 2 | Independent Events in Probability \uff5c Day 083 \uff5c 100 Days of Machine Learning [ 0GD480CnrO4 ].mp4",
    "videoNum": "83",
    "notebookPath": "Code/day83-naive-bayes-independent/day83.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes: Independent Events: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-mutually-exclusive",
    "name": "Naive Bayes: Mutually Exclusive",
    "lectureNum": 84,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "084 - Naive Bayes Classifier | Part 3 | Mutually Exclusive Events \uff5c Day 084 \uff5c 100 Days of Machine Learning [ nneTjTYikBE ].mp4",
    "videoNum": "84",
    "notebookPath": "Code/day84-naive-bayes-mutually-exclusive/day84.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes: Mutually Exclusive: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-bayes-theorem",
    "name": "Naive Bayes: Bayes Theorem",
    "lectureNum": 85,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "085 - Naive Bayes Classifier | Part 4 | Bayes Theorem in Probability \uff5c Day 085 \uff5c 100 Days of Machine Learning [ Oqw-v-Z7PuU ].mp4",
    "videoNum": "85",
    "notebookPath": "Code/day85-naive-bayes-bayes-theorem/day85.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes: Bayes Theorem: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-theorem-problems",
    "name": "Naive Bayes: Bayes Problems",
    "lectureNum": 86,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "086 - Naive Bayes Classifier | Part 5 | Problem based upon Bayes Theorem \uff5c Day 086 \uff5c 100 Days of Machine Learning [ aAEHjXDHtbE ].mp4",
    "videoNum": "86",
    "notebookPath": "Code/day86-naive-bayes-theorem-problems/day86.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes: Bayes Problems: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-intuition",
    "name": "Naive Bayes Classifier Intuition",
    "lectureNum": 87,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "087 - Naive Bayes Classifier | Part 6 | Intuition \uff5c Day 087 \uff5c 100 Days of Machine Learning [ ZR1_QtLk_4U ].mp4",
    "videoNum": "87",
    "notebookPath": "Code/day87-naive-bayes-intuition/day87.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes Classifier Intuition: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes",
    "name": "Naive Bayes Classifier",
    "lectureNum": 88,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "088 - Naive Bayes Classifier \uff5c Part 7 \uff5c Mathematics behind Naive Bayes Algorithm [2PVRG45eVrY].mp4",
    "videoNum": "088",
    "notebookPath": "Code/day58-logistic-regression/day58.ipynb",
    "subtopics": [
      "Bayes Theorem",
      "Conditional Independence",
      "GaussianNB",
      "MultinomialNB",
      "BernoulliNB",
      "Laplace Smoothing"
    ],
    "intuition": "A probabilistic classifier based on Bayes' Theorem. It makes the 'naive' assumption that all features are conditionally independent of each other given the class label:\n\n    P(y | x\u2081,...,x_n) \u221d P(y) * \u220f P(x_i | y)\n\nIt handles numerical data (Gaussian distribution assumption) or counts (Multinomial with Laplace smoothing to prevent 0 probabilities).",
    "advantages": [
      "Extremely fast to train and predict.",
      "Performs exceptionally well on high-dimensional text data (spam filtering, sentiment analysis).",
      "Performs well even with limited training data."
    ],
    "disadvantages": [
      "The conditional independence assumption is rarely true in real-world data."
    ],
    "bestPractices": [
      "Use `MultinomialNB` for text word counts (TF-IDF), `BernoulliNB` for binary text representations, and `GaussianNB` for continuous tabular variables."
    ],
    "code": "from sklearn.naive_bayes import MultinomialNB\nfrom sklearn.feature_extraction.text import TfidfVectorizer\nfrom sklearn.pipeline import make_pipeline\n\n# Text classification pipeline\ntext_model = make_pipeline(TfidfVectorizer(), MultinomialNB(alpha=1.0))\ntext_model.fit(X_train_text, y_train)"
  },
  {
    "id": "naive-bayes-code-example",
    "name": "Naive Bayes Simple Code",
    "lectureNum": 89,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "089 - Naive Bayes Classifier | Part 8 | Simple Example Code \uff5c Day 089 \uff5c 100 Days of Machine Learning [ DeeWsqoY4Eo ].mp4",
    "videoNum": "89",
    "notebookPath": "Code/day89-naive-bayes-code-example/day89.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes Simple Code: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "naive-bayes-part-9",
    "name": "Naive Bayes Part 9",
    "lectureNum": 90,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "090 - Naive Bayes Part 9 | Handling Numerical Data \uff5c Day 090 \uff5c 100 Days of Machine Learning [ TCgK2nBJx9o ].mp4",
    "videoNum": "90",
    "notebookPath": "Code/day90-naive-bayes-part-9/day90.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Naive Bayes Part 9: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "knn-classifier",
    "name": "K-Nearest Neighbors (KNN)",
    "lectureNum": 91,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "091 - What is K Nearest Neighbors\uff1f \uff5c KNN Explained in Hindi \uff5c Simple Overview in 1 Video \uff5c CampusX [abnL_GUGub4].mp4",
    "videoNum": "091",
    "notebookPath": "",
    "subtopics": [
      "Euclidean distance",
      "Lazy learning",
      "K hyperparameter selection"
    ],
    "intuition": "A non-parametric, distance-based algorithm. To classify a new point, it searches the feature space for the 'K' closest training instances and assigns the majority class label.",
    "advantages": [
      "Zero training time (lazy learner).",
      "Very simple to understand, and maps complex decision boundaries natively.",
      "No statistical distribution assumptions."
    ],
    "disadvantages": [
      "Inference/prediction is extremely slow on large datasets (must scan and compute distance to all training points).",
      "Highly sensitive to feature scaling and outliers."
    ],
    "bestPractices": [
      "Feature scaling (StandardScaler) is mandatory before KNN. Use odd values of K (e.g. 5) to avoid class vote ties."
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nknn_clf = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\nknn_clf.fit(X_train, y_train)"
  },
  {
    "id": "svm",
    "name": "Support Vector Machines (SVC & SVR)",
    "lectureNum": 92,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "092 - Support Vector Machines \uff5c Geometric Intuition [ugTxMLjLS8M].mp4",
    "videoNum": "092",
    "notebookPath": "",
    "subtopics": [
      "Hard Margin",
      "Soft Margin",
      "Support Vectors",
      "Kernel Trick",
      "RBF Kernel",
      "SVR Epsilon-insensitive tube"
    ],
    "intuition": "Finds the optimal hyperplane that maximizes the margin (distance) between classes. The Kernel Trick projects non-separable data into higher dimensions where it becomes linearly separable. Yes, it performs regression (SVR) by fitting a hyperplane that keeps errors within an \u03b5-insensitive tube.",
    "advantages": [
      "Very effective in high-dimensional spaces.",
      "Robust to overfitting due to regularization margin maximization."
    ],
    "disadvantages": [
      "Slow to train on large datasets (>50,000 samples).",
      "Sensitive to noise and outliers near the margins."
    ],
    "bestPractices": [
      "Standardizing features is mandatory.",
      "Use GridSearch to tune the penalty parameter `C` and RBF kernel parameter `gamma`."
    ],
    "code": "from sklearn.svm import SVC, SVR\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# SVM Classification\nsvc = make_pipeline(StandardScaler(), SVC(kernel='rbf', C=1.0))\nsvc.fit(X_train, y_train)\n\n# SVR Regression - YES, SVM does regression!\nsvr = make_pipeline(StandardScaler(), SVR(kernel='rbf', epsilon=0.1))"
  },
  {
    "id": "mathematics-of-svm",
    "name": "Mathematics of SVM",
    "lectureNum": 93,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "093 - Mathematics of SVM | Support Vector Machines | Hard margin SVM \uff5c Day 093 \uff5c 100 Days of Machine Learning [ yCAlHPDgWtM ].mp4",
    "videoNum": "93",
    "notebookPath": "Code/day93-mathematics-of-svm/day93.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Mathematics of SVM: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "mathematics-of-support-vector-machine",
    "name": "Mathematics of Support Vector Machine",
    "lectureNum": 94,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "094 - Mathematics of Support Vector Machine | Soft Margin SVM \uff5c Day 094 \uff5c 100 Days of Machine Learning [ utqrvIFAE1k ].mp4",
    "videoNum": "94",
    "notebookPath": "Code/day94-mathematics-of-support-vector-machine/day94.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Mathematics of Support Vector Machine: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "kernel-trick-in-svm",
    "name": "Kernel Trick in SVM",
    "lectureNum": 95,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "095 - Kernel Trick in SVM | Geometric Intuition \uff5c Day 095 \uff5c 100 Days of Machine Learning [ egxjT0p7_K8 ].mp4",
    "videoNum": "95",
    "notebookPath": "Code/day95-kernel-trick-in-svm/day95.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for Kernel Trick in SVM: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "svm-kernel-code",
    "name": "SVM Kernel Trick Code Example",
    "lectureNum": 96,
    "category": "classification",
    "categoryName": "Classification",
    "videoRef": "096 - Kernel Trick in SVM | Code Example \uff5c Day 096 \uff5c 100 Days of Machine Learning [ pjvmVMDrzVU ].mp4",
    "videoNum": "96",
    "notebookPath": "Code/day96-svm-kernel-code/day96.ipynb",
    "subtopics": [
      "Probability thresholding",
      "Decision boundaries",
      "Hyperparameter tuning"
    ],
    "intuition": "Intuition for SVM Kernel Trick Code Example: Predicts discrete categorical labels by drawing classification boundaries or calculating conditional probabilities.",
    "advantages": [
      "Extremely versatile and robust baseline classifiers",
      "Clear probabilistic classification outputs"
    ],
    "disadvantages": [
      "Sensitive to class imbalance",
      "Can overfit on noisy data"
    ],
    "bestPractices": [
      "Sweep hyperparameter ranges using cross-validation",
      "Track metrics like F1-score and ROC-AUC on imbalanced datasets"
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nclf = KNeighborsClassifier(n_neighbors=5)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "decision-tree",
    "name": "Decision Trees",
    "lectureNum": 97,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "097 - Decision Trees Geometric Intuition \uff5c Entropy \uff5c Gini impurity \uff5c Information Gain [IZnno-dKgVQ].mp4",
    "videoNum": "097",
    "notebookPath": "",
    "subtopics": [
      "Entropy",
      "Gini Impurity",
      "Information Gain",
      "Pruning",
      "Cost Complexity Pruning"
    ],
    "intuition": "Recursively splits the feature space into orthogonal regions by selecting features that maximize Information Gain (which reduces Gini impurity or Entropy).",
    "advantages": [
      "Highly interpretable (can be visualized as a flowchart).",
      "No feature scaling or outlier removal required.",
      "Handles categorical and numerical columns natively."
    ],
    "disadvantages": [
      "High variance: prone to severe overfitting.",
      "Highly unstable: minor changes in training data create completely different trees."
    ],
    "bestPractices": [
      "Apply pruning using `max_depth`, `min_samples_split`, or `ccp_alpha` (Cost Complexity Pruning) to limit tree size."
    ],
    "code": "from sklearn.tree import DecisionTreeClassifier\n\ndt = DecisionTreeClassifier(max_depth=5, min_samples_leaf=10, random_state=42)\ndt.fit(X_train, y_train)"
  },
  {
    "id": "decision-trees---hyperparameters",
    "name": "Decision Trees - Hyperparameters",
    "lectureNum": 98,
    "category": "trees",
    "categoryName": "Decision Trees",
    "videoRef": "098 - Decision Trees - Hyperparameters | Overfitting and Underfitting in Decision Trees \uff5c Day 098 \uff5c 100 Days of Machine Learning [ mDEV0Iucwz0 ].mp4",
    "videoNum": "98",
    "notebookPath": "Code/day98-decision-trees---hyperparameters/day98.ipynb",
    "subtopics": [
      "Node splitting criteria",
      "Tree pruning methods",
      "Feature splits visualization"
    ],
    "intuition": "Intuition for Decision Trees - Hyperparameters: Recursively splits data features to build a tree structure of decision rules that predict classifications or numeric labels.",
    "advantages": [
      "Requires minimal data preprocessing (no scaling needed)",
      "Handles mixed numerical and categorical types easily"
    ],
    "disadvantages": [
      "High variance - extremely prone to overfitting",
      "Small data changes can drastically alter tree structure"
    ],
    "bestPractices": [
      "Limit max_depth or set min_samples_leaf to prevent overfitting",
      "Visualize using dtreeviz for stakeholder interpretation"
    ],
    "code": "from sklearn.tree import DecisionTreeClassifier\nclf = DecisionTreeClassifier(max_depth=3)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "regression-trees",
    "name": "Regression Trees",
    "lectureNum": 99,
    "category": "trees",
    "categoryName": "Decision Trees",
    "videoRef": "099 - Regression Trees | Decision Trees Part 3 \uff5c Day 099 \uff5c 100 Days of Machine Learning [ RANHxyAvtM4 ].mp4",
    "videoNum": "99",
    "notebookPath": "Code/day99-regression-trees/day99.ipynb",
    "subtopics": [
      "Node splitting criteria",
      "Tree pruning methods",
      "Feature splits visualization"
    ],
    "intuition": "Intuition for Regression Trees: Recursively splits data features to build a tree structure of decision rules that predict classifications or numeric labels.",
    "advantages": [
      "Requires minimal data preprocessing (no scaling needed)",
      "Handles mixed numerical and categorical types easily"
    ],
    "disadvantages": [
      "High variance - extremely prone to overfitting",
      "Small data changes can drastically alter tree structure"
    ],
    "bestPractices": [
      "Limit max_depth or set min_samples_leaf to prevent overfitting",
      "Visualize using dtreeviz for stakeholder interpretation"
    ],
    "code": "from sklearn.tree import DecisionTreeClassifier\nclf = DecisionTreeClassifier(max_depth=3)\nclf.fit(X_train, y_train)"
  },
  {
    "id": "dtreeviz",
    "name": "dtreeviz Visualizations",
    "lectureNum": 100,
    "category": "classification",
    "categoryName": "Classification Models",
    "videoRef": "100 - Awesome Decision Tree Visualization using dtreeviz library [SlMZqfvl5uw].mp4",
    "videoNum": "100",
    "notebookPath": "",
    "subtopics": [
      "Tree plots",
      "Decision boundaries",
      "Leaf node details"
    ],
    "intuition": "A specialized visualization library for decision trees that replaces traditional block diagrams with detailed histograms, scatter plots, and distribution graphs showing exactly how samples are split at each node.",
    "advantages": [
      "Far more intuitive and detailed than scikit-learn's default `plot_tree` function.",
      "Makes decision tree behavior transparent to stakeholders."
    ],
    "disadvantages": [
      "Requires installing external packages (`dtreeviz` and `graphviz`)."
    ],
    "bestPractices": [
      "Use to explain complex model decisions and inspect split quality during debugging."
    ],
    "code": "# Requires: pip install dtreeviz\nimport dtreeviz\n\n# (Assuming model and data are pre-trained)\nviz = dtreeviz.model(dt, \n                     X_train, \n                     y_train,\n                     target_name=\"target\",\n                     feature_names=list(X_train.columns),\n                     class_names=[\"Class0\", \"Class1\"])\nviz.view()"
  },
  {
    "id": "introduction-to-ensemble-learning",
    "name": "Introduction to Ensemble Learning",
    "lectureNum": 101,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "101 - Introduction to Ensemble Learning | Ensemble Techniques in Machine Learning \uff5c Day 101 \uff5c 100 Days of Machine Learning [ bHK1fE_BUms ].mp4",
    "videoNum": "101",
    "notebookPath": "Code/day101-introduction-to-ensemble-learning/day101.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Introduction to Ensemble Learning: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "voting-ensemble-intro",
    "name": "Voting Ensemble: Core Idea",
    "lectureNum": 102,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "102 - Voting Ensemble |  Introduction and Core Idea | Part 1 \uff5c Day 102 \uff5c 100 Days of Machine Learning [ _W1i-c_6rOk ].mp4",
    "videoNum": "102",
    "notebookPath": "Code/day102-voting-ensemble-intro/day102.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Voting Ensemble: Core Idea: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "voting-ensemble",
    "name": "Voting Ensemble",
    "lectureNum": 103,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "103 - Voting Ensemble \uff5c Classification \uff5c Voting Classifier \uff5c Hard Voting Vs Soft Voting \uff5c Part 2 [pGQnNYdPTvY].mp4",
    "videoNum": "103",
    "notebookPath": "Code/day68-stacking-and-blending/stacking.ipynb",
    "subtopics": [
      "Hard Voting",
      "Soft Voting",
      "Model averaging",
      "Heterogeneous ensembles"
    ],
    "intuition": "Combines the predictions of multiple distinct model classes. Hard Voting counts predictions and selects the majority class. Soft Voting averages probability predictions across models, weighting predictions by model confidence.",
    "advantages": [
      "Reduces error by balancing out individual model weaknesses.",
      "Works well when combining models that learn different representations (e.g. SVM + Random Forest)."
    ],
    "disadvantages": [
      "Requires training and running multiple distinct models, increasing computational load."
    ],
    "bestPractices": [
      "Use Soft Voting for models that produce well-calibrated probabilities, as it is generally more accurate than Hard Voting."
    ],
    "code": "from sklearn.ensemble import VotingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.naive_bayes import GaussianNB\n\n# Heterogeneous ensemble\nvoting_clf = VotingClassifier(\n    estimators=[\n        ('lr', LogisticRegression()),\n        ('rf', RandomForestClassifier()),\n        ('gnb', GaussianNB())\n    ],\n    voting='soft' # 'hard' for simple vote, 'soft' for probability average\n)\nvoting_clf.fit(X_train, y_train)"
  },
  {
    "id": "voting-ensemble-regression",
    "name": "Voting Ensemble for Regression",
    "lectureNum": 104,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "104 - Voting Ensemble | Regression | Part 3 \uff5c Day 104 \uff5c 100 Days of Machine Learning [ ut4vh59rGkw ].mp4",
    "videoNum": "104",
    "notebookPath": "Code/day104-voting-ensemble-regression/day104.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Voting Ensemble for Regression: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "bagging",
    "name": "Bagging",
    "lectureNum": 105,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "105 - Bagging | Introduction | Part 1 \uff5c Day 105 \uff5c 100 Days of Machine Learning [ LUiBOAy7x6Y ].mp4",
    "videoNum": "105",
    "notebookPath": "Code/day105-bagging/day105.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Bagging: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "bagging-ensemble",
    "name": "Bagging & Pasting",
    "lectureNum": 106,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "106 - Bagging Ensemble \uff5c Part 2 \uff5c Bagging Classifiers [-1T54G_E-ys].mp4",
    "videoNum": "106",
    "notebookPath": "",
    "subtopics": [
      "Bootstrap aggregating",
      "Pasting (no replacement)",
      "Random Patches",
      "Random Subspaces",
      "Out-of-Bag validation"
    ],
    "intuition": "Bootstrap Aggregating (Bagging) trains multiple models in parallel on random subsets of the data sampled WITH replacement. Pasting samples WITHOUT replacement. Random Subspaces samples random subsets of features; Random Patches samples both rows and features.",
    "advantages": [
      "Significantly reduces model variance (overfitting) without increasing bias.",
      "Parallelizable since estimators are independent."
    ],
    "disadvantages": [
      "Loss of interpretability (ensemble of estimators)."
    ],
    "bestPractices": [
      "Set `bootstrap=True` (Bagging) for variance reduction. Enable `oob_score=True` to get free validation score."
    ],
    "code": "from sklearn.ensemble import BaggingClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\n# Bagging Classifier using Decision Trees\nbag = BaggingClassifier(\n    estimator=DecisionTreeClassifier(),\n    n_estimators=100,\n    max_samples=0.8,    # sample 80% of rows\n    max_features=0.8,   # sample 80% of columns\n    bootstrap=True,     # sample with replacement\n    oob_score=True,\n    random_state=42\n)\nbag.fit(X_train, y_train)"
  },
  {
    "id": "bagging-ensemble-regression",
    "name": "Bagging Ensemble for Regression",
    "lectureNum": 107,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "107 - Bagging Ensemble | Part 3 | Bagging Regressor \uff5c Day 107 \uff5c 100 Days of Machine Learning [ HYVzrETXbkE ].mp4",
    "videoNum": "107",
    "notebookPath": "Code/day107-bagging-ensemble-regression/day107.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Bagging Ensemble for Regression: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "random-forest",
    "name": "Random Forest",
    "lectureNum": 108,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "108 - Introduction to Random Forest \uff5c Intuition behind the Algorithm [bHK1fE_BUms].mp4",
    "videoNum": "108",
    "notebookPath": "Code/day65-random-forest/random_forest_demo.ipynb",
    "subtopics": [
      "Tree Bagging",
      "Feature Bagging",
      "OOB evaluation",
      "Feature Importance"
    ],
    "intuition": "A bagging ensemble of Decision Trees that introduces extra randomness: at each node split, it only searches a random subset of features (typically \u221ad). This decorrelates the trees, allowing their averaged predictions to have lower variance.",
    "advantages": [
      "Highly accurate and robust; requires minimal tuning.",
      "Calculates feature importance natively.",
      "Provides Out-of-Bag (OOB) validation score."
    ],
    "disadvantages": [
      "Black-box model; loses single-tree interpretability.",
      "Slow to predict with large number of trees."
    ],
    "bestPractices": [
      "Use `max_features='sqrt'` for classification, and `max_features=0.3` for regression. Enable `oob_score=True`."
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\n\nrf = RandomForestClassifier(n_estimators=100, max_features='sqrt', oob_score=True, random_state=42)\nrf.fit(X_train, y_train)\nprint(\"OOB Accuracy:\", rf.oob_score_)\nprint(\"Feature Importances:\", rf.feature_importances_)"
  },
  {
    "id": "how-random-forest-performs-so-well-bias-variance-trade-off-in-random-forest",
    "name": "How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest",
    "lectureNum": 109,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "109 - How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest \uff5c Day 109 \uff5c 100 Days of Machine Learning [ jHgG4gjuFAk ].mp4",
    "videoNum": "109",
    "notebookPath": "Code/day109-how-random-forest-performs-so-well-bias-variance-trade-off-in-random-forest/day109.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "bagging-vs-random-forest",
    "name": "Bagging Vs Random Forest",
    "lectureNum": 110,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "110 - Bagging Vs Random Forest | What is the difference between Bagging and Random Forest | Very Important \uff5c Day 110 \uff5c 100 Days of Machine Learning [ l93jRojZMqU ].mp4",
    "videoNum": "110",
    "notebookPath": "Code/day110-bagging-vs-random-forest/day110.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Bagging Vs Random Forest: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "random-forest-hyper-parameters",
    "name": "Random Forest Hyper-parameters",
    "lectureNum": 111,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "111 - Random Forest Hyper-parameters \uff5c Day 111 \uff5c 100 Days of Machine Learning [ WOFVY_wQ9wU ].mp4",
    "videoNum": "111",
    "notebookPath": "Code/day111-random-forest-hyper-parameters/day111.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Random Forest Hyper-parameters: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "hyperparameter-tuning-random-forest-using-gridsearchcv-and-randomizedsearchcv",
    "name": "Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV",
    "lectureNum": 112,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "112 - Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV | Code Example \uff5c Day 112 \uff5c 100 Days of Machine Learning [ 4Im0CT43QxY ].mp4",
    "videoNum": "112",
    "notebookPath": "Code/day112-hyperparameter-tuning-random-forest-using-gridsearchcv-and-randomizedsearchcv/day112.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "oob-score",
    "name": "OOB Score",
    "lectureNum": 113,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "113 - OOB Score | Out of Bag Evaluation in Random Forest | Machine Learning \uff5c Day 113 \uff5c 100 Days of Machine Learning [ tdDhyFoSG94 ].mp4",
    "videoNum": "113",
    "notebookPath": "Code/day113-oob-score/day113.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for OOB Score: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "feature-importance-using-random-forest-and-decision-trees",
    "name": "Feature Importance using Random Forest and Decision Trees",
    "lectureNum": 114,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "114 - Feature Importance using Random Forest and Decision Trees | How is Feature Importance calculated \uff5c Day 114 \uff5c 100 Days of Machine Learning [ R47JAob1xBY ].mp4",
    "videoNum": "114",
    "notebookPath": "Code/day114-feature-importance-using-random-forest-and-decision-trees/day114.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Feature Importance using Random Forest and Decision Trees: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "adaboost",
    "name": "AdaBoost (Adaptive Boosting)",
    "lectureNum": 115,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "115 - How Adaboost Classifier Works\uff1f \uff5c Geometric Intuition [sFKnP0iP0K0].mp4",
    "videoNum": "115",
    "notebookPath": "Code/day66-adaboost/adaboost_demo.ipynb",
    "subtopics": [
      "Sequential boosting",
      "Decision stumps",
      "Sample weights update",
      "Learning rate decay"
    ],
    "intuition": "A sequential boosting algorithm. It trains simple models (usually decision stumps - 1-level decision trees). After each step, it increases the weights of misclassified training samples, forcing the next model to focus on hard samples.",
    "advantages": [
      "Significantly reduces bias.",
      "Hard to overfit when using simple stumps."
    ],
    "disadvantages": [
      "Highly sensitive to noisy data and outliers, as it will repeatedly boost the weights of unclassifiable points."
    ],
    "bestPractices": [
      "Preprocess and remove outliers before running AdaBoost. Keep `learning_rate` low (0.01 to 0.1)."
    ],
    "code": "from sklearn.ensemble import AdaBoostClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\nbase_stump = DecisionTreeClassifier(max_depth=1)\nada = AdaBoostClassifier(estimator=base_stump, n_estimators=50, learning_rate=0.1)\nada.fit(X_train, y_train)"
  },
  {
    "id": "adaboost---a-step-by-step-explanation",
    "name": "AdaBoost - A Step by Step Explanation",
    "lectureNum": 116,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "116 - AdaBoost - A Step by Step Explanation \uff5c Day 116 \uff5c 100 Days of Machine Learning [ RT0t9a3Xnfw ].mp4",
    "videoNum": "116",
    "notebookPath": "Code/day116-adaboost---a-step-by-step-explanation/day116.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for AdaBoost - A Step by Step Explanation: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "adaboost-algorithm",
    "name": "AdaBoost Algorithm",
    "lectureNum": 117,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "117 - AdaBoost Algorithm | Code from Scratch \uff5c Day 117 \uff5c 100 Days of Machine Learning [ a20TaKNsriE ].mp4",
    "videoNum": "117",
    "notebookPath": "Code/day117-adaboost-algorithm/day117.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for AdaBoost Algorithm: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "adaboost-hyperparameters",
    "name": "AdaBoost Hyperparameters",
    "lectureNum": 118,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "118 - AdaBoost Hyperparameters | GridSearchCV in Adaboost \uff5c Day 118 \uff5c 100 Days of Machine Learning [ JmXnztjULnQ ].mp4",
    "videoNum": "118",
    "notebookPath": "Code/day118-adaboost-hyperparameters/day118.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for AdaBoost Hyperparameters: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "bagging-vs-boosting",
    "name": "Bagging Vs Boosting",
    "lectureNum": 119,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "119 - Bagging Vs Boosting | What is the difference between Bagging and Boosting \uff5c Day 119 \uff5c 100 Days of Machine Learning [ 7M5oWXCpDEw ].mp4",
    "videoNum": "119",
    "notebookPath": "Code/day119-bagging-vs-boosting/day119.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Bagging Vs Boosting: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "gradient-boosting",
    "name": "Gradient Boosting (GBM)",
    "lectureNum": 120,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "120 - Gradient Boosting Explained \uff5c How Gradient Boosting Works\uff1f [fbKz7N92mhQ].mp4",
    "videoNum": "120",
    "notebookPath": "Code/gradient-boosting/gradient_boost_step_by_step.ipynb",
    "subtopics": [
      "Pseudo-residuals",
      "Loss minimization",
      "Shrinkage",
      "GBDT"
    ],
    "intuition": "Sequentially builds trees. Unlike AdaBoost, it fits each new tree to predict the pseudo-residuals (errors) of the cumulative model using gradient descent.",
    "advantages": [
      "State-of-the-art predictive accuracy on tabular datasets.",
      "Supports custom loss functions."
    ],
    "disadvantages": [
      "Prone to overfitting if learning rate is too high.",
      "Cannot be parallelized during training."
    ],
    "bestPractices": [
      "Apply early stopping. Keep learning rate small and increase estimators."
    ],
    "code": "from sklearn.ensemble import GradientBoostingClassifier\n\ngbm = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3)\ngbm.fit(X_train, y_train)"
  },
  {
    "id": "gradient-boosting-regression-part-2",
    "name": "Gradient Boosting Regression Part 2",
    "lectureNum": 121,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "121 - Gradient Boosting Regression Part 2 | Mathematics of Gradient Boosting \uff5c Day 121 \uff5c 100 Days of Machine Learning [ nMNiTZm-qY0 ].mp4",
    "videoNum": "121",
    "notebookPath": "Code/day121-gradient-boosting-regression-part-2/day121.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Gradient Boosting Regression Part 2: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "gradient-boosting-for-classification",
    "name": "Gradient Boosting for Classification",
    "lectureNum": 122,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "122 - Gradient Boosting for Classification | Geometric Intuition | CampusX \uff5c Day 122 \uff5c 100 Days of Machine Learning [ 4p5EQtyxSyI ].mp4",
    "videoNum": "122",
    "notebookPath": "Code/day122-gradient-boosting-for-classification/day122.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for Gradient Boosting for Classification: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "xgboost",
    "name": "XGBoost (Extreme Gradient Boosting)",
    "lectureNum": 123,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "123 - Introduction to XGBOOST \uff5c Machine Learning \uff5c CampusX [C6aDw4y8qJ0].mp4",
    "videoNum": "123",
    "notebookPath": "",
    "subtopics": [
      "Regularized Boosting",
      "L1/L2 weights penalty",
      "Sparsity-aware splitting",
      "Parallel tree construction"
    ],
    "intuition": "An optimized implementation of Gradient Boosting. It incorporates L1/L2 regularization directly into the cost function, supports parallel tree building, and handles missing values natively.",
    "advantages": [
      "Extremely fast and accurate.",
      "Handles missing values automatically.",
      "Built-in regularization prevents overfitting."
    ],
    "disadvantages": [
      "Massive hyperparameter space requires tuning."
    ],
    "bestPractices": [
      "Use Optuna for tuning. Set `early_stopping_rounds` using a validation split."
    ],
    "code": "# Requires: pip install xgboost\nfrom xgboost import XGBClassifier\n\nxgb = XGBClassifier(n_estimators=500, learning_rate=0.05, max_depth=5, reg_lambda=1.0, early_stopping_rounds=10)\nxgb.fit(X_train, y_train, eval_set=[(X_val, y_val)], verbose=False)"
  },
  {
    "id": "xgboost-for-regression",
    "name": "XGBoost for Regression",
    "lectureNum": 124,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "124 - XGBoost for Regression | XGBoost Part 2 | CampusX \uff5c Day 124 \uff5c 100 Days of Machine Learning [ gmp2tS2joaA ].mp4",
    "videoNum": "124",
    "notebookPath": "Code/day124-xgboost-for-regression/day124.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for XGBoost for Regression: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "xgboost-for-classification",
    "name": "XGBoost For Classification",
    "lectureNum": 125,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "125 - XGBoost For Classification | How XGBoost works on Classification Problems | CampusX \uff5c Day 125 \uff5c 100 Days of Machine Learning [ mELtxVUNNrw ].mp4",
    "videoNum": "125",
    "notebookPath": "Code/day125-xgboost-for-classification/day125.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for XGBoost For Classification: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "the-maths-behind-xgboost",
    "name": "The Maths Behind XGBoost",
    "lectureNum": 126,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "126 - The Maths Behind XGBoost | Machine Learning | CampusX \uff5c Day 126 \uff5c 100 Days of Machine Learning [ 0Eo-_5bfers ].mp4",
    "videoNum": "126",
    "notebookPath": "Code/day126-the-maths-behind-xgboost/day126.ipynb",
    "subtopics": [
      "Bagging and pasting",
      "Boosting estimators",
      "Stacking meta-models"
    ],
    "intuition": "Intuition for The Maths Behind XGBoost: Combines predictions from multiple base models (weak learners) to construct a stronger, more accurate ensemble predictor.",
    "advantages": [
      "Reduces variance (bagging) and bias (boosting) drastically",
      "Typically achieves state-of-the-art tabular accuracy"
    ],
    "disadvantages": [
      "Computationally expensive to train and serve",
      "Acts as a black-box model (hard to interpret)"
    ],
    "bestPractices": [
      "Set early stopping in XGBoost/GBDT to prevent overfitting",
      "Tune max_features in Random Forest for feature diversity"
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\nrf = RandomForestClassifier(n_estimators=100, random_state=42)\nrf.fit(X_train, y_train)"
  },
  {
    "id": "stacking",
    "name": "Stacking & Blending",
    "lectureNum": 127,
    "category": "ensembles",
    "categoryName": "Ensembles",
    "videoRef": "127 - Stacking and Blending Ensembles [O-aDHBGMqXA].mp4",
    "videoNum": "127",
    "notebookPath": "Code/day68-stacking-and-blending/stacking.ipynb",
    "subtopics": [
      "Meta-learning",
      "Heterogeneous classifiers",
      "Out-of-fold cross validation"
    ],
    "intuition": "Trains heterogeneous base models. A meta-model (usually Logistic Regression) is trained to make final predictions using the cross-validated predictions of the base models as input features.",
    "advantages": [
      "Combines strengths of completely different model types.",
      "Almost always boosts accuracy."
    ],
    "disadvantages": [
      "High complexity and inference latency (must run all base models)."
    ],
    "bestPractices": [
      "Use scikit-learn's `StackingClassifier` to handle out-of-fold generation, preventing target leakage."
    ],
    "code": "from sklearn.ensemble import StackingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.svm import SVC\nfrom sklearn.ensemble import RandomForestClassifier\n\nbase_models = [\n    ('rf', RandomForestClassifier(n_estimators=50)),\n    ('svc', SVC(probability=True))\n]\nstack = StackingClassifier(estimators=base_models, final_estimator=LogisticRegression(), cv=5)\nstack.fit(X_train, y_train)"
  },
  {
    "id": "kmeans",
    "name": "K-Means Clustering",
    "lectureNum": 128,
    "category": "clustering",
    "categoryName": "Clustering",
    "videoRef": "128 - K-Means Clustering Algorithm \uff5c Geometric Intuition \uff5c Clustering \uff5c Unsupervised Learning [5shTLzwAdEc].mp4",
    "videoNum": "128",
    "notebookPath": "Code/kmeans/kmeans.ipynb",
    "subtopics": [
      "Euclidean centroids",
      "Elbow method",
      "Silhouette score",
      "K-Means++ initialization"
    ],
    "intuition": "Partitions data into 'K' clusters. It iteratively assigns points to the nearest cluster centroid (using Euclidean distance) and recalculates centroids as the mean of points in that cluster.",
    "advantages": [
      "Fast and efficient on small to medium datasets."
    ],
    "disadvantages": [
      "Must specify 'K' in advance.",
      "Sensitive to outliers; struggles on non-spherical clusters."
    ],
    "bestPractices": [
      "Always scale features first. Use `init='k-means++'` to choose smart starting centroids."
    ],
    "code": "from sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nkmeans = make_pipeline(StandardScaler(), KMeans(n_clusters=4, init='k-means++'))\nclusters = kmeans.fit_predict(X)"
  },
  {
    "id": "k-means-clustering-algorithm-in-python",
    "name": "K-Means Clustering Algorithm in Python",
    "lectureNum": 129,
    "category": "clustering",
    "categoryName": "Clustering",
    "videoRef": "129 - K-Means Clustering Algorithm in Python | Practical Example | Student Clustering Example | sklearn \uff5c Day 129 \uff5c 100 Days of Machine Learning [ UPvv9SprgVo ].mp4",
    "videoNum": "129",
    "notebookPath": "Code/day129-k-means-clustering-algorithm-in-python/day129.ipynb",
    "subtopics": [
      "Centroid localization",
      "Density thresholds",
      "Silhouette clustering quality"
    ],
    "intuition": "Intuition for K-Means Clustering Algorithm in Python: Groups data points into clusters based on geometric proximity or density distributions without predefined labels.",
    "advantages": [
      "Finds hidden patterns in unlabelled datasets",
      "Useful for customer segmentation and anomaly detection"
    ],
    "disadvantages": [
      "Struggles with high-dimensional spaces (distance metric failure)",
      "Requires manually specifying K (number of clusters) in K-Means"
    ],
    "bestPractices": [
      "Scale features before using distance-based clustering",
      "Use Elbow method and Silhouette score to optimize K"
    ],
    "code": "from sklearn.cluster import KMeans\nkemeans = KMeans(n_clusters=3, random_state=42)\nkemeans.fit(X_scaled)"
  },
  {
    "id": "k-means-clustering-algorithm-from-scratch-in-python",
    "name": "K-Means Clustering Algorithm From Scratch In Python",
    "lectureNum": 130,
    "category": "clustering",
    "categoryName": "Clustering",
    "videoRef": "130 - K-Means Clustering Algorithm From Scratch In Python | ML Algorithms From Scratch \uff5c Day 130 \uff5c 100 Days of Machine Learning [ MFraC1JObUo ].mp4",
    "videoNum": "130",
    "notebookPath": "Code/day130-k-means-clustering-algorithm-from-scratch-in-python/day130.ipynb",
    "subtopics": [
      "Centroid localization",
      "Density thresholds",
      "Silhouette clustering quality"
    ],
    "intuition": "Intuition for K-Means Clustering Algorithm From Scratch In Python: Groups data points into clusters based on geometric proximity or density distributions without predefined labels.",
    "advantages": [
      "Finds hidden patterns in unlabelled datasets",
      "Useful for customer segmentation and anomaly detection"
    ],
    "disadvantages": [
      "Struggles with high-dimensional spaces (distance metric failure)",
      "Requires manually specifying K (number of clusters) in K-Means"
    ],
    "bestPractices": [
      "Scale features before using distance-based clustering",
      "Use Elbow method and Silhouette score to optimize K"
    ],
    "code": "from sklearn.cluster import KMeans\nkemeans = KMeans(n_clusters=3, random_state=42)\nkemeans.fit(X_scaled)"
  },
  {
    "id": "agglomerative-hierarchical-clustering",
    "name": "Agglomerative Hierarchical Clustering",
    "lectureNum": 131,
    "category": "clustering",
    "categoryName": "Clustering",
    "videoRef": "131 - Agglomerative Hierarchical Clustering | Python Code Example \uff5c Day 131 \uff5c 100 Days of Machine Learning [ Ka5i9TVUT-E ].mp4",
    "videoNum": "131",
    "notebookPath": "Code/day131-agglomerative-hierarchical-clustering/day131.ipynb",
    "subtopics": [
      "Centroid localization",
      "Density thresholds",
      "Silhouette clustering quality"
    ],
    "intuition": "Intuition for Agglomerative Hierarchical Clustering: Groups data points into clusters based on geometric proximity or density distributions without predefined labels.",
    "advantages": [
      "Finds hidden patterns in unlabelled datasets",
      "Useful for customer segmentation and anomaly detection"
    ],
    "disadvantages": [
      "Struggles with high-dimensional spaces (distance metric failure)",
      "Requires manually specifying K (number of clusters) in K-Means"
    ],
    "bestPractices": [
      "Scale features before using distance-based clustering",
      "Use Elbow method and Silhouette score to optimize K"
    ],
    "code": "from sklearn.cluster import KMeans\nkemeans = KMeans(n_clusters=3, random_state=42)\nkemeans.fit(X_scaled)"
  },
  {
    "id": "dbscan",
    "name": "DBSCAN Clustering",
    "lectureNum": 132,
    "category": "clustering",
    "categoryName": "Clustering",
    "videoRef": "132 - DBSCAN Clustering Algorithms \uff5c Density Based Clustering \uff5c How DBSCAN Works \uff5c CampusX [1_bLnsNmhCI].mp4",
    "videoNum": "132",
    "notebookPath": "",
    "subtopics": [
      "Density-based clustering",
      "Eps radius",
      "MinSamples",
      "Core points",
      "Border points",
      "Noise detection",
      "K-Distance plot"
    ],
    "intuition": "Groups points based on spatial density. It defines clusters as continuous regions of high density, separated by low-density regions. Points in low-density regions are flagged as noise (-1).",
    "advantages": [
      "No predefined cluster count required.",
      "Finds arbitrary shapes.",
      "Handles noise natively."
    ],
    "disadvantages": [
      "Sensitive to `eps` and `min_samples` hyperparameters.",
      "Struggles with varying density clusters."
    ],
    "bestPractices": [
      "Scale features first. Use a K-Distance plot elbow to set `eps`."
    ],
    "code": "from sklearn.cluster import DBSCAN\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\ndbscan = make_pipeline(StandardScaler(), DBSCAN(eps=0.5, min_samples=5))\nclusters = dbscan.fit_predict(X)"
  },
  {
    "id": "smote",
    "name": "SMOTE (Synthetic Minority Over-sampling)",
    "lectureNum": 133,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "133 - Imbalanced Data in Machine Learning \uff5c Undersampling \uff5c Oversampling \uff5c SMOTE [yh2AKoJCV3k].mp4",
    "videoNum": "133",
    "notebookPath": "",
    "subtopics": [
      "Class Imbalance",
      "Synthetic interpolation",
      "imblearn Pipelines",
      "Over-optimistic evaluation"
    ],
    "intuition": "Addresses class imbalance. For each minority class point, it identifies its nearest minority neighbors, selects one, and interpolates new synthetic data points along the line segment connecting them.",
    "advantages": [
      "Avoids information loss from undersampling.",
      "Reduces overfitting compared to simple duplication."
    ],
    "disadvantages": [
      "Can introduce noise if minority samples are located near the majority boundary."
    ],
    "bestPractices": [
      "ALWAYS run SMOTE ONLY on the training folds. Never apply it to the full dataset before validation/splitting, or you will leak data.",
      "Use `imblearn.pipeline.Pipeline` instead of scikit-learn's Pipeline so that SMOTE is automatically skipped during `predict()`."
    ],
    "code": "# Requires: pip install imbalanced-learn\nfrom imblearn.over_sampling import SMOTE\nfrom imblearn.pipeline import Pipeline\nfrom sklearn.ensemble import RandomForestClassifier\n\n# Pipeline automatically applies SMOTE ONLY during fit(), not predict()\nclf_pipeline = Pipeline(steps=[\n    ('smote', SMOTE(random_state=42)),\n    ('classifier', RandomForestClassifier(random_state=42))\n])\nclf_pipeline.fit(X_train, y_train)"
  },
  {
    "id": "optuna",
    "name": "Bayesian Optimization (Optuna)",
    "lectureNum": 134,
    "category": "advanced",
    "categoryName": "Advanced (SMOTE/Optuna)",
    "videoRef": "134 - Hyperparameter Tuning using Optuna \uff5c Bayesian Optimization using Optuna [E2b3SKMw934].mp4",
    "videoNum": "134",
    "notebookPath": "",
    "subtopics": [
      "Bayesian hyperparameter optimization",
      "Dynamic search spaces",
      "Trial pruning",
      "Objective functions"
    ],
    "intuition": "An next-generation hyperparameter tuning framework. It uses Bayesian optimization to sample parameter spaces efficiently, focusing on regions that are statistically likely to yield better performance.",
    "advantages": [
      "Drastically faster than GridSearch or RandomSearch on large spaces.",
      "Allows defining the search space dynamically inside standard Python control loops (if/else).",
      "Includes state-of-the-art pruning (early stopping of unpromising trials)."
    ],
    "disadvantages": [
      "Requires writing a custom objective function.",
      "External library, not built directly into standard scikit-learn."
    ],
    "bestPractices": [
      "Define clean ranges. Save study results in a database so you can resume interrupted runs. Plot the optimization history using `optuna.visualization`."
    ],
    "code": "# Requires: pip install optuna\nimport optuna\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.model_selection import cross_val_score\n\ndef objective(trial):\n    # Dynamically suggest hyperparameter values\n    n_estimators = trial.suggest_int('n_estimators', 10, 200)\n    max_depth = trial.suggest_int('max_depth', 2, 32)\n    \n    clf = RandomForestClassifier(n_estimators=n_estimators, max_depth=max_depth, random_state=42)\n    score = cross_val_score(clf, X_train, y_train, cv=3).mean()\n    return score\n\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=50)\nprint(f\"Best params: {study.best_params}\")"
  }
];

const SS_MAPPING = {
  11: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg"],
  12: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  13: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  14: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg"],
  15: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  16: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  17: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg"],
  18: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  19: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  20: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  21: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  22: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  23: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg"],
  24: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  25: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg"],
  26: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg"],
  27: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  28: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  29: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg"],
  30: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  31: ["frame_120.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg"],
  32: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_960.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg"],
  33: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  34: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  35: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg"],
  36: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  37: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  38: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  39: ["frame_120.jpg", "frame_240.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg"],
  40: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_960.jpg", "frame_1080.jpg"],
  41: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  42: ["frame_120.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  43: ["frame_120.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  44: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  45: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  46: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  47: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  48: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg"],
  49: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg"],
  50: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  51: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg"],
  52: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg"],
  53: ["frame_120.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg"],
  54: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg"],
  55: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  56: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_840.jpg", "frame_960.jpg"],
  57: ["frame_120.jpg", "frame_360.jpg", "frame_480.jpg", "frame_720.jpg", "frame_840.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg", "frame_3960.jpg", "frame_4200.jpg", "frame_4320.jpg", "frame_4440.jpg", "frame_4560.jpg", "frame_4680.jpg", "frame_4800.jpg", "frame_4920.jpg", "frame_5040.jpg", "frame_5160.jpg", "frame_5280.jpg", "frame_5400.jpg", "frame_5520.jpg", "frame_5640.jpg", "frame_5760.jpg", "frame_5880.jpg", "frame_6000.jpg", "frame_6240.jpg", "frame_6360.jpg", "frame_6600.jpg", "frame_6960.jpg"],
  58: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg", "frame_3600.jpg", "frame_3720.jpg", "frame_3840.jpg"],
  59: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg"],
  60: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg"],
  61: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg"],
  62: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg"],
  63: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg"],
  64: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg"],
  65: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg"],
  66: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  67: ["frame_120.jpg", "frame_240.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg"],
  68: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg"],
  69: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  70: ["frame_120.jpg", "frame_240.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg"],
  71: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  72: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg"],
  73: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg"],
  74: ["frame_120.jpg", "frame_240.jpg"],
  75: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  76: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  77: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg"],
  78: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg", "frame_3600.jpg", "frame_3720.jpg", "frame_3840.jpg", "frame_3960.jpg", "frame_4080.jpg", "frame_4200.jpg"],
  79: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1440.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg"],
  80: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg"],
  81: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  82: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg"],
  83: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg"],
  84: ["frame_21.jpg", "frame_43.jpg", "frame_65.jpg", "frame_86.jpg"],
  85: ["frame_120.jpg", "frame_240.jpg"],
  86: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg"],
  87: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  88: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg"],
  89: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  90: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg"],
  91: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg"],
  92: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  93: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg"],
  94: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  95: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg"],
  96: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  97: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg"],
  98: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg"],
  99: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg"],
  100: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg"],
  101: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  102: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  103: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg"],
  104: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  105: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg"],
  106: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg"],
  107: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  108: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  109: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg"],
  110: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  111: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg"],
  112: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  113: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg"],
  114: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg"],
  115: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  116: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg"],
  117: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg"],
  118: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg"],
  119: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg"],
  120: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  121: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg"],
  122: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg", "frame_3600.jpg", "frame_3720.jpg", "frame_3840.jpg"],
  123: ["frame_120.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_3120.jpg", "frame_3360.jpg", "frame_3480.jpg", "frame_3600.jpg", "frame_3720.jpg", "frame_3840.jpg", "frame_4320.jpg", "frame_4440.jpg", "frame_4560.jpg", "frame_4680.jpg"],
  124: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg"],
  125: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg"],
  126: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3000.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg", "frame_3600.jpg", "frame_3720.jpg", "frame_3840.jpg", "frame_3960.jpg", "frame_4080.jpg", "frame_4200.jpg", "frame_4320.jpg", "frame_4440.jpg", "frame_4560.jpg", "frame_4680.jpg", "frame_4800.jpg", "frame_4920.jpg", "frame_5040.jpg", "frame_5160.jpg", "frame_5280.jpg", "frame_5400.jpg", "frame_5520.jpg", "frame_5640.jpg", "frame_5760.jpg", "frame_5880.jpg", "frame_6000.jpg", "frame_6120.jpg", "frame_6240.jpg", "frame_6360.jpg", "frame_6480.jpg", "frame_6600.jpg", "frame_6720.jpg", "frame_6840.jpg", "frame_6960.jpg"],
  127: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg"],
  128: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg"],
  129: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg"],
  130: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg"],
  131: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg"],
  132: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg"],
  133: ["frame_120.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg"],
  134: ["frame_120.jpg", "frame_240.jpg", "frame_360.jpg", "frame_480.jpg", "frame_600.jpg", "frame_720.jpg", "frame_840.jpg", "frame_960.jpg", "frame_1080.jpg", "frame_1200.jpg", "frame_1320.jpg", "frame_1440.jpg", "frame_1560.jpg", "frame_1680.jpg", "frame_1800.jpg", "frame_1920.jpg", "frame_2040.jpg", "frame_2160.jpg", "frame_2280.jpg", "frame_2400.jpg", "frame_2520.jpg", "frame_2640.jpg", "frame_2760.jpg", "frame_2880.jpg", "frame_3120.jpg", "frame_3240.jpg", "frame_3360.jpg", "frame_3480.jpg"]
};

const ML_WIZARD_NODES = {
  "start": {
    "question": "What primary ML task or pipeline stage are you currently addressing?",
    "tip": "Select the core stage of your Machine Learning workflow.",
    "options": [
      {
        "text": "Data Preprocessing & Feature Engineering",
        "next": "preprocessing"
      },
      {
        "text": "Regression / Continuous Target Prediction",
        "next": "regression"
      },
      {
        "text": "Classification / Categorical Target Prediction",
        "next": "classification"
      },
      {
        "text": "Clustering & Unsupervised Learning",
        "next": "clustering"
      },
      {
        "text": "Pipeline Automation & Hyperparameter Tuning",
        "next": "advanced"
      }
    ]
  },
  "preprocessing": {
    "question": "What specific data preprocessing problem do you need to solve?",
    "tip": "Preprocessing steps ensure data cleanliness and optimal convergence.",
    "options": [
      {
        "text": "Feature Scaling (Standardization / Normalization)",
        "next": "scaling"
      },
      {
        "text": "Categorical Feature Encoding",
        "next": "encoding"
      },
      {
        "text": "Handling Missing Values (Imputation)",
        "next": "imputation"
      },
      {
        "text": "Detecting & Removing Outliers",
        "next": "outliers"
      },
      {
        "text": "Feature Transformations & Skewness Correction",
        "next": "transformers"
      }
    ]
  },
  "scaling": {
    "question": "What are the distributional characteristics of your numerical features?",
    "tip": "Different scalers react differently to outliers and sparse matrices.",
    "options": [
      {
        "text": "Gaussian / Normal distribution without extreme outliers",
        "result": "standard-scaler"
      },
      {
        "text": "Bounded range required [0, 1] or non-Gaussian distribution",
        "result": "min-max-scaler"
      },
      {
        "text": "Dataset contains significant, unremoved extreme outliers",
        "result": "robust-scaler"
      },
      {
        "text": "Sparse matrix (e.g. TF-IDF or One-Hot encoded data)",
        "result": "max-abs-scaler"
      }
    ]
  },
  "encoding": {
    "question": "What type of categorical feature are you converting to numerical values?",
    "tip": "Choose based on category order (ordinal vs nominal) and cardinality.",
    "options": [
      {
        "text": "Ordinal categories with explicit natural order (e.g., Low < Med < High)",
        "result": "ordinal-encoder"
      },
      {
        "text": "Nominal categories without order (< 15 unique values)",
        "result": "one-hot-encoder"
      },
      {
        "text": "High cardinality nominal categories (e.g., ZIP codes, Cities)",
        "result": "target-encoder"
      }
    ]
  },
  "imputation": {
    "question": "What is the pattern and nature of the missing data?",
    "tip": "Check if missingness is completely random (MCAR) or carries predictive signal.",
    "options": [
      {
        "text": "Univariate Numerical data missing completely at random (MCAR)",
        "result": "mean-median-imputer"
      },
      {
        "text": "Categorical missing features",
        "result": "missing-categorical-imputer"
      },
      {
        "text": "Missingness itself carries predictive information (MAR/MNAR)",
        "result": "missing-indicator"
      },
      {
        "text": "Multivariate data with complex correlations across columns",
        "result": "iterative-imputer"
      }
    ]
  },
  "outliers": {
    "question": "How is the feature with suspected outliers distributed?",
    "tip": "Match the detection boundary to the underlying feature distribution.",
    "options": [
      {
        "text": "Symmetric Gaussian / Normally distributed feature",
        "result": "zscore-outlier"
      },
      {
        "text": "Skewed or non-Gaussian feature distribution",
        "result": "iqr-outlier"
      },
      {
        "text": "Strict percentile capping at upper/lower boundaries",
        "result": "percentile-outlier"
      }
    ]
  },
  "transformers": {
    "question": "What distributional transformation does your feature require?",
    "tip": "Transformations help linear and distance models satisfy normality assumptions.",
    "options": [
      {
        "text": "Fix right-skewed feature distribution",
        "result": "log-transformer"
      },
      {
        "text": "Automated power transformation to stabilize variance (Box-Cox / Yeo-Johnson)",
        "result": "power-transformer"
      },
      {
        "text": "Convert continuous feature into discrete bins",
        "result": "binning-discretization"
      }
    ]
  },
  "regression": {
    "question": "What are the main characteristics of your regression task?",
    "tip": "Consider feature relationships, interpretability, and multicollinearity.",
    "options": [
      {
        "text": "Linear relationship, simple interpretability needed",
        "result": "multiple-linear-regression"
      },
      {
        "text": "Non-linear polynomial relationships between features and target",
        "result": "polynomial-regression"
      },
      {
        "text": "Multicollinearity present / need L2 shrinkage",
        "result": "ridge-regression"
      },
      {
        "text": "Need automatic feature selection (L1 penalty)",
        "result": "lasso-regression"
      },
      {
        "text": "Combination of feature selection and correlated feature grouping (L1 + L2)",
        "result": "elasticnet-regression"
      }
    ]
  },
  "classification": {
    "question": "What type of classification problem and dataset complexity do you have?",
    "tip": "Balance interpretability, computational efficiency, and accuracy.",
    "options": [
      {
        "text": "Probabilistic linear baseline for binary/multiclass problems",
        "result": "logistic-regression"
      },
      {
        "text": "Interpretable decision boundary for tabular data",
        "result": "decision-tree"
      },
      {
        "text": "High accuracy, robust ensemble immune to overfitting",
        "result": "random-forest"
      },
      {
        "text": "State-of-the-art competitive gradient boosting on tabular data",
        "result": "xgboost"
      },
      {
        "text": "Fast probabilistic text or categorical classification",
        "result": "naive-bayes"
      }
    ]
  },
  "clustering": {
    "question": "What type of cluster structure do you expect in your data?",
    "tip": "Consider cluster geometry, shape, and presence of spatial noise.",
    "options": [
      {
        "text": "Spherical, well-separated clusters with known count K",
        "result": "kmeans"
      },
      {
        "text": "Arbitrary shape clusters with spatial noise/outliers",
        "result": "dbscan"
      }
    ]
  },
  "advanced": {
    "question": "What advanced pipeline or optimization task do you need?",
    "tip": "Enforce proper cross-validation boundaries and prevent data leakage.",
    "options": [
      {
        "text": "Handle imbalanced class distributions via synthetic sampling",
        "result": "smote"
      },
      {
        "text": "Automate hyperparameter tuning using Bayesian optimization",
        "result": "optuna"
      },
      {
        "text": "Encapsulate preprocessing and estimator into a leak-proof pipeline",
        "result": "pipelines"
      }
    ]
  }
};

const ML_DIAGNOSTIC_DB = {
  "standard-scaler": [
    {
      "q": "Will applying StandardScaler bound all feature values strictly between 0 and 1?",
      "options": [
        {
          "text": "Yes, it forces values into [0, 1]",
          "isTrap": true,
          "feedback": "⚠️ <b>TRAP</b>: StandardScaler centers data to mean 0 and std 1, but values can extend to positive and negative infinity! Use MinMaxScaler for [0, 1] bounds.",
          "severity": "danger"
        },
        {
          "text": "No, values can range from negative to positive infinity",
          "isTrap": false,
          "feedback": "✅ <b>SAFE</b>: Correct! StandardScaler does not cap min/max values. Z-scores depend on feature variance.",
          "severity": "safe"
        }
      ]
    },
    {
      "q": "Should you fit StandardScaler on the combined Train + Test dataset?",
      "options": [
        {
          "text": "Yes, fitting on all data gives better mean/std estimates",
          "isTrap": true,
          "feedback": "⚠️ <b>TRAP (Data Leakage)</b>: Never fit on test data! Always call scaler.fit(X_train) and then scaler.transform(X_test).",
          "severity": "danger"
        },
        {
          "text": "No, fit ONLY on training data",
          "isTrap": false,
          "feedback": "✅ <b>SAFE</b>: Correct! Fitting on test data leaks test distribution information into training.",
          "severity": "safe"
        }
      ]
    }
  ],
  "min-max-scaler": [
    {
      "q": "How does MinMaxScaler behave when extreme unhandled outliers exist?",
      "options": [
        {
          "text": "It safely compresses outliers while keeping in-lier variance intact",
          "isTrap": true,
          "feedback": "⚠️ <b>TRAP</b>: Extreme outliers compress normal in-lier data into a tiny sub-range (e.g. 0.001 to 0.05), destroying variance!",
          "severity": "danger"
        },
        {
          "text": "Outliers crush the variance of normal in-lier data",
          "isTrap": false,
          "feedback": "✅ <b>SAFE</b>: Correct! MinMaxScaler is extremely sensitive to outliers. Use RobustScaler when outliers exist.",
          "severity": "safe"
        }
      ]
    }
  ],
  "one-hot-encoder": [
    {
      "q": "What problem occurs when applying One-Hot Encoding to a linear model without dropping a dummy column?",
      "options": [
        {
          "text": "Dummy Variable Trap (Multicollinearity)",
          "isTrap": false,
          "feedback": "✅ <b>SAFE</b>: Correct! Perfect multicollinearity occurs ( + D_2 + ... + D_k = 1$). Use drop=\"first\".",
          "severity": "safe"
        },
        {
          "text": "Information Loss",
          "isTrap": true,
          "feedback": "⚠️ <b>TRAP</b>: One-Hot Encoding retains all information. The issue in linear models is perfect linear dependency (multicollinearity).",
          "severity": "danger"
        }
      ]
    }
  ],
  "ridge-regression": [
    {
      "q": "Can Ridge Regression (L2 regularization) set feature coefficients exactly to zero?",
      "options": [
        {
          "text": "Yes, it zeroes out irrelevant feature weights",
          "isTrap": true,
          "feedback": "⚠️ <b>TRAP</b>: Ridge shrinks weights toward zero but NEVER sets them exactly to zero. Lasso (L1) performs exact feature selection.",
          "severity": "danger"
        },
        {
          "text": "No, it shrinks weights close to zero but keeps all features",
          "isTrap": false,
          "feedback": "✅ <b>SAFE</b>: Correct! L2 penalty shrinks coefficients continuously without forcing exact zeroes.",
          "severity": "safe"
        }
      ]
    }
  ],
  "random-forest": [
    {
      "q": "Are Random Forests sensitive to un-scaled features (e.g., age vs income)?",
      "options": [
        {
          "text": "Yes, feature scaling is mandatory before training Random Forests",
          "isTrap": true,
          "feedback": "⚠️ <b>TRAP</b>: Tree-based models split features independently based on thresholds. Feature scaling is unnecessary for decision trees and random forests!",
          "severity": "danger"
        },
        {
          "text": "No, decision tree splits are scale-invariant",
          "isTrap": false,
          "feedback": "✅ <b>SAFE</b>: Correct! Splitting criteria (Gini/Entropy) depend on value ordering, not absolute scale.",
          "severity": "safe"
        }
      ]
    }
  ]
};

const ML_GENERAL_DIAGNOSTICS = [
  {
    "q": "Did you split your dataset into Train and Test sets BEFORE performing feature scaling or imputation?",
    "options": [
      {
        "text": "Yes, I split first and fit transformers on train data only",
        "isTrap": false,
        "feedback": "✅ <b>SAFE</b>: Excellent! This guarantees zero data leakage from test into training statistics.",
        "severity": "safe"
      },
      {
        "text": "No, I scaled/imputed the whole dataset before splitting",
        "isTrap": true,
        "feedback": "⚠️ <b>TRAP (Data Leakage)</b>: Computing mean/std or imputing missing values on the full dataset leaks test set distribution into train! Always split first.",
        "severity": "danger"
      }
    ]
  },
  {
    "q": "When training distance-based algorithms (KNN, SVM, K-Means), did you apply feature scaling?",
    "options": [
      {
        "text": "Yes, features are scaled to equal variance/range",
        "isTrap": false,
        "feedback": "✅ <b>SAFE</b>: Correct! Without scaling, features with large numeric ranges (e.g. salary) dominate distance calculations over smaller features (e.g. age).",
        "severity": "safe"
      },
      {
        "text": "No, I used raw unscaled features",
        "isTrap": true,
        "feedback": "⚠️ <b>TRAP</b>: Distance metrics (Euclidean, Manhattan) are heavily biased toward features with larger numeric magnitudes.",
        "severity": "danger"
      }
    ]
  }
];

// Aliases for compatibility
const TECHNIQUES_DB = ML_DB;

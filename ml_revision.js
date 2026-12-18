// Source-backed compact revision cards; transcript-assisted early lectures.
const ML_REVISION_CARDS = {
  "standard-scaler": {
    "summary": "Standardization (Z-Score Normalization) scales features to have a mean of 0 and a standard deviation of 1. It centers the distribution by subtracting the mean and rescales it by dividing by the standard deviation, without changing the shape of the original distribution. This preprocessing step is critical for distance-based models, gradient-descent optimization, and dimensionality reduction techniques.",
    "subtopics": [
      "Centering and Variance Scaling",
      "Z-Score Transformation",
      "Standardization vs. Normalization",
      "Impact of Outliers",
      "Algorithm Sensitivity to Scale"
    ],
    "advantages": [
      "Speeds up gradient descent convergence by balancing updates across parameter dimensions.",
      "Ensures distance-based algorithms (like KNN and K-Means) are not dominated by features on larger scales.",
      "Prevents dimensionality reduction techniques like PCA from being biased toward high-variance features.",
      "Preserves the shape of the original distribution and does not compress the range of values."
    ],
    "disadvantages": [
      "Highly sensitive to outliers, as extreme values heavily skew the calculated mean and standard deviation.",
      "Does not bound values to a specific range (unlike MinMax scaling), which may not suit certain algorithms.",
      "Destroys sparsity in sparse matrices by converting zero values into non-zero values when subtracting the mean."
    ],
    "bestPractices": [
      "Fit the scaler ONLY on the training dataset to prevent data leakage, then transform both training and testing datasets.",
      "Avoid standardizing features for tree-based models (like Decision Trees or Random Forests) as they are scale-invariant.",
      "For sparse matrices, set with_mean=False in StandardScaler to preserve sparsity and save memory.",
      "Consider using RobustScaler instead of StandardScaler if the dataset has significant or influential outliers."
    ],
    "code": "from sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nscaler.fit(X_train)\nX_train_scaled = scaler.transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "keyFormulas": [
      "z_i = (x_i - \\mu) / \\sigma",
      "\\mu = \\frac{1}{n} \\sum_{i=1}^{n} x_i",
      "\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\mu)^2}"
    ],
    "recallQuestions": [
      {
        "question": "Does standardization convert a skewed or non-Gaussian distribution into a Gaussian distribution?",
        "answer": "No. Standardization only shifts and rescales the distribution to have a mean of 0 and standard deviation of 1. It does not change the shape or skewness of the original distribution."
      },
      {
        "question": "Why is it important to fit the scaler only on the training set and not on the entire dataset?",
        "answer": "Fitting on the entire dataset causes data leakage, as statistics (mean and standard deviation) from the test set would influence the scaling process, leading to overly optimistic evaluation results."
      },
      {
        "question": "What is the effect of standardizing a sparse matrix, and how is it handled in scikit-learn?",
        "answer": "Subtracting the mean turns zero elements into non-zero values, destroying the sparsity and increasing memory usage. In scikit-learn, this is resolved by initializing StandardScaler with with_mean=False."
      },
      {
        "question": "Why is feature scaling crucial for PCA (Principal Component Analysis)?",
        "answer": "PCA seeks directions of maximum variance. If features are on different scales, PCA will align with the high-scale features regardless of their relative information, making scaling essential for unbiased dimensionality reduction."
      }
    ],
    "id": "standard-scaler",
    "name": "Standardization (StandardScaler)",
    "lectureNum": 24,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "regression-metrics": {
    "summary": "Regression metrics quantify the performance of regression models by measuring the difference between predicted and actual values. Mean Squared Error (MSE) and Root Mean Squared Error (RMSE) penalize large errors quadratically, making them highly sensitive to outliers, whereas Mean Absolute Error (MAE) penalizes errors linearly and offers robustness. R2 Score measures the proportion of variance explained by the model relative to a mean baseline, while Adjusted R2 adjusts for the number of predictors to prevent artificial score inflation from irrelevant features.",
    "subtopics": [
      "Mean Absolute Error (MAE)",
      "Mean Squared Error (MSE) & Root Mean Squared Error (RMSE)",
      "R2 Score (Coefficient of Determination)",
      "Adjusted R2 Score"
    ],
    "advantages": [
      "MAE is robust to outliers, representing the median error and scaling linearly with error magnitude.",
      "MSE and RMSE are differentiable everywhere, facilitating smooth gradient descent convergence as gradients scale with error size.",
      "R2 Score provides a normalized, scale-independent metric representing the goodness of fit compared to a simple mean baseline.",
      "Adjusted R2 prevents overfitting and false confidence by penalizing the addition of non-predictive variables."
    ],
    "disadvantages": [
      "MSE and RMSE are sensitive to outliers, which can disproportionately bias the model's coefficients.",
      "MAE has a constant gradient magnitude that is non-differentiable at zero, which can cause the model's parameters to oscillate near the minimum.",
      "R2 Score monotonically increases with the addition of any feature, regardless of its actual predictive value.",
      "MSE changes the error unit to squared units, making it less intuitive to interpret directly compared to MAE and RMSE."
    ],
    "bestPractices": [
      "Use MAE when the dataset contains significant noise or outliers that should not bias the model parameters.",
      "Report RMSE instead of MSE to maintain the same unit scale as the target variable for clear business communication.",
      "Always use Adjusted R2 instead of R2 Score when evaluating multi-variable regression models to account for feature-inflation bias."
    ],
    "code": "import numpy as np\nfrom sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score\n\n# Compute standard metrics\nmae = mean_absolute_error(y_test, y_pred)\nmse = mean_squared_error(y_test, y_pred)\nrmse = np.sqrt(mse)\nr2 = r2_score(y_test, y_pred)\n\n# Compute Adjusted R2\nn = len(y_test)\np = X_test.shape[1] # number of predictors\nadj_r2 = 1 - ((1 - r2) * (n - 1) / (n - 1 - p))",
    "keyFormulas": [
      "J_{MAE} = \\frac{1}{n} \\sum_{i=1}^{n} |y_i - \\hat{y}_i|",
      "J_{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2",
      "RMSE = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}",
      "R^2 = 1 - \\frac{\\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2}{\\sum_{i=1}^{n} (y_i - \\bar{y})^2}",
      "R^2_{adj} = 1 - \\frac{(1 - R^2)(n - 1)}{n - k - 1}"
    ],
    "recallQuestions": [
      {
        "question": "Why is MSE more sensitive to outliers than MAE, and what impact does this have on the model?",
        "answer": "MSE squares the error terms, meaning larger errors are penalized quadratically rather than linearly. As a result, a single outlier with a large residual can dominate the cost function and pull the regression line significantly toward it."
      },
      {
        "question": "What is the primary limitation of R2 Score when adding new features, and how does Adjusted R2 resolve it?",
        "answer": "R2 Score never decreases when new features are added, which can artificially make a model seem better. Adjusted R2 penalizes the metric for the number of predictors (k), so it only increases if the new feature improves predictions more than expected by chance."
      },
      {
        "question": "How do the gradient updates of MSE and MAE differ near the minimum during gradient descent?",
        "answer": "The gradient of MSE decreases as the prediction error decreases, allowing the model to naturally slow down and converge smoothly to the minimum. The gradient of MAE has a constant magnitude (proportional to the sign of the error), which can cause the model to oscillate around the minimum."
      }
    ],
    "id": "regression-metrics",
    "name": "Regression Metrics",
    "lectureNum": 52,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "decision-tree": {
    "summary": "Decision Trees are supervised models that recursively split the feature space into orthogonal regions by selecting splits that maximize Information Gain (reducing Entropy or Gini Impurity). Programmatically, a trained tree functions as a nested structure of if-else conditions, making testing computationally cheap at O(log n) time complexity despite training being expensive. To combat their high variance and tendency to overfit, pruning techniques such as Cost Complexity Pruning are used to balance tree complexity against training error.",
    "subtopics": [
      "Entropy",
      "Gini Impurity",
      "Information Gain",
      "Pre-pruning and Post-pruning",
      "Cost Complexity Pruning"
    ],
    "advantages": [
      "Highly interpretable and easy to visualize as a flowchart of nested if-else conditions.",
      "Extremely fast prediction (testing) time complexity of O(log n) once trained.",
      "No feature scaling (normalization) or outlier removal is required.",
      "Handles categorical and numerical columns natively without complex pre-processing."
    ],
    "disadvantages": [
      "High variance: prone to severe overfitting if grown to full depth without pruning.",
      "Highly unstable/fragile: small changes in the training dataset can produce completely different tree structures.",
      "Suboptimal splits: uses a greedy top-down approach that finds local optima rather than a globally optimal tree."
    ],
    "bestPractices": [
      "Apply pruning via hyperparameters like `max_depth`, `min_samples_leaf`, or `ccp_alpha` to control the bias-variance tradeoff.",
      "Use `cost_complexity_pruning_path` to plot the alpha-impurity tradeoff and select the optimal `ccp_alpha` value.",
      "Address class imbalance in classification tasks by setting `class_weight='balanced'` or using resampling.",
      "Avoid one-hot encoding categorical variables with very high cardinality to prevent highly fragmented splits."
    ],
    "code": "from sklearn.tree import DecisionTreeClassifier\n\nclf = DecisionTreeClassifier(max_depth=5, ccp_alpha=0.01, random_state=42)\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "Entropy: E = -\\sum p_i \\log_2(p_i)",
      "Gini Impurity: G = 1 - \\sum p_i^2",
      "Information Gain: IG(T, X) = E(T) - \\sum \\frac{|T_v|}{|T|} E(T_v)",
      "Cost Complexity: R_\\alpha(T) = R(T) + \\alpha |T|"
    ],
    "recallQuestions": [
      {
        "question": "Why are Decision Trees computationally expensive during training but very cheap during testing?",
        "answer": "Training requires iterating through every feature and all possible split thresholds to calculate Information Gain. Testing only requires traversing a series of nested if-else conditions, taking O(log n) time."
      },
      {
        "question": "How does Gini Impurity differ from Entropy in decision trees, and why is it often preferred?",
        "answer": "Gini Impurity measures misclassification probability, while Entropy measures impurity using logarithms. Gini is preferred by default (e.g., in scikit-learn) because it is faster to compute by avoiding log calculations."
      },
      {
        "question": "What role does the ccp_alpha parameter play in Cost Complexity Pruning?",
        "answer": "It penalizes tree complexity by adding alpha times the number of leaf nodes to the impurity cost function. A higher alpha encourages more pruning, producing simpler trees with fewer leaves to combat overfitting."
      }
    ],
    "id": "decision-tree",
    "name": "Decision Trees",
    "lectureNum": 97,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "xgboost-for-regression": {
    "summary": "XGBoost for Regression is a sequential ensemble algorithm that iteratively builds decision trees to correct the residual errors of the previous ensemble. It optimizes a regularized objective function using a second-order Taylor expansion, incorporating both L1/L2 regularization on leaf weights and split complexity parameters. The final continuous prediction is obtained by summing the scaled outputs of all trees in the ensemble.",
    "subtopics": [
      "Additive stage-wise training and residual fitting",
      "First and second-order gradients (Gradients and Hessians)",
      "Similarity Score and Gain calculation",
      "L2 Regularization (lambda) and leaf weight optimization",
      "Split pruning via the minimum loss reduction parameter (gamma)"
    ],
    "advantages": [
      "High predictive accuracy on tabular data due to sequential correction of residuals and second-order optimization.",
      "Built-in L1 and L2 regularization directly in the objective function to prevent overfitting.",
      "Handles missing values natively by finding the best default split direction during training."
    ],
    "disadvantages": [
      "Prone to overfitting on small or noisy datasets if regularization and learning rate are not tuned properly.",
      "Highly complex with many hyperparameters (e.g., eta, max_depth, gamma, subsample) requiring careful tuning.",
      "Acts as a black-box model, making model explanations and direct interpretation difficult without tools like SHAP."
    ],
    "bestPractices": [
      "Use early stopping with a validation set to automatically determine the optimal number of estimators.",
      "Tune the learning rate (learning_rate/eta) and number of estimators (n_estimators) in tandem, lowering eta for better generalization.",
      "Apply row (subsample) and column (colsample_bytree) subsampling to introduce randomness and prevent overfitting.",
      "Leverage reg_lambda and gamma to control leaf weight magnitude and prune unnecessary tree branches."
    ],
    "code": "from xgboost import XGBRegressor\n\nmodel = XGBRegressor(\n    n_estimators=100,\n    learning_rate=0.1,\n    max_depth=3,\n    reg_lambda=1.0,\n    random_state=42\n)\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)",
    "keyFormulas": [
      "Prediction: \\hat{y}_i = \\sum_{k=1}^K \\eta \\cdot f_k(x_i)",
      "Objective at step t: Obj^{(t)} \\approx \\sum_{i=1}^n [g_i f_t(x_i) + 1/2 * h_i f_t(x_i)^2] + \\gamma T + 1/2 * \\lambda \\sum w_j^2",
      "Similarity Score: S = (\\sum g_i)^2 / (\\sum h_i + \\lambda)",
      "Optimal Leaf Weight: w_j^* = - \\sum g_i / (\\sum h_i + \\lambda)",
      "Gain: Gain = 1/2 * [S_L + S_R - S_P] - \\gamma"
    ],
    "recallQuestions": [
      {
        "question": "What is the similarity score formula in XGBoost and how does L2 regularization (lambda) influence it?",
        "answer": "The similarity score is S = (\\sum g_i)^2 / (\\sum h_i + \\lambda). The L2 regularization parameter lambda acts in the denominator, reducing the similarity score and resulting leaf weights, which shrinks the impact of individual leaves to prevent overfitting."
      },
      {
        "question": "How does the parameter gamma control tree pruning in XGBoost?",
        "answer": "Gamma represents the minimum loss reduction required to split a node. In the gain formula: Gain = 1/2 * [S_L + S_R - S_P] - gamma, if the calculated Gain is negative, the split is rejected and the node is pruned."
      },
      {
        "question": "Why is feature scaling unnecessary when training an XGBoost model?",
        "answer": "XGBoost is composed of decision trees. Since trees make split decisions based on numeric ordering of values within each individual feature, monotonic transformations like scaling or normalization do not alter the relative ordering or optimal split points."
      }
    ],
    "id": "xgboost-for-regression",
    "name": "XGBoost for Regression",
    "lectureNum": 124,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "smote": {
    "summary": "SMOTE (Synthetic Minority Over-sampling Technique) is a data-level preprocessing method designed to address class imbalance, which is common in critical domains like fraud detection and healthcare. Instead of simply duplicating minority class samples (which causes overfitting), it identifies the nearest minority neighbors for each minority point and interpolates new synthetic samples along the line segments connecting them. This expands the decision region of the minority class, forcing classifiers to learn more generalized boundaries.",
    "subtopics": [
      "Class Imbalance",
      "Synthetic Interpolation",
      "imblearn Pipelines",
      "Data Leakage and Over-optimistic Evaluation",
      "SMOTE-NC for Nominal Features",
      "Class Overlap and Noise Generation"
    ],
    "advantages": [
      "Avoids the information loss associated with under-sampling techniques.",
      "Reduces the risk of overfitting compared to simple random oversampling (duplication) by introducing new, unique feature combinations.",
      "Expands the decision boundary of the minority class, helping the classifier generalize better to unseen test data."
    ],
    "disadvantages": [
      "Can introduce noise and increase class overlap if minority samples are located near the majority boundary.",
      "Suffers from the curse of dimensionality because distance metrics (like KNN) become less reliable in high-dimensional feature spaces.",
      "Does not natively support categorical variables, requiring specialized variants like SMOTE-NC."
    ],
    "bestPractices": [
      "ALWAYS split your dataset into train and test sets BEFORE applying SMOTE to prevent data leakage and over-optimistic evaluation.",
      "Use imblearn's Pipeline instead of scikit-learn's standard Pipeline to automate applying SMOTE exclusively during training folds, leaving validation/test folds untouched.",
      "Consider applying post-SMOTE cleaning techniques (e.g., Tomek Links or Edited Nearest Neighbors) if the dataset has heavy class overlap to prune noisy boundary samples.",
      "Avoid using overall accuracy as the main evaluation metric; focus on minority class precision, recall, and F1-score."
    ],
    "code": "# Requires: pip install imbalanced-learn\nfrom imblearn.over_sampling import SMOTE\nfrom imblearn.pipeline import Pipeline\nfrom sklearn.ensemble import RandomForestClassifier\n\n# Pipeline automatically applies SMOTE ONLY during fit(), not predict()\nclf_pipeline = Pipeline(steps=[\n    ('smote', SMOTE(random_state=42)),\n    ('classifier', RandomForestClassifier(random_state=42))\n])\nclf_pipeline.fit(X_train, y_train)",
    "keyFormulas": [
      "x_{new} = x_i + \\lambda (x_{nn} - x_i), \\quad \\lambda \\in [0, 1]",
      "s_1 = x_1 + \\text{rand}(0, 1) \\times (x_2 - x_1)"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary danger of applying SMOTE to your entire dataset before performing a train-test split?",
        "answer": "It causes data leakage. Synthetic samples generated from test-set minority points will end up in the training set, allowing the model to look ahead at test distribution patterns and resulting in highly over-optimistic evaluation metrics."
      },
      {
        "question": "How does SMOTE interpolate a new synthetic sample from a minority sample?",
        "answer": "It finds the k-nearest minority neighbors of a minority sample, randomly selects one neighbor, and generates a new point along the line segment connecting the two samples using a random scaling factor lambda in [0, 1]."
      },
      {
        "question": "How should SMOTE be adjusted if your dataset contains categorical features?",
        "answer": "Standard SMOTE assumes continuous numerical features to calculate Euclidean distance and interpolate. For categorical variables, you must use SMOTE-NC (Synthetic Minority Over-sampling Technique for Nominal and Continuous), which correctly handles nominal attributes during distance and interpolation calculations."
      },
      {
        "question": "Why is imblearn's Pipeline preferred over scikit-learn's Pipeline when using SMOTE?",
        "answer": "Imblearn's Pipeline is specifically designed to handle samplers. It applies SMOTE only during the fit stage to the training folds and automatically bypasses it during prediction (predict/predict_proba) on test or validation folds, preventing data leakage."
      }
    ],
    "id": "smote",
    "name": "SMOTE (Synthetic Minority Over-sampling)",
    "lectureNum": 133,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "robust-scaler": {
    "summary": "Robust Scaling rescales numerical features using the median and Interquartile Range (IQR) to make scaling resilient to outliers. By subtracting the median and dividing by the IQR, it centers the data at zero and scales the typical spread without being distorted by extreme values. Unlike MinMaxScaler or StandardScaler, the scaled values are not bounded to a strict range, and outliers remain present in the scaled distribution.",
    "subtopics": [
      "Median centering",
      "IQR scaling",
      "Outlier resilience"
    ],
    "advantages": [
      "Outliers do not distort the centering or scaling factors because the median and IQR are robust statistics.",
      "Prevents the majority of data points from being compressed into a tiny range when outliers are present.",
      "Serves as an excellent default scaler when features have significant, unremoved outliers."
    ],
    "disadvantages": [
      "Scaled values are not bounded to a strict range (unlike MinMaxScaler which bounds values to 0 to 1).",
      "Outliers are preserved in the scaled dataset and are not clipped or removed.",
      "Can be suboptimal compared to other scalers if the features are normally distributed and contain no outliers."
    ],
    "bestPractices": [
      "Use RobustScaler when your dataset has outliers that cannot be dropped and you plan to use an outlier-sensitive model.",
      "Always call fit on the training dataset only, then transform both training and test sets to prevent data leakage.",
      "Do not use RobustScaler if downstream algorithms strictly require features to be bounded to a specific range."
    ],
    "code": "from sklearn.preprocessing import RobustScaler\n\nscaler = RobustScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "keyFormulas": [
      "x_scaled = (x - median(X)) / IQR",
      "IQR = Q_3 - Q_1"
    ],
    "recallQuestions": [
      {
        "question": "Why does RobustScaler use the median and IQR instead of the mean and standard deviation?",
        "answer": "Median and IQR are robust statistics that are resistant to outliers, ensuring that extreme values do not distort the scaling factors or compress the normal range of the features."
      },
      {
        "question": "Does RobustScaler remove or clip outliers in the scaled dataset?",
        "answer": "No, RobustScaler does not remove or clip outliers; it simply scales them robustly so they do not distort the scaling of the other features."
      },
      {
        "question": "Why is it important to fit RobustScaler on the training set only, rather than the entire dataset?",
        "answer": "Fitting on the entire dataset before splitting causes data leakage, as the scaler uses median and IQR calculations that incorporate the test set's distribution."
      }
    ],
    "id": "robust-scaler",
    "name": "Robust Scaling (RobustScaler)",
    "lectureNum": 25,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "min-max-scaler": {
    "summary": "Normalization (specifically MinMax Scaling) is a preprocessing technique that linearly transforms numeric features to fit a bounded range, typically [0, 1]. It is a safe default for feature scaling when features do not follow a Gaussian distribution, ensuring all columns share a common scale without altering the original shape of the distribution. Geometrically, this transformation compresses the data cloud to fit within a unit hypercube, preserving the relative spacing and ordering of the original data.",
    "subtopics": [
      "Min-Max range mapping ([0, 1] vs. custom [a, b])",
      "Non-Gaussian distribution scaling",
      "Geometric unit hypercube compression",
      "Mean Normalization and MaxAbsScaling",
      "Data leakage prevention during splitting"
    ],
    "advantages": [
      "Binds values to a strict, predictable range, making it highly suitable for neural networks (e.g., scaling image pixels for CNNs) and distance-based algorithms.",
      "Does not assume any particular distribution shape, making it ideal for non-Gaussian, skewed, or uniform data.",
      "Preserves the relative spacing and exact shape of the original distribution since it is a linear transformation."
    ],
    "disadvantages": [
      "Highly sensitive to outliers, as extreme values will compress normal values into a very narrow range and destroy feature variance.",
      "Destroys sparsity in sparse matrices by shifting zero values, making MaxAbsScaler a better choice for sparse data.",
      "Does not clamp unseen data, meaning test samples with values outside the training range will scale outside the [0, 1] interval."
    ],
    "bestPractices": [
      "Fit the scaler only on the training set and transform both training and test sets to prevent data leakage.",
      "Avoid using MinMaxScaler if the features contain significant, unaddressed outliers; use RobustScaler instead.",
      "Use MaxAbsScaler when dealing with sparse datasets to preserve the zero values.",
      "Apply `inverse_transform` to map predictions or scaled values back to their original units for interpretation."
    ],
    "code": "from sklearn.preprocessing import MinMaxScaler\n\nscaler = MinMaxScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "keyFormulas": [
      "x_scaled = (x - x_min) / (x_max - x_min)",
      "x_scaled_custom = a + (x - x_min) * (b - a) / (x_max - x_min)",
      "x_original = x_scaled * (x_max - x_min) + x_min",
      "x_mean_normalized = (x - x_mean) / (x_max - x_min)",
      "x_max_abs_scaled = x / |x_max|"
    ],
    "recallQuestions": [
      {
        "question": "Why does MinMaxScaler destroy the sparsity of a dataset, and what alternative should be used?",
        "answer": "MinMaxScaler subtracts the minimum value from each feature, which shifts zero values to non-zero values (unless the minimum is zero). To preserve sparsity, MaxAbsScaler should be used instead because it only divides by the maximum absolute value."
      },
      {
        "question": "What happens to scaled outputs if a new test data point has a value greater than the maximum value in the training set?",
        "answer": "Since MinMaxScaler does not clamp values, the formula will produce a scaled output greater than 1 for any test value exceeding the training maximum."
      },
      {
        "question": "Does MinMaxScaler normalize skewed or non-Gaussian features into a normal (bell-curve) distribution?",
        "answer": "No. MinMaxScaler is a linear transformation that only rescales values. It preserves the exact shape and spacing of the original distribution, meaning skewed data remains skewed after scaling."
      }
    ],
    "id": "min-max-scaler",
    "name": "Normalization (MinMaxScaler)",
    "lectureNum": 25,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "max-abs-scaler": {
    "summary": "MaxAbsScaler is a feature scaling technique that rescales each feature by dividing by its maximum absolute value, mapping the data to the range [-1, 1]. Since it does not shift or center the data, it preserves the sign of each value and ensures that all zero entries remain zero. This preservation of zero values makes it the default and recommended scaler for high-dimensional sparse matrices, such as text data processed using TF-IDF.",
    "subtopics": [
      "Maximum absolute value scaling",
      "Preservation of sparse matrix structure",
      "Zero-centering behavior",
      "Sign preservation of data points"
    ],
    "advantages": [
      "Preserves the zero structure of sparse matrices, preventing memory issues and maintaining computational efficiency.",
      "Preserves the original sign of each data point, keeping positive numbers positive and negative numbers negative.",
      "Fast and computationally trivial, requiring only a simple division by the maximum absolute value."
    ],
    "disadvantages": [
      "Highly sensitive to extreme outliers, which can compress inlier data into a very narrow range near zero.",
      "Does not center the data, which may be problematic for downstream algorithms that assume or require zero-centered features (such as PCA)."
    ],
    "bestPractices": [
      "Use MaxAbsScaler specifically for sparse matrices (like text bag-of-words or TF-IDF representations) to preserve their sparse format.",
      "Always fit the scaler on the training set only and then transform both training and test sets to avoid data leakage.",
      "Avoid using MaxAbsScaler if the features contain significant extreme outliers, as it is not robust to them."
    ],
    "code": "from sklearn.preprocessing import MaxAbsScaler\n\nscaler = MaxAbsScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)",
    "keyFormulas": [
      "x'_i = \\frac{x_i}{\\max(|x_1|, |x_2|, \\dots, |x_n|)}",
      "-1 \\le x'_i \\le 1"
    ],
    "recallQuestions": [
      {
        "question": "Why is MaxAbsScaler preferred over MinMaxScaler when scaling sparse matrices?",
        "answer": "MinMaxScaler shifts zero values to non-zero values because it subtracts the minimum value, which destroys the sparsity structure of the matrix. MaxAbsScaler only divides by the maximum absolute value, meaning zeros remain zero, preserving sparsity and computational efficiency."
      },
      {
        "question": "Does MaxAbsScaler center the dataset around zero?",
        "answer": "No, MaxAbsScaler does not subtract the mean or shift the data; it only rescales the magnitude. If the original data was not centered around zero, the scaled data will not be either."
      },
      {
        "question": "How do extreme outliers affect the scaling performance of MaxAbsScaler?",
        "answer": "Since MaxAbsScaler scales the features by dividing by the maximum absolute value, a single extreme outlier will act as a very large divisor, compressing the remaining values into a very narrow range close to zero."
      }
    ],
    "id": "max-abs-scaler",
    "name": "MaxAbs Scaling (MaxAbsScaler)",
    "lectureNum": 25,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "ordinal-encoder": {
    "summary": "Ordinal encoding converts categorical variables with a natural order into integer ranks starting from 0 to preserve their inherent hierarchy. Unlike LabelEncoder which is reserved for target labels (y), OrdinalEncoder is designed for encoding multiple input features (X) in scikit-learn. Explicitly defining the category order is critical, as the default alphabetical sorting can silently corrupt the logical relationship of your features.",
    "subtopics": [
      "Nominal vs Ordinal data",
      "Rank representation and mapping",
      "OrdinalEncoder vs LabelEncoder",
      "Downstream model behavior (tree-based vs linear/distance models)"
    ],
    "advantages": [
      "Preserves the natural, meaningful order and hierarchy of ordinal categories (unlike one-hot encoding).",
      "Keeps the feature space compact by mapping categories to a single numeric column without expanding dimensions.",
      "Particularly effective for tree-based algorithms like decision trees and random forests that naturally split on integer ranks."
    ],
    "disadvantages": [
      "Inappropriate for nominal features where no logical order exists, as it forces a false ranking that misleads the model.",
      "Linear and distance-based models (like SVM or KNN) assume equal interval gaps between encoded integers, which may not reflect real-world rank magnitudes.",
      "Requires manual domain knowledge to define categories explicitly, as alphabetical defaults can silently corrupt the ordering."
    ],
    "bestPractices": [
      "Always explicitly define the hierarchy using the `categories` parameter in `OrdinalEncoder` to avoid incorrect alphabetical default sorting.",
      "Use `OrdinalEncoder` for input features (X) and `LabelEncoder` only for the target variable (y).",
      "Apply `.fit()` and `.transform()` (or `.fit_transform()`) on the training set, and only `.transform()` on the test set to prevent data leakage.",
      "Avoid applying ordinal encoding to nominal columns (e.g., state or colors) to prevent the introduction of artificial hierarchy."
    ],
    "code": "from sklearn.preprocessing import OrdinalEncoder\n\noe = OrdinalEncoder(categories=[['Poor', 'Average', 'Good'], ['School', 'UG', 'PG']])\noe.fit(X_train)\nX_train_encoded = oe.transform(X_train)\nX_test_encoded = oe.transform(X_test)",
    "keyFormulas": [
      "c_1 \\prec c_2 \\prec \\dots \\prec c_k",
      "\\text{OrdinalEncoder}(c_i) = i - 1 \\quad \\text{for } i = 1, 2, \\dots, k"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary difference between OrdinalEncoder and LabelEncoder in scikit-learn?",
        "answer": "OrdinalEncoder is designed to transform multiple categorical input features (X) while preserving their natural order, whereas LabelEncoder is designed to encode a single target variable (y) and does not support multi-column feature arrays."
      },
      {
        "question": "Why should you always explicitly define the `categories` parameter when initializing `OrdinalEncoder`?",
        "answer": "By default, OrdinalEncoder sorts categories alphabetically. If not overridden manually, this alphabetical sorting will break the natural ranking/hierarchy of ordinal data (e.g., mapping 'High School' to 0, 'Postgraduate' to 1, and 'Undergraduate' to 2)."
      },
      {
        "question": "How do linear models and distance-based models (like SVM or KNN) interpret ordinal-encoded features differently than tree-based models?",
        "answer": "Linear and distance-based models assume that the numeric intervals between ranks represent equal magnitudes (e.g., the difference between 0 and 1 is the same as between 1 and 2), which might not be true. Tree-based models process them as ordinal splits and handle these relationships more naturally."
      },
      {
        "question": "What happens if you use ordinal encoding on nominal features such as 'State'?",
        "answer": "It will impose an artificial mathematical order (e.g., Maharashtra < Karnataka) on categories that have no logical hierarchy, which can mislead the machine learning model during training."
      }
    ],
    "id": "ordinal-encoder",
    "name": "Ordinal Encoding (OrdinalEncoder)",
    "lectureNum": 26,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "column-transformer": {
    "summary": "ColumnTransformer is a scikit-learn utility that enables applying column-specific preprocessing steps (such as imputation and encoding) in parallel to distinct subsets of a dataset. Rather than manually splitting, transforming, and concatenating pandas DataFrames, it automates the routing of column subsets through independent estimators and horizontally concatenates the outputs. This creates a clean, unified, and deployment-ready data preparation step within an end-to-end machine learning pipeline.",
    "subtopics": [
      "Parallel preprocessing pipeline",
      "Column subset routing",
      "Passthrough and drop behavior",
      "Feature name extraction"
    ],
    "advantages": [
      "Consolidates feature-specific preprocessing into a single scikit-learn estimator, reducing boilerplate code.",
      "Eliminates the error-prone manual process of splitting, transforming, and concatenating pandas DataFrames.",
      "Ensures deployment readiness by integrating smoothly with downstream estimators inside a scikit-learn Pipeline."
    ],
    "disadvantages": [
      "Outputs a NumPy array by default, which strips all original pandas DataFrame column names and metadata.",
      "Silently drops columns not explicitly specified in the transformers list unless remainder='passthrough' is set."
    ],
    "bestPractices": [
      "Use remainder='passthrough' to prevent columns that do not need transformation from being dropped from the final output.",
      "Ensure column names in the ColumnTransformer match the exact casing of the input DataFrame to prevent KeyError tracebacks.",
      "Call fit_transform only on the training set and transform on the test set to avoid data leakage.",
      "Explicitly define the ordered list of categories in OrdinalEncoder to prevent default alphabetical ordering."
    ],
    "code": "from sklearn.compose import ColumnTransformer\nfrom sklearn.impute import SimpleImputer\nfrom sklearn.preprocessing import OneHotEncoder, OrdinalEncoder\n\ntransformer = ColumnTransformer(transformers=[\n    ('tnf1', SimpleImputer(), ['fever']),\n    ('tnf2', OrdinalEncoder(categories=[['Mild', 'Strong']]), ['cough']),\n    ('tnf3', OneHotEncoder(sparse=False, drop='first'), ['gender', 'city'])\n], remainder='passthrough')\n\nX_train_transformed = transformer.fit_transform(X_train)",
    "keyFormulas": [
      "X_transformed = [ T_1(X[:, C_1]) || T_2(X[:, C_2]) || ... || T_n(X[:, C_n]) ]"
    ],
    "recallQuestions": [
      {
        "question": "What is the default behavior of ColumnTransformer for columns that are not explicitly specified in the transformers list?",
        "answer": "By default, ColumnTransformer drops any column not explicitly listed (remainder='drop'). To keep these columns unchanged in the output, remainder='passthrough' must be set."
      },
      {
        "question": "How does ColumnTransformer combine the outputs of its individual transformers?",
        "answer": "It applies the transformers in parallel on their respective column subsets and then horizontally concatenates (side-by-side) the resulting arrays into a single final array."
      },
      {
        "question": "What common error occurs if column name casing in ColumnTransformer does not match the DataFrame columns, and how is it resolved?",
        "answer": "It results in a KeyError during fit_transform because DataFrame column names are case-sensitive. It is resolved by ensuring all specified column lists exactly match the casing of the DataFrame columns."
      }
    ],
    "id": "column-transformer",
    "name": "Column Transformer (ColumnTransformer)",
    "lectureNum": 28,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "one-hot-encoder": {
    "summary": "One-Hot Encoding converts nominal categorical features into binary indicator columns where a single '1' represents the active category. To prevent the Dummy Variable Trap—where the created columns are perfectly linearly dependent and cause multicollinearity—one category must be dropped, resulting in k-1 columns for k categories. For columns with high cardinality, encoding only the most frequent categories and grouping the rest as 'other' prevents feature dimensionality explosion.",
    "subtopics": [
      "Nominal vs. Ordinal features",
      "Dummy Variable Trap",
      "Multicollinearity",
      "One-Hot Encoding with Top Categories",
      "Sparse Matrix Representation"
    ],
    "advantages": [
      "Prevents models from assuming false ordinal relationships or magnitudes among nominal categories.",
      "Ensures all categories are represented as equally distant from one another in vector space.",
      "Enables linear models to estimate stable coefficients by removing linear dependency through category dropping."
    ],
    "disadvantages": [
      "Creates a high-dimensional, sparse feature space (curse of dimensionality) when features have high cardinality.",
      "Introduces multicollinearity (the Dummy Variable Trap) if all k columns are kept, which destabilizes linear model coefficients.",
      "Can cause failures during model inference if the test set contains unseen categories not present in the training set."
    ],
    "bestPractices": [
      "Set drop='first' in scikit-learn's OneHotEncoder (or drop_first=True in pandas get_dummies) to drop the reference category and resolve the Dummy Variable Trap for linear models.",
      "Use handle_unknown='ignore' when using OneHotEncoder within a pipeline to prevent the model from crashing on unseen categories in the test set.",
      "For high-cardinality columns, identify the most frequent categories (e.g. with a frequency threshold) and group the remaining rare categories into an 'other' category before encoding.",
      "Do not set both drop='first' and handle_unknown='ignore' simultaneously in scikit-learn as they are mutually exclusive options."
    ],
    "code": "from sklearn.preprocessing import OneHotEncoder\n\n# Initialize encoder dropping the first category to avoid multicollinearity\nohe = OneHotEncoder(drop='first', sparse_output=False)\nX_train_new = ohe.fit_transform(X_train[['fuel', 'owner']])\nX_test_new = ohe.transform(X_test[['fuel', 'owner']])",
    "keyFormulas": [
      "\\text{OneHot}(x_i)_m = \\begin{cases} 1 & \\text{if } x_i = c_m \\\\ 0 & \\text{otherwise} \\end{cases}"
    ],
    "recallQuestions": [
      {
        "question": "What is the Dummy Variable Trap and how do we resolve it?",
        "answer": "The Dummy Variable Trap is a state of perfect multicollinearity (linear dependence) that occurs when all k dummy variables representing k categories are kept, as the sum of all columns always equals 1. It is resolved by dropping one category column, using the dropped category as a baseline reference represented by all zeros."
      },
      {
        "question": "Why is multicollinearity problematic for linear regression and logistic regression models?",
        "answer": "Multicollinearity makes model coefficient estimates highly unstable and sensitive to minor changes in the data. Because the features are linearly dependent, the model cannot uniquely determine the coefficient for each feature, leading to high variance in the estimates."
      },
      {
        "question": "How does One-Hot Encoding with top categories resolve high cardinality issues?",
        "answer": "Instead of creating a binary column for every single category (which causes high dimensionality), only the categories whose counts exceed a threshold (e.g., 100) are one-hot encoded, and all other rare categories are grouped into a single 'other' column."
      },
      {
        "question": "Why are drop='first' and handle_unknown='ignore' mutually exclusive in scikit-learn's OneHotEncoder?",
        "answer": "If drop='first' is specified, the first category is dropped and represented by all zeros. If an unknown category is encountered at test time with handle_unknown='ignore', it is also represented by all zeros. This creates ambiguity because an unknown category would be incorrectly treated as the dropped baseline category. Therefore, they cannot be used together."
      }
    ],
    "id": "one-hot-encoder",
    "name": "One-Hot Encoding (OneHotEncoder)",
    "lectureNum": 27,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "log-transformer": {
    "summary": "Log Transformation is a mathematical feature transformation technique used to compress right-skewed distributions by pulling in their long right tails. It reduces skewness to help linear and logistic regression models meet their assumptions of normally distributed features. In practice, np.log1p is used to safely handle zero values, and the transformation is typically applied to specific columns in scikit-learn using a ColumnTransformer wrapping a FunctionTransformer.",
    "subtopics": [
      "Right-skewed distributions",
      "Logarithmic compression",
      "Zero-value handling (np.log1p)",
      "Skewness correction measurement",
      "FunctionTransformer in pipelines"
    ],
    "advantages": [
      "Converts right-skewed features into symmetric, normal-like distributions.",
      "Helps linear models meet the assumption of homoscedasticity.",
      "Reduces the influence of extreme outliers by compressing larger values."
    ],
    "disadvantages": [
      "Cannot handle negative values, and standard log is undefined for zero.",
      "Reduces raw interpretability, requiring exponentiation to interpret predictions.",
      "Can introduce skewness if incorrectly applied to left-skewed distributions."
    ],
    "bestPractices": [
      "Use np.log1p to compute log(1 + x) and safely transform features with zero values.",
      "Apply the transformation selectively using ColumnTransformer to avoid modifying non-skewed columns.",
      "Verify normality improvements using pandas .skew() and QQ plots (stats.probplot).",
      "Wrap transformers inside a scikit-learn Pipeline to guarantee identical transformation of test data.",
      "Pass 2D arrays to FunctionTransformer by using double brackets (e.g., df[['Fare']])."
    ],
    "code": "import numpy as np\nfrom sklearn.compose import ColumnTransformer\nfrom sklearn.preprocessing import FunctionTransformer\n\n# Selective transformation of the 'Fare' column\ntrf = ColumnTransformer([\n    ('log', FunctionTransformer(np.log1p), ['Fare'])\n], remainder='passthrough')\n\nX_train_transformed = trf.fit_transform(X_train)\nX_test_transformed = trf.transform(X_test)",
    "keyFormulas": [
      "\\hat{x}_i = \\log(x_i)",
      "\\hat{x}_i = \\log(1 + x_i) = \\text{np.log1p}(x_i)",
      "\\text{Skewness} = \\frac{1}{n} \\sum_{i=1}^{n} \\left( \\frac{x_i - \\mu}{\\sigma} \\right)^3"
    ],
    "recallQuestions": [
      {
        "question": "Why is np.log1p used instead of np.log for transforming features like Fare or Income?",
        "answer": "Since log(0) is undefined, np.log1p computes log(1 + x) to safely handle zero values without returning negative infinity, while behaving similarly to log(x) for large values."
      },
      {
        "question": "How does Log Transformation affect model interpretability?",
        "answer": "Coefficients represent changes in log-transformed units. Predictions must be back-transformed using exponentiation (e^y) to return them to the original scale."
      },
      {
        "question": "When applying log transformation in scikit-learn, why is ColumnTransformer preferred over a simple FunctionTransformer?",
        "answer": "FunctionTransformer applies the log function to all columns by default, which can break categorical or non-skewed features. ColumnTransformer restricts the log transformation to specific skewed columns while passing other features through unchanged."
      }
    ],
    "id": "log-transformer",
    "name": "Log Transformation",
    "lectureNum": 30,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "pipelines": {
    "summary": "Scikit-Learn's `Pipeline` sequentially chains data preprocessing transformers and a final estimator into a single, cohesive workflow. It automates data flow by sequentially calling `fit_transform` on intermediate steps during training and `transform` during inference, ending with the estimator's `fit` or `predict` calls. This setup prevents data leakage by ensuring preprocessing parameters are fit only on training data or CV folds, and greatly simplifies deployment.",
    "subtopics": [
      "Sequential workflow composition",
      "Data leakage prevention",
      "Pipeline vs. make_pipeline naming",
      "Cross-validation and GridSearchCV integration",
      "Step inspection using named_steps"
    ],
    "advantages": [
      "Eliminates data leakage because preprocessing statistics are computed strictly on the training fold during cross-validation.",
      "Simplifies model deployment by allowing you to serialize (pickle) and load a single object that accepts raw inputs directly.",
      "Enables simultaneous hyperparameter tuning of preprocessing and estimator steps together using grid search."
    ],
    "disadvantages": [
      "Intermediate data states cannot be easily inspected or debugged using standard pandas DataFrame operations.",
      "Requires all intermediate steps to implement both fit and transform methods, restricting middle steps to transformers only."
    ],
    "bestPractices": [
      "Never perform scaling, imputation, or encoding outside of a Pipeline.",
      "Use ColumnTransformer inside the Pipeline to apply different transformations to numerical and categorical features.",
      "Always set handle_unknown='ignore' on OneHotEncoder inside the pipeline to prevent inference crashes on unseen categories.",
      "Use the double underscore prefix (e.g., 'model__max_depth') to specify parameters when tuning a Pipeline via GridSearchCV.",
      "Explicitly encode categorical columns (e.g., using OneHotEncoder) before feeding them to estimators like DecisionTreeClassifier since they are not natively supported."
    ],
    "code": "from sklearn.pipeline import Pipeline, make_pipeline\nfrom sklearn.tree import DecisionTreeClassifier\n\n# Creating a pipeline with named steps\npipe = Pipeline(steps=[\n    ('preprocessor', preprocessor),\n    ('model', DecisionTreeClassifier())\n])\n\n# Alternate syntax where step names are automatically generated\npipe_alt = make_pipeline(preprocessor, DecisionTreeClassifier())\n\n# Fit and predict raw data directly\npipe.fit(X_train, y_train)\ny_pred = pipe.predict(X_test)",
    "keyFormulas": [
      "F(X) = \\text{model}(\\text{transformer}_n(\\dots(\\text{transformer}_1(X))))",
      "\\hat{y} = F(x_{\\text{new}})"
    ],
    "recallQuestions": [
      {
        "question": "What is the key difference between Pipeline and make_pipeline?",
        "answer": "Pipeline requires you to explicitly provide user-defined string names for each step as a list of tuples, whereas make_pipeline accepts estimators directly and generates lowercase class-based names automatically."
      },
      {
        "question": "Why is running cross-validation with a Pipeline better than preprocessing the entire dataset beforehand?",
        "answer": "Preprocessing beforehand fits transformers on the entire dataset, leaking validation fold information into training. Wrapping the workflow in a Pipeline ensures transformers are fit strictly on training folds for each split."
      },
      {
        "question": "How do you specify step hyperparameters when grid searching a Pipeline?",
        "answer": "You prefix the hyperparameter name with the step name and a double underscore, e.g., 'model__max_depth' for a step named 'model'."
      }
    ],
    "id": "pipelines",
    "name": "Scikit-Learn Pipelines (Pipeline)",
    "lectureNum": 29,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "target-encoder": {
    "summary": "Target Encoding (also known as mean encoding) is a supervised categorical encoding technique that replaces each category value with the mean of the target variable for that category. It is highly effective for high-cardinality features as it represents them in a single column without increasing the dimensionality of the feature space. To prevent target leakage and severe overfitting, modern implementations like scikit-learn's `TargetEncoder` apply empirical Bayes smoothing (shrinkage) and an internal cross-fitting scheme during training.",
    "subtopics": [
      "High Cardinality Handling",
      "Mean Target Mapping",
      "Target Leakage and Overfitting",
      "Empirical Bayes Smoothing (Shrinkage)",
      "Cross-fitting Scheme"
    ],
    "advantages": [
      "Extremely effective for high-cardinality features (e.g., zip codes, device IDs) because it represents them in a single column without expanding the feature space.",
      "Directly captures the correlation between categorical values and the target variable.",
      "Saves memory and prevents the curse of dimensionality compared to One-Hot Encoding."
    ],
    "disadvantages": [
      "Highly prone to overfitting and target leakage if cross-fitting and smoothing are not applied.",
      "Slightly more complex to implement and debug due to the dependence on target labels and cross-fitting during training.",
      "Categories not seen during training are encoded with the overall target mean, which might lose specific information."
    ],
    "bestPractices": [
      "Use scikit-learn's built-in `TargetEncoder` (added in version 1.3), which automatically handles empirical Bayes smoothing and cross-fitting.",
      "Always use `fit_transform(X, y)` on the training set rather than sequential `fit(X, y).transform(X)` to ensure the cross-fitting scheme is applied and prevent target leakage.",
      "Keep shuffle=True (default) to ensure random assignment of folds when using the internal cross-fitting scheme."
    ],
    "code": "# Available in scikit-learn >= 1.3\nfrom sklearn.preprocessing import TargetEncoder\n\nencoder = TargetEncoder(smooth=\"auto\", cv=5)\nX_train_encoded = encoder.fit_transform(X_train[['zip_code']], y_train)\nX_test_encoded = encoder.transform(X_test[['zip_code']])",
    "keyFormulas": [
      "S_i = \\lambda(n_i) \\bar{y}_i + (1 - \\lambda(n_i)) \\bar{y}_{global}"
    ],
    "recallQuestions": [
      {
        "question": "Why does `fit_transform(X, y)` produce different training set encodings than `fit(X, y).transform(X)` in scikit-learn's `TargetEncoder`?",
        "answer": "Because `fit_transform` uses an internal cross-fitting scheme that encodes each fold's categories using target statistics calculated only from the other folds to prevent target leakage. In contrast, `fit(X, y).transform(X)` computes statistics on the full dataset, which leads to target leakage if applied to the training set."
      },
      {
        "question": "How does scikit-learn's `TargetEncoder` handle categories in the test set that were not seen during training?",
        "answer": "Categories that are not seen during the `fit` phase are encoded using the global target mean (`target_mean_`)."
      },
      {
        "question": "What is the primary advantage of Target Encoding over One-Hot Encoding for features like zip codes or product IDs?",
        "answer": "Target Encoding represents the feature in a single numeric column regardless of the number of unique categories, avoiding the curse of dimensionality, large feature space, and high memory usage of One-Hot Encoding."
      }
    ],
    "id": "target-encoder",
    "name": "Target Encoding (TargetEncoder)",
    "lectureNum": 27,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "binning-discretization": {
    "summary": "Discretization (binning) converts continuous numerical features into discrete categories by dividing their range into contiguous intervals. Binarization is a special case of discretization that uses a threshold to map features into exactly two bins (0 or 1). These techniques simplify feature distributions, improve model robustness against outliers, and help linear models learn non-linear patterns.",
    "subtopics": [
      "Equal Width (Uniform) Binning",
      "Equal Frequency (Quantile) Binning",
      "K-Means Binning",
      "Decision Tree Binning",
      "Binarization"
    ],
    "advantages": [
      "Absorbs outliers into extreme bins, reducing their capacity to skew machine learning models.",
      "Uniformizes highly skewed distributions by balancing the sample density across discrete intervals.",
      "Allows linear models to capture non-linear relationships by converting continuous variables into distinct categorical features."
    ],
    "disadvantages": [
      "Discards granular quantitative details by collapsing continuous values into discrete blocks.",
      "Creates arbitrary bin boundaries that treat very similar edge-case values differently.",
      "Can lose the natural order of bins if one-hot encoding is applied instead of ordinal encoding."
    ],
    "bestPractices": [
      "Always fit bin edges on the training data only and transform the test data to prevent data leakage.",
      "Use quantile binning (strategy='quantile') instead of uniform binning for heavily skewed feature distributions.",
      "Start with 3–5 bins and treat the number of bins as a hyperparameter to be tuned.",
      "Choose ordinal encoding (encode='ordinal') if the model needs to preserve the ordinal relationship of the intervals."
    ],
    "code": "from sklearn.preprocessing import KBinsDiscretizer, Binarizer\n\n# Discretize continuous data into 3 quantile-based bins\nkbd = KBinsDiscretizer(n_bins=3, encode='ordinal', strategy='quantile')\nX_train_bins = kbd.fit_transform(X_train)\n\n# Binarize data using a threshold\nbinarizer = Binarizer(threshold=10.0)\nX_train_binary = binarizer.transform(X_train)",
    "keyFormulas": [
      "width = (max(x) - min(x)) / k",
      "q_i = quantile(x, i/k) for i = 1, 2, ..., k-1",
      "y_i = 1 if x_i >= t else 0"
    ],
    "recallQuestions": [
      {
        "question": "What is the key difference between Uniform and Quantile binning strategies?",
        "answer": "Uniform (equal width) binning divides the feature's value range into equal-sized intervals, which can leave bins empty if data is skewed. Quantile (equal frequency) binning divides the range such that each bin contains roughly the same number of samples, making it more robust to skewed distributions."
      },
      {
        "question": "Why is it critical to perform discretization after the train-test split rather than before?",
        "answer": "Fitting the discretizer on the entire dataset before splitting causes data leakage. The bin edges would be determined using information from the test set, leading to biased, over-optimistic evaluation metrics."
      },
      {
        "question": "How does supervised Decision Tree Binning determine bin boundaries?",
        "answer": "It fits a decision tree classifier or regressor on the continuous feature and the target variable. The split points selected by the tree algorithm then serve as the optimal bin boundaries."
      }
    ],
    "id": "binning-discretization",
    "name": "Binarization & Discretization (Binning)",
    "lectureNum": 32,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "power-transformer": {
    "summary": "Power Transformers are parametric, monotonic transformations designed to stabilize variance and minimize skewness to make features more Gaussian-like. Using Maximum Likelihood Estimation, the transformer searches for an optimal power parameter (lambda) within a typical range of -5 to 5. The Box-Cox method is restricted to strictly positive data, whereas the Yeo-Johnson method supports zero and negative values by utilizing a piecewise formula.",
    "subtopics": [
      "Lambda (λ) power parameter and continuous search range",
      "Maximum Likelihood Estimation (MLE) for parameter selection",
      "Box-Cox transformation and its strictly positive data constraint",
      "Yeo-Johnson transformation and its piecewise formulation for zero/negative values",
      "Variance stabilization (reducing heteroscedasticity) and normalization"
    ],
    "advantages": [
      "Automatically optimizes the parameter lambda per feature instead of forcing manual experimentation with fixed transformations.",
      "Stabilizes feature variance across the data range, directly addressing heteroscedasticity.",
      "Improves predictive performance and optimization stability of algorithms that assume normally distributed inputs, such as Linear Regression."
    ],
    "disadvantages": [
      "Box-Cox fails with a ValueError if the input data contains zero or negative values.",
      "Reduces interpretability of the dataset because transformed features are no longer in their original units or scale.",
      "Slightly higher computational overhead compared to fixed transforms due to the numerical search over lambda."
    ],
    "bestPractices": [
      "Fit the PowerTransformer only on training data and use the transform method on test/validation data to avoid data leakage.",
      "Use Yeo-Johnson by default to safely handle datasets that might contain zero or negative values, and Box-Cox only when data is strictly positive.",
      "Inspect the learned lambda values per column using the lambdas_ attribute of the fitted estimator.",
      "Apply power transformations specifically to highly skewed or heteroscedastic features, and avoid them on features that are already normally distributed."
    ],
    "code": "from sklearn.preprocessing import PowerTransformer\n\n# Initialize Yeo-Johnson power transformer and apply it to training and test features\npt = PowerTransformer(method='yeo-johnson')\nX_train_transformed = pt.fit_transform(X_train)\nX_test_transformed = pt.transform(X_test)",
    "keyFormulas": [
      "Box-Cox (x > 0): y = (x^lambda - 1) / lambda if lambda != 0, else ln(x)",
      "Yeo-Johnson (x >= 0): y = ((x + 1)^lambda - 1) / lambda if lambda != 0, else ln(x + 1)",
      "Yeo-Johnson (x < 0): y = -((-x + 1)^(2 - lambda) - 1) / (2 - lambda) if lambda != 2, else -ln(-x + 1)"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary constraint of the Box-Cox transformation and how does Yeo-Johnson address it?",
        "answer": "Box-Cox is restricted to strictly positive data (values > 0). Yeo-Johnson addresses this limitation by using a piecewise formula that applies a shifted log or power transform to handle zero and negative values."
      },
      {
        "question": "How does PowerTransformer determine the best parameter lambda?",
        "answer": "It performs a numerical search (typically from -5 to 5) to estimate the value of lambda that stabilizes variance and minimizes skewness by maximizing the likelihood function."
      },
      {
        "question": "Why is it important to fit the PowerTransformer on the training data only?",
        "answer": "Fitting the transformer on the entire dataset (including validation or test sets) leaks information about the distribution (specifically, the optimal lambda and standardization parameters) of the unseen data, leading to overoptimistic evaluation metrics."
      },
      {
        "question": "What attribute of scikit-learn's PowerTransformer stores the optimized power parameters?",
        "answer": "The optimized lambda parameters for each feature are stored in the lambdas_ attribute after fitting."
      }
    ],
    "id": "power-transformer",
    "name": "Power Transformers (Box-Cox & Yeo-Johnson)",
    "lectureNum": 31,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "mixed-variables": {
    "summary": "Mixed variables contain both numerical and categorical values in the same column, either fused together (like Cabin 'C85') or as separate cell types (like Ticket numbers/codes). Handling them requires splitting the column into distinct numerical and categorical features to avoid errors in standard preprocessing steps. Once separated, missing values (NaNs) are imputed using robust strategies—typically the median for numbers and the mode for categories—before scaling or encoding.",
    "subtopics": [
      "Fused mixed columns (e.g., Cabin deck and number)",
      "Mixed-value columns (pure numbers vs. pure categories)",
      "Splitting strings via regex and split extraction",
      "Coerced numeric conversion (pd.to_numeric)",
      "Post-split missing value imputation"
    ],
    "advantages": [
      "Recovers valuable hidden patterns (like deck levels or seat codes) that standard encoders would treat as noisy unique strings.",
      "Prevents pipeline crashes and data corruption during preprocessing stages like scaling or one-hot encoding.",
      "Improves model interpretability and performance by providing clean, single-typed features."
    ],
    "disadvantages": [
      "Requires custom, manual string-parsing logic because standard libraries like scikit-learn lack native mixed-variable splitters.",
      "Creates a significant number of missing values (NaNs) during the splitting process, necessitating careful downstream imputation.",
      "Increases the complexity and dimensionality of the dataset by doubling the number of processed columns."
    ],
    "bestPractices": [
      "Always inspect the data first to determine if mixed values are fused in every cell or split across different rows.",
      "Use pd.to_numeric with errors='coerce' to safely convert mixed columns without throwing exceptions on text.",
      "Impute numerical columns with the median (to resist outliers) and categorical columns with the mode.",
      "Keep the original columns during testing to verify the splitting logic, then drop them before model training."
    ],
    "code": "import pandas as pd\nimport numpy as np\n\n# 1. Fused mixed column (e.g., Cabin: 'C85')\ndf['cabin_num'] = df['Cabin'].str.extract('(\\d+)')\ndf['cabin_cat'] = df['Cabin'].str[0]\n\n# 2. Mixed-value column (e.g., number: mixed digits and alphabetic)\ndf['num_numeric'] = pd.to_numeric(df['number'], errors='coerce', downcast='integer')\ndf['num_categorical'] = np.where(df['num_numeric'].isnull(), df['number'], np.nan)\n\n# 3. Space-separated ticket (e.g., Ticket: 'A/5 21171' or '113803')\ndf['ticket_num'] = pd.to_numeric(df['Ticket'].apply(lambda s: s.split()[-1]), errors='coerce', downcast='integer')\ndf['ticket_cat'] = df['Ticket'].apply(lambda s: s.split()[0])\ndf['ticket_cat'] = np.where(df['ticket_cat'].str.isdigit(), np.nan, df['ticket_cat'])",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What are the two main patterns of mixed variables, and how do their extraction methods differ?",
        "answer": "The two patterns are fused mixed columns (where cells contain text and numbers merged, like Cabin 'C85') and mixed-value columns (where some cells are purely numeric and others are text, like '731' or 'ML'). Fused columns require regex or string slicing to extract parts, while mixed-value columns require coercion using pd.to_numeric and boolean masking to separate numeric and categorical values."
      },
      {
        "question": "Why must you perform missing value imputation immediately after splitting a mixed variable column?",
        "answer": "Splitting a mixed variable column inherently generates missing values (NaNs) in the new columns (e.g., categorical cells get NaN in the numerical column). If these NaNs are not imputed (e.g., using median for numerical and mode for categorical), downstream models and scaling pipelines will fail."
      },
      {
        "question": "How does the lecture extract the numerical and categorical components from a ticket column that contains values like 'A/5 21171' or '113803'?",
        "answer": "The numerical part is extracted by taking the last split term of the string and converting it to numeric with coercion. The categorical part is extracted by taking the first split term and setting it to NaN if it is purely a digit, retaining the category code otherwise."
      }
    ],
    "id": "mixed-variables",
    "name": "Handling Mixed Variables",
    "lectureNum": 33,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "cca": {
    "summary": "Complete Case Analysis (CCA), also known as listwise deletion, is a technique for handling missing data by discarding any observation that contains a missing value in any of its columns. This approach is simple to implement and preserves variable distributions and relationships, but only if the data is Missing Completely At Random (MCAR). If the MCAR assumption is violated, CCA introduces systematic bias, and it can also lead to significant data loss if missingness is widespread.",
    "subtopics": [
      "Listwise deletion (row removal)",
      "Missing Completely At Random (MCAR) assumption",
      "Variable distribution preservation check",
      "Data loss and the 'one bad apple' problem",
      "Production deployment compatibility"
    ],
    "advantages": [
      "Easy to implement as no complex data imputation or modeling is required.",
      "Preserves variable distributions and relationships (covariance/correlation) if the data is MCAR.",
      "Does not introduce statistical distortion because no values are fabricated."
    ],
    "disadvantages": [
      "Can exclude a large fraction of the original dataset if missing data is abundant.",
      "Introduces systematic bias if the missingness is not random (non-MCAR).",
      "Trained models will not know how to handle missing data when deployed in a production environment."
    ],
    "bestPractices": [
      "Only use CCA when the percentage of missing values in a feature is low (typically under 5%).",
      "Verify the MCAR assumption by plotting and comparing the density distributions of features before and after applying CCA.",
      "Ensure that the production pipeline is designed to handle missing values, since models trained via CCA cannot natively process null inputs."
    ],
    "code": "# Identify columns with missing values under 5%\ncols = [var for var in df.columns if 0 < df[var].isnull().mean() < 0.05]\n# Drop rows containing missing values in those columns\ndf_cca = df.dropna(subset=cols)",
    "keyFormulas": [
      "N_complete = N_total - N_missing"
    ],
    "recallQuestions": [
      {
        "question": "What is the core statistical assumption required for Complete Case Analysis (CCA) to be unbiased?",
        "answer": "The data must be Missing Completely At Random (MCAR), meaning the probability of a value being missing is completely independent of both observed and unobserved data."
      },
      {
        "question": "How can you visually verify if the distribution of a numerical variable is preserved after applying CCA?",
        "answer": "By plotting and comparing the density or distribution curves of the feature before and after applying CCA to ensure they overlap closely."
      },
      {
        "question": "Why is CCA problematic when deploying a machine learning model to production?",
        "answer": "Since the model was trained only on complete cases, it will not know how to handle missing inputs (NaNs) in production, often throwing errors."
      },
      {
        "question": "Explain the 'one bad apple' problem in the context of CCA.",
        "answer": "A row is discarded if it is missing even a single value, causing you to lose all the other perfectly valid features for that observation."
      }
    ],
    "id": "cca",
    "name": "Complete Case Analysis (CCA)",
    "lectureNum": 35,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "datetime-variables": {
    "summary": "Date and time columns must first be parsed from string objects to datetime64[ns] dtype using pd.to_datetime(). Once converted, predictive features can be systematically extracted, including basic components like year or month, derived temporal attributes like weekend flags or semesters, and elapsed time in custom units using np.timedelta64. To preserve periodic relationships, cyclical features such as months or hours are transformed using sine and cosine functions.",
    "subtopics": [
      "Datetime extraction (components, quarters, and semesters)",
      "Day of week & weekend flag engineering",
      "Cyclical feature encoding via sine/cosine transforms",
      "Elapsed time calculation in custom units using np.timedelta64"
    ],
    "advantages": [
      "Enables models to capture recurring patterns, trends, and seasonal variations.",
      "Preserves chronological proximity for cyclical variables like month 12 and month 1.",
      "Converts absolute timestamp coordinates into generalized duration metrics relative to a reference event."
    ],
    "disadvantages": [
      "Trigonometric encoding doubles the column count for every cyclical feature, increasing data dimensionality.",
      "Using a reference date calculated across the entire dataset can introduce target leakage from the validation or test sets."
    ],
    "bestPractices": [
      "Convert raw object columns to datetime64[ns] using pd.to_datetime() before extracting temporal components.",
      "Use np.where(df['day_of_week'].isin([5, 6]), 1, 0) to flag weekends and np.where(df['quarter'].isin([1, 2]), 1, 2) to extract semesters.",
      "Divide datetime differences by np.timedelta64(1, unit) (e.g., 's', 'm', 'h', 'D') to compute elapsed time in precise units.",
      "Use both sine and cosine transformations together for periodic columns to ensure each time step is uniquely mapped.",
      "Derive reference dates for elapsed time calculations strictly from training partition statistics to prevent leakage."
    ],
    "code": "import numpy as np\nimport pandas as pd\n\n# Convert string column to datetime\ndf['date'] = pd.to_datetime(df['date_string'])\n\n# Extract components and derived attributes\ndf['year'] = df['date'].dt.year\ndf['month'] = df['date'].dt.month\ndf['day_of_week'] = df['date'].dt.dayofweek\ndf['is_weekend'] = np.where(df['day_of_week'].isin([5, 6]), 1, 0)\ndf['quarter'] = df['date'].dt.quarter\ndf['semester'] = np.where(df['quarter'].isin([1, 2]), 1, 2)\n\n# Cyclical month transform (period P = 12)\ndf['month_sin'] = np.sin(2 * np.pi * df['month'] / 12.0)\ndf['month_cos'] = np.cos(2 * np.pi * df['month'] / 12.0)\n\n# Calculate elapsed minutes from a reference time\ntoday = pd.to_datetime('today')\ndf['elapsed_minutes'] = (today - df['date']) / np.timedelta64(1, 'm')",
    "keyFormulas": [
      "sin_feat = sin(2 * pi * x / P)",
      "cos_feat = cos(2 * pi * x / P)",
      "elapsed_time = (t_ref - t) / np.timedelta64(1, unit)"
    ],
    "recallQuestions": [
      {
        "question": "Why are raw month integers (1-12) problematic for linear models or distance-based algorithms, and how can they be transformed?",
        "answer": "Raw month numbers treat December (12) and January (1) as maximally distant. Transforming them using sine and cosine functions maps them onto a circular coordinate space, preserving their actual temporal proximity."
      },
      {
        "question": "How can you derive a 'semester' feature from a pandas datetime series?",
        "answer": "First extract the quarter using df['date'].dt.quarter, and then apply a conditional statement: np.where(df['quarter'].isin([1, 2]), 1, 2)."
      },
      {
        "question": "What is the recommended pandas/numpy pattern for computing elapsed time in specific units like minutes or seconds?",
        "answer": "Subtract the datetime column from a reference timestamp (or vice versa) and divide the resulting timedelta series by np.timedelta64(1, unit), such as np.timedelta64(1, 'm') for minutes or np.timedelta64(1, 's') for seconds."
      }
    ],
    "id": "datetime-variables",
    "name": "Handling Date & Time Variables",
    "lectureNum": 34,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "mean-median-imputer": {
    "summary": "Mean and median imputation are univariate techniques that replace missing values in a numeric column using its observed mean (for symmetric distributions) or median (for skewed distributions). While computationally fast and simple to deploy, this approach repeatedly injects the same central value, which reduces the feature's variance, distorts correlations with other variables, and creates artificial spikes in the histogram. Consequently, it is best suited for random missingness (MCAR) where less than 5% of the data is missing.",
    "subtopics": [
      "Univariate vs. Multivariate Imputation",
      "Mean Imputation (normally distributed/symmetric data)",
      "Median Imputation (skewed data & outliers)",
      "Variance & Correlation Distortion",
      "Histogram Spikes (Artificial Peaks)"
    ],
    "advantages": [
      "Simple to understand and extremely fast to execute computationally.",
      "Easy to deploy in production as it only requires saving a single computed value (mean or median) per column."
    ],
    "disadvantages": [
      "Distorts the feature's variance by underestimating it, as multiple missing entries are replaced with a single central value.",
      "Creates artificial spikes (peaks) in the histogram at the imputed value, altering the original distribution shape.",
      "Weakens/distorts correlation and covariance relationships between the imputed feature and other variables."
    ],
    "bestPractices": [
      "Analyze the column distribution before imputing: use mean for symmetric/normally distributed columns, and median for skewed columns.",
      "Fit the imputer strictly on the training dataset and transform both training and test sets to prevent data leakage.",
      "Limit univariate mean/median imputation to features with less than 5% missing values to avoid severe distribution distortion."
    ],
    "code": "from sklearn.impute import SimpleImputer\n\n# Fit only on training data and transform both to avoid data leakage\nimputer = SimpleImputer(strategy='median')\nX_train_imputed = imputer.fit_transform(X_train)\nX_test_imputed = imputer.transform(X_test)",
    "keyFormulas": [
      "\\hat{x}_{\\text{missing}} = \\bar{x} = \\frac{1}{n_{\\text{observed}}} \\sum_{i \\in \\text{observed}} x_i",
      "\\hat{x}_{\\text{missing}} = \\text{median}(x_{\\text{observed}})",
      "\\text{Var}(\\hat{x}_{\\text{imputed}}) < \\text{Var}(x_{\\text{original}})"
    ],
    "recallQuestions": [
      {
        "question": "What is the difference between univariate and multivariate imputation?",
        "answer": "Univariate imputation fills missing values in a column using only the observed values of that specific column (e.g., mean/median). Multivariate imputation uses other columns' values to predict and fill the missing entries (e.g., KNN Imputer)."
      },
      {
        "question": "Why is median imputation preferred over mean imputation for skewed features?",
        "answer": "Skewed features contain outliers that pull the mean toward the tail, making it unrepresentative of the typical value. The median is robust to outliers and stays at the center of the distribution."
      },
      {
        "question": "How does mean/median imputation affect the variance of a feature and its correlation with other variables?",
        "answer": "It underestimates variance because repeatedly filling missing slots with the same constant value shrinks the data's spread. It also weakens correlations with other variables because the imputed values carry no relationship information."
      },
      {
        "question": "Why should you fit the imputer only on the training set instead of the entire dataset?",
        "answer": "Fitting on the entire dataset before splitting allows information from the test set (like the test mean/median) to influence the training phase, resulting in data leakage."
      }
    ],
    "id": "mean-median-imputer",
    "name": "Mean & Median Imputation (SimpleImputer)",
    "lectureNum": 36,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "missing-categorical-imputer": {
    "summary": "Categorical imputation handles missing values in non-numerical features using either the most frequent category or a new designated category. Mode Imputation is ideal for low (<5%) MCAR missingness but distorts category distributions if overused. Missing Category Imputation treats missingness as a signal for high (>10%) or MNAR missingness, enabling models to learn from data absence.",
    "subtopics": [
      "Mode Imputation (Most Frequent Value)",
      "Missing Category Imputation",
      "Missing Completely At Random (MCAR) vs. Missing Not At Random (MNAR)",
      "Categorical Missingness as a Signal",
      "SimpleImputer Strategies"
    ],
    "advantages": [
      "Mode Imputation is simple and does not expand the feature space, making it efficient when one category is heavily dominant.",
      "Missing Category Imputation treats missingness as an informative signal, allowing models to learn predictive patterns from data absence.",
      "Missing Category Imputation preserves the original distribution of observed categories when missingness is high."
    ],
    "disadvantages": [
      "Mode Imputation artificially inflates the mode class frequency, distorting category distributions when missingness is high.",
      "Mode Imputation fails to capture systematic missingness patterns (MNAR), ignoring potentially valuable predictive info.",
      "Missing Category Imputation increases feature cardinality and may introduce a category that does not generalize if unseen test data lacks missingness."
    ],
    "bestPractices": [
      "Use Mode Imputation only when missingness is low (5% or less) and is Missing Completely At Random (MCAR).",
      "Use Missing Category Imputation when missingness is high (greater than 10%) or Missing Not At Random (MNAR).",
      "Avoid Mode Imputation if the categories are evenly distributed, as the mode selection becomes arbitrary.",
      "Never impute missing values in the target column."
    ],
    "code": "from sklearn.impute import SimpleImputer\n\n# Mode Imputation (for low missingness, e.g., GarageQual)\nmode_imputer = SimpleImputer(strategy='most_frequent')\nX_mode = mode_imputer.fit_transform(df[['GarageQual']])\n\n# Missing Category Imputation (for high missingness, e.g., FireplaceQu)\nconst_imputer = SimpleImputer(strategy='constant', fill_value='Missing')\nX_missing = const_imputer.fit_transform(df[['FireplaceQu']])",
    "keyFormulas": [
      "\\text{Mode} = \\arg\\max_{c \\in C} \\sum_{i=1}^{n} \\mathbb{1}(x_i = c)",
      "x_i = \\text{\"Missing\"}"
    ],
    "recallQuestions": [
      {
        "question": "Under what condition should Mode Imputation be used for categorical features?",
        "answer": "It should be used when the proportion of missing values is low (around 5% or less), the missingness is Missing Completely At Random (MCAR), and one category is dominant."
      },
      {
        "question": "How does Missing Category Imputation help when data is Missing Not At Random (MNAR)?",
        "answer": "By creating a new category like 'Missing', it explicitly flags the absence of the value. This allows the machine learning algorithm to learn patterns associated with the missingness itself, which might be predictive (e.g., missing garage quality implying no garage)."
      },
      {
        "question": "What is a major risk of applying Mode Imputation to columns with high missingness?",
        "answer": "It severely distorts the category distribution by artificially inflating the popularity of the mode class, which can mislead the model."
      }
    ],
    "id": "missing-categorical-imputer",
    "name": "Categorical Imputation (SimpleImputer)",
    "lectureNum": 37,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "missing-indicator": {
    "summary": "The Missing Indicator technique creates a binary flag column for each feature with missing values, where 1 indicates a missing value and 0 indicates a present one. This preserves the informative pattern of missingness (MNAR), which would otherwise be lost during imputation. It is typically paired with standard imputation methods to provide the model with both a numerical placeholder and the explicit information that the value was originally missing.",
    "subtopics": [
      "Missingness indicator (Flagging features)",
      "Combining with imputation",
      "Missingness pattern encoding",
      "Missing Not At Random (MNAR)",
      "Data leakage control in imputation"
    ],
    "advantages": [
      "Preserves predictive signals from missingness when the data is Missing Not At Random (MNAR).",
      "Allows models to distinguish between observed values and imputed placeholders.",
      "Easy integration inside scikit-learn pipelines using SimpleImputer(add_indicator=True) or MissingIndicator."
    ],
    "disadvantages": [
      "Increases the dimensionality of the feature space (curse of dimensionality) if many features contain missing values.",
      "Risk of creating redundant constant columns if not set to only flag features with missing values.",
      "Can introduce discrepancy if missingness patterns differ significantly between training and test sets."
    ],
    "bestPractices": [
      "Always fit the imputer and indicator on the training set only, then transform both train and test sets to prevent data leakage.",
      "Use features='missing-only' in scikit-learn's MissingIndicator to avoid adding useless constant columns for features without missing data.",
      "Pair the binary indicator with a suitable imputation strategy (e.g., median or mean) so that the model gets both the flag and a valid numerical value."
    ],
    "code": "from sklearn.impute import SimpleImputer\n\n# Impute missing values and automatically append binary indicators\nimputer = SimpleImputer(strategy='median', add_indicator=True)\nX_train_imputed = imputer.fit_transform(X_train)\nX_test_imputed = imputer.transform(X_test)",
    "keyFormulas": [
      "M_j^{(i)} = \\mathbb{1}(X_j^{(i)} \\text{ is NaN})",
      "X' = [X_{\\text{imputed}} \\mid M] \\in \\mathbb{R}^{n \\times (d + k)}"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary motivation behind using a Missing Indicator alongside imputation?",
        "answer": "The fact that a value is missing is often informative (Missing Not At Random). Imputation alone hides this signal, whereas the indicator preserves the information that the value was originally missing, allowing the model to learn from the missingness pattern."
      },
      {
        "question": "How can you prevent creating useless, all-zero indicator columns for features that have no missing values in the training set?",
        "answer": "In scikit-learn, use the MissingIndicator class with the parameter features='missing-only' (which is the default behavior), rather than setting it to 'all'."
      },
      {
        "question": "Why is it critical to fit the imputer and indicator only on the training set?",
        "answer": "Fitting on the test set or the entire dataset causes data leakage, as the transformer would learn the missingness distribution and features present in the test set beforehand."
      }
    ],
    "id": "missing-indicator",
    "name": "Missing Indicator",
    "lectureNum": 38,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "knn-imputer": {
    "summary": "K-Nearest Neighbors Imputation (KNNImputer) is a multivariate technique that estimates missing values by identifying the k most similar samples in the dataset. Similarity is calculated using Nan-Euclidean distance, which handles missingness by scaling the distance based on the ratio of total coordinates to present coordinates. The missing value is then imputed using either a uniform or distance-weighted average of these neighbors' values. Feature scaling is a mandatory preprocessing step because KNNImputer is distance-based and highly sensitive to feature magnitudes.",
    "subtopics": [
      "Multivariate Imputation",
      "Nan-Euclidean Distance",
      "Uniform vs. Distance-Weighted Imputation",
      "Feature Scaling Dependency",
      "Data Leakage Prevention"
    ],
    "advantages": [
      "Leverages relationships across multiple features (multivariate) to estimate missing values, preserving cross-feature correlations.",
      "Preserves the variance and statistical distribution of the dataset better than univariate mean/median imputation.",
      "Handles missing values during similarity calculation using a scaled distance metric without requiring complete cases."
    ],
    "disadvantages": [
      "High computational cost during inference, as it requires calculating pairwise distances to training samples for every new query.",
      "Highly sensitive to feature scales, making pre-scaling (e.g., StandardScaler) a strict requirement to avoid feature dominance.",
      "Does not natively support categorical features, requiring prior encoding which can distort distance metrics."
    ],
    "bestPractices": [
      "Always scale features using StandardScaler before running KNNImputer to ensure all features contribute equally to distances.",
      "Fit the imputer only on training data and transform the test data to prevent data leakage.",
      "Tune the parameter k (typically starting between 3 and 5) to balance noise sensitivity (low k) and over-smoothing (high k).",
      "Use a scikit-learn Pipeline to chain scaling and imputation cleanly and prevent validation leakage."
    ],
    "code": "from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.impute import KNNImputer\n\n# Create a pipeline to scale and impute, preventing leakage\nimputation_pipeline = Pipeline([\n    ('scaler', StandardScaler()),\n    ('imputer', KNNImputer(n_neighbors=3, weights='distance'))\n])\n\n# Fit on training data and transform both sets\nX_train_imputed = imputation_pipeline.fit_transform(X_train)\nX_test_imputed = imputation_pipeline.transform(X_test)",
    "keyFormulas": [
      "Nan-Euclidean Distance: d(x, y) = \\sqrt{\\frac{\\text{Total \\# of coordinates}}{\\text{\\# of present coordinates}} \\times \\sum_{i \\in \\text{observed}} (x_i - y_i)^2}",
      "Weighted Imputation: \\hat{x}_j = \\frac{\\sum_{i=1}^{k} w_i x_{i,j}}{\\sum_{i=1}^{k} w_i} \\text{ where } w_i = \\frac{1}{d(x, x_i)}"
    ],
    "recallQuestions": [
      {
        "question": "How does KNNImputer compute the distance between two samples when they have missing values?",
        "answer": "It uses Nan-Euclidean distance, which calculates the squared difference for features present in both samples and scales it by multiplying by the ratio: (Total # of coordinates) / (# of present coordinates)."
      },
      {
        "question": "Why is feature scaling critical before applying KNNImputer?",
        "answer": "Since KNNImputer is distance-based, features with larger magnitudes will dominate the distance calculations. Scaling ensures all features contribute equally to similarity."
      },
      {
        "question": "What is the difference between uniform and distance-weighted imputation in KNNImputer?",
        "answer": "Uniform imputation averages the missing feature values of the k nearest neighbors equally. Distance-weighted imputation scales each neighbor's contribution by the inverse of their distance to the sample."
      }
    ],
    "id": "knn-imputer",
    "name": "K-Nearest Neighbors Imputation (KNNImputer)",
    "lectureNum": 39,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "iterative-imputer": {
    "summary": "Multivariate Imputation by Chained Equations (MICE), implemented as IterativeImputer in scikit-learn, is an advanced technique that models each missing feature as a function of all other features. The algorithm starts by initializing missing values with column means, and then sequentially updates them column-by-column using regression models trained on observed rows. This process cycles through the columns for multiple iterations until the imputed values converge, effectively capturing multivariate relationships.",
    "subtopics": [
      "Missing Data Mechanisms (MCAR, MAR, MNAR)",
      "Sequential Regression & Chained Equations",
      "Iterative Convergence and Update Checking",
      "Bayesian Ridge Default Estimator"
    ],
    "advantages": [
      "Accurately captures complex multivariate relationships and feature correlations compared to univariate methods.",
      "Highly effective when data is Missing at Random (MAR) where missingness depends on other observed variables.",
      "Offers modeling flexibility by allowing various base estimators (defaulting to Bayesian Ridge regression)."
    ],
    "disadvantages": [
      "Computationally slow because it fits a separate regression model for each missing-value column per iteration.",
      "High memory overhead since the entire dataset must remain in memory for running predictions.",
      "Can lead to biased imputations if the missingness mechanism is Missing Not at Random (MNAR)."
    ],
    "bestPractices": [
      "Exclude the target column from the feature set before executing imputation to prevent data leakage.",
      "Verify column correlation and check if the missingness pattern aligns with the MAR assumption.",
      "Monitor convergence by computing the difference in imputed values between consecutive iterations.",
      "Import enable_iterative_imputer from sklearn.experimental before importing IterativeImputer."
    ],
    "code": "from sklearn.experimental import enable_iterative_imputer\nfrom sklearn.impute import IterativeImputer\nfrom sklearn.linear_model import BayesianRidge\n\nimputer = IterativeImputer(estimator=BayesianRidge(), max_iter=10, random_state=42)\nX_imputed = imputer.fit_transform(X)",
    "keyFormulas": [
      "\\mu = \\frac{1}{n} \\sum_{i=1}^{n} x_i",
      "\\hat{x}_j = f(X_{\\text{other}})",
      "\\max_j \\left| x_j^{(t)} - x_j^{(t-1)} \\right| < \\epsilon"
    ],
    "recallQuestions": [
      {
        "question": "What are the three mechanisms of missing data, and for which one is MICE best suited?",
        "answer": "MCAR (Missing Completely at Random), MAR (Missing at Random), and MNAR (Missing Not at Random). MICE is best suited for MAR."
      },
      {
        "question": "How are missing values initialized at the beginning of the MICE algorithm?",
        "answer": "They are temporarily filled with the mean (or other univariate statistic) of their respective columns."
      },
      {
        "question": "Why does the sequential order of columns matter during the first iteration of MICE?",
        "answer": "The first column processed uses initial mean-imputed values for the other columns as features, whereas later columns benefit from predicting against already-imputed values from regression models."
      }
    ],
    "id": "iterative-imputer",
    "name": "Multivariate Imputation by Chained Equations (MICE / IterativeImputer)",
    "lectureNum": 40,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "what-are-outliers": {
    "summary": "Outliers are data points that deviate significantly from the rest of a dataset, resulting from measurement errors or genuine rare events. They distort key statistical measures like the mean and standard deviation, which can misguide machine learning models and pull regression lines off-course. They are detected using the Z-score method for normally distributed data or the Interquartile Range (IQR) method for skewed data. Treatment approaches include trimming, capping, treating them as missing values, or discretization.",
    "subtopics": [
      "Z-Score / Standard Deviation Detection",
      "IQR (Interquartile Range) Detection",
      "Trimming and Capping Treatments",
      "Imputation and Discretization Treatments"
    ],
    "advantages": [
      "Trimming is fast and effectively cleans obvious measurement or data entry errors.",
      "Capping retains the full dataset size while limiting the leverage and distortion of extreme values.",
      "Treatment stabilizes machine learning models, especially linear regression, by preventing outliers from pulling the decision boundary."
    ],
    "disadvantages": [
      "Trimming reduces dataset size (makes data thin) and can discard critical rare events/signal.",
      "The Z-score detection method assumes a normal distribution and performs poorly on skewed data.",
      "Capping thresholds and IQR multipliers (like 1.5) are heuristic conventions and can be arbitrary."
    ],
    "bestPractices": [
      "Use the Z-score method for normally distributed features and the IQR method for skewed distributions.",
      "Investigate the source of outliers to differentiate noise (to trim/cap) from signal (to keep, e.g., for anomaly detection).",
      "Apply outlier thresholds consistently by computing them on training data and applying them to test data.",
      "Consider adding a new explanatory feature to explain valid outlier behavior instead of discarding the data."
    ],
    "code": "q1, q3 = df['val'].quantile([0.25, 0.75])\niqr = q3 - q1\nlower_fence = q1 - 1.5 * iqr\nupper_fence = q3 + 1.5 * iqr\n\n# Trimming\ndf_trimmed = df[(df['val'] >= lower_fence) & (df['val'] <= upper_fence)]\n\n# Capping\ndf_capped = df.copy()\ndf_capped['val'] = df_capped['val'].clip(lower=lower_fence, upper=upper_fence)",
    "keyFormulas": [
      "Z-score = (x_i - mean) / std_dev",
      "Outlier if x > mean + 3 * std_dev or x < mean - 3 * std_dev",
      "IQR = Q_3 - Q_1",
      "Lower Fence = Q_1 - 1.5 * IQR",
      "Upper Fence = Q_3 + 1.5 * IQR"
    ],
    "recallQuestions": [
      {
        "question": "Why is the IQR-based outlier detection method considered more robust than the Z-score method?",
        "answer": "The Z-score method relies on the mean and standard deviation, which are themselves highly sensitive to and distorted by outliers. In contrast, the IQR method uses percentiles (Q1, Q3) and medians, which remain stable even in the presence of extreme values."
      },
      {
        "question": "What are the four methods for treating outliers discussed in the lecture, and when should you use trimming vs. keeping them?",
        "answer": "The four treatment methods are trimming, capping, treating them as missing values (imputation), and discretization. Trimming (removing rows) should be used when outliers are noise or measurement errors, whereas outliers should be kept when they represent important signal (e.g., in anomaly detection)."
      },
      {
        "question": "Under the standard deviation (Z-score) method, what percentage of data points in a normal distribution lie within 1, 2, and 3 standard deviations of the mean, and what is the typical threshold for identifying an outlier?",
        "answer": "In a normal distribution, approximately 68.2% of the data lies within 1 standard deviation, 95.4% within 2 standard deviations, and 99.7% within 3 standard deviations. The typical threshold for an outlier is a Z-score absolute value greater than 3 (i.e., beyond mean ± 3*std_dev)."
      },
      {
        "question": "How does capping differ from trimming in outlier treatment?",
        "answer": "Trimming completely removes the outlier observations from the dataset, which reduces the data size ('thins' the data). Capping retains all data points but clips their values to the boundaries (like the upper and lower fences), reducing their influence without discarding any rows."
      }
    ],
    "id": "what-are-outliers",
    "name": "What are Outliers",
    "lectureNum": 41,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "iqr-outlier": {
    "summary": "The IQR (Interquartile Range) method is a robust, non-parametric approach for identifying outliers, especially in skewed distributions where Z-score is unreliable. It defines normal data boundaries using the 25th (Q1) and 75th (Q3) percentiles of the dataset. Outliers falling outside these boundaries can be handled using trimming to remove rows or capping to replace values with the fence limits.",
    "subtopics": [
      "Quartiles and Percentiles (Q1, Q2/Median, Q3)",
      "Interquartile Range (IQR)",
      "Tukey's Fences (Lower & Upper Limits)",
      "Trimming Outliers",
      "Capping (Winsorizing) using np.where",
      "Outlier detection in skewed distributions"
    ],
    "advantages": [
      "Robust to extreme values because Q1 and Q3 are positional quartiles and not skewed by outliers.",
      "Distribution-agnostic and highly effective for right-skewed or left-skewed data.",
      "Provides an interpretable threshold that directly maps to box plot whiskers."
    ],
    "disadvantages": [
      "The 1.5 multiplier is a heuristic that may flag valid extreme values in highly skewed features.",
      "Trimming outliers removes rows, which decreases the dataset size and statistical power.",
      "Capping values alters the natural distribution and distorts variance by clustering values at the boundaries."
    ],
    "bestPractices": [
      "Plot distributions or check skewness first to confirm a feature is skewed before choosing IQR.",
      "Compute and apply limits independently for each numeric column.",
      "Always check domain context before removing extreme but potentially valid real-world data.",
      "Use capping (Winsorization) to preserve rows unless the outlier values are known data errors."
    ],
    "code": "import numpy as np\n\n# Calculate Q1, Q3, and IQR\nq1 = df['placement_exam_marks'].quantile(0.25)\nq3 = df['placement_exam_marks'].quantile(0.75)\niqr = q3 - q1\n\n# Define limits\nlower_limit = q1 - 1.5 * iqr\nupper_limit = q3 + 1.5 * iqr\n\n# Trimming\nnew_df = df[(df['placement_exam_marks'] >= lower_limit) & (df['placement_exam_marks'] <= upper_limit)]\n\n# Capping\nnew_df_cap = df.copy()\nnew_df_cap['placement_exam_marks'] = np.where(\n    new_df_cap['placement_exam_marks'] > upper_limit,\n    upper_limit,\n    np.where(\n        new_df_cap['placement_exam_marks'] < lower_limit,\n        lower_limit,\n        new_df_cap['placement_exam_marks']\n    )\n)",
    "keyFormulas": [
      "IQR = Q3 - Q1",
      "Lower Limit (Minimum) = Q1 - 1.5 * IQR",
      "Upper Limit (Maximum) = Q3 + 1.5 * IQR"
    ],
    "recallQuestions": [
      {
        "question": "Why is the IQR method preferred over the Z-score method for skewed data?",
        "answer": "The Z-score method relies on the mean and standard deviation, which are heavily pulled toward the tail in skewed distributions. The IQR method uses positional percentiles (Q1 and Q3) that remain robust and unaffected by extreme values."
      },
      {
        "question": "How is capping implemented in code for the IQR method without losing rows?",
        "answer": "Capping is implemented using nested np.where conditions to replace values above the upper limit with the upper limit, and values below the lower limit with the lower limit, keeping all other values unchanged."
      },
      {
        "question": "What do the whiskers in a box plot represent, and how do they relate to the IQR fences?",
        "answer": "Whiskers represent the range of the most extreme non-outlier data points in the dataset. They extend at most to the computed Lower Limit (Q1 - 1.5 * IQR) and Upper Limit (Q3 + 1.5 * IQR), but stop at the actual minimum or maximum data points inside those limits."
      }
    ],
    "id": "iqr-outlier",
    "name": "IQR Outlier Method",
    "lectureNum": 43,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "zscore-outlier": {
    "summary": "The Z-Score method identifies outliers in approximately normally distributed features by measuring how far a data point lies from the mean in standard deviation units. Based on the empirical rule, 99.7% of normally distributed data lies within three standard deviations, flagging any point with an absolute Z-score greater than 3 as an outlier. Once identified, outliers are treated either by trimming the rows from the dataset or by capping them at the boundary limits using nested conditions.",
    "subtopics": [
      "Normal Distribution and the 68.2-95.4-99.7% Rule",
      "Z-Score Standardization",
      "Capping Limits / Boundaries",
      "Outlier Treatment: Trimming vs. Capping",
      "Distribution Suitability (Symmetric vs. Skewed Data)"
    ],
    "advantages": [
      "Provides an intuitive, standardized scale (mean of 0, standard deviation of 1) to compare outliers across features with different units.",
      "Highly effective and mathematically sound for features that follow a symmetric, bell-shaped normal distribution.",
      "Offers clear threshold limits (typically +/- 3 standard deviations) to flag the most extreme 0.3% of the dataset."
    ],
    "disadvantages": [
      "Highly sensitive to the outliers it aims to detect, as extreme values skew the mean and inflate the standard deviation, potentially masking other outliers.",
      "Unreliable when applied to skewed, bimodal, or non-normal distributions, where it can flag valid data points or miss actual outliers.",
      "Capping artificially compresses the variance of the feature and alters the distribution, which may affect model training."
    ],
    "bestPractices": [
      "Always visualize the feature distribution using a histogram or KDE plot to confirm it is approximately normal before applying the Z-score method.",
      "Implement capping using nested np.where statements to replace values beyond the limits with the calculated bounds, keeping dataset size intact.",
      "For heavily skewed features, avoid the Z-score method and opt for the Interquartile Range (IQR) method instead.",
      "Compute the mean and standard deviation on the training split only, then apply the boundaries to both training and test sets to prevent data leakage."
    ],
    "code": "import numpy as np\nimport pandas as pd\n\n# Calculate bounds\nmean = df['cgpa'].mean()\nstd = df['cgpa'].std()\nupper_limit = mean + 3 * std\nlower_limit = mean - 3 * std\n\n# Trimming\ndf_trimmed = df[(df['cgpa'] > lower_limit) & (df['cgpa'] < upper_limit)]\n\n# Capping using nested np.where\ndf['cgpa'] = np.where(\n    df['cgpa'] > upper_limit,\n    upper_limit,\n    np.where(\n        df['cgpa'] < lower_limit,\n        lower_limit,\n        df['cgpa']\n    )\n)",
    "keyFormulas": [
      "z_i = \\frac{x_i - \\mu}{\\sigma}",
      "Upper\\,Limit = \\mu + 3\\sigma",
      "Lower\\,Limit = \\mu - 3\\sigma"
    ],
    "recallQuestions": [
      {
        "question": "What is the empirical rule (68.2-95.4-99.7% rule) for normally distributed data?",
        "answer": "It states that 68.2% of data falls within 1 standard deviation of the mean, 95.4% within 2 standard deviations, and 99.7% within 3 standard deviations."
      },
      {
        "question": "Why can the presence of extreme outliers fail the Z-score detection method?",
        "answer": "Because the mean and standard deviation are non-robust statistics. Extreme outliers pull the mean towards them and inflate the standard deviation, thereby reducing the Z-scores of other outliers and masking them."
      },
      {
        "question": "How does Capping differ from Trimming when treating outliers?",
        "answer": "Trimming removes the entire row containing the outlier, which reduces dataset size. Capping (Winsorization) replaces the outlier values with the boundary limits, preserving the dataset size."
      },
      {
        "question": "Why should you avoid using the Z-score method on highly skewed datasets?",
        "answer": "The Z-score method assumes a symmetric normal distribution. On skewed data, the mean and standard deviation are biased, causing the method to flag too many legitimate points on one tail and miss true outliers on the other."
      }
    ],
    "id": "zscore-outlier",
    "name": "Z-Score Outlier Method",
    "lectureNum": 42,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "percentile-outlier": {
    "summary": "The percentile method is a distribution-agnostic outlier detection technique that identifies extreme values based on their position in the empirical data distribution. By setting lower and upper percentile boundaries, values outside this range are categorized as outliers. These outliers can either be removed entirely or capped (Winsorization) by replacing them with the boundary values.",
    "subtopics": [
      "Percentiles and Quantile Boundaries",
      "Outlier Removal vs. Capping",
      "Winsorization (Capping)",
      "Distribution-Agnostic Detection"
    ],
    "advantages": [
      "It is distribution-agnostic and does not assume any specific statistical distribution (like normality) for the data.",
      "Winsorization preserves the overall sample size and avoids discarding potentially valuable information in other columns of the outlier rows."
    ],
    "disadvantages": [
      "The selection of the percentile thresholds (e.g., 1st and 99th) is subjective and requires manual visual inspection of the data.",
      "It is highly sensitive to sample size; in small datasets, the tail percentiles are unstable and unreliable.",
      "Winsorized outliers are kept in the dataset and can still exert influence on the model, albeit at a reduced magnitude."
    ],
    "bestPractices": [
      "Always visualize the data distribution using histograms and box plots before setting outlier thresholds.",
      "To prevent data leakage, compute the percentile thresholds on the training set and apply those same boundaries to the test set.",
      "Use Winsorization when outliers are genuine but extreme, and removal when they are known to be data entry errors.",
      "Do not apply the percentile method to categorical features; it should only be used on continuous numerical columns."
    ],
    "code": "import numpy as np\nimport pandas as pd\n\n# Compute percentile boundaries\nlower_limit = df['Height'].quantile(0.01)\nupper_limit = df['Height'].quantile(0.99)\n\n# Winsorization (Capping outliers using np.where)\ndf['Height'] = np.where(df['Height'] >= upper_limit,\n                        upper_limit,\n                        np.where(df['Height'] <= lower_limit,\n                                 lower_limit,\n                                 df['Height']))",
    "keyFormulas": [
      "L = Q_p(X)",
      "U = Q_{100-p}(X)",
      "\\hat{x}_i = \\begin{cases} L & \\text{if } x_i < L \\\\ U & \\text{if } x_i > U \\\\ x_i & \\text{otherwise} \\end{cases}"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary difference between outlier removal and Winsorization in the percentile method?",
        "answer": "Outlier removal deletes rows containing values outside the percentile bounds, reducing dataset size. Winsorization (capping) replaces those extreme values with the boundary values (L and U), retaining the rows."
      },
      {
        "question": "Why is the percentile method considered distribution-agnostic?",
        "answer": "It relies entirely on the empirical ranking of the data points (their percentile ranks) rather than assuming the data fits a specific probability distribution, such as a normal distribution."
      },
      {
        "question": "To prevent data leakage, how should percentile limits be applied to training and testing sets?",
        "answer": "Percentile boundaries (lower and upper limits) must be calculated using only the training set. These same fixed boundaries are then used to clip or filter both the training and testing sets."
      }
    ],
    "id": "percentile-outlier",
    "name": "Percentile Method / Winsorization",
    "lectureNum": 44,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "curse-of-dimensionality": {
    "summary": "The Curse of Dimensionality describes how adding features beyond an optimal point increases sparsity and computational cost, ultimately degrading model performance. As dimensions grow, the volume of the feature space increases exponentially, causing data points to become extremely sparse and distances between them to become nearly equidistant. This phenomenon causes models to overfit to noise, particularly degrading the performance of distance-based estimators. It serves as the primary motivation for dimensionality reduction techniques like feature selection and feature extraction.",
    "subtopics": [
      "Optimal number of features",
      "Data sparsity in high-dimensional space",
      "Distance metric degradation (equidistance)",
      "Dimensionality reduction (Feature Selection vs. Feature Extraction)",
      "Model overfitting due to noise features"
    ],
    "advantages": [
      "Reduces overfitting by eliminating irrelevant noise and redundant features from the dataset.",
      "Decreases computational cost, training time, and memory consumption during model fitting.",
      "Prevents distance metric degradation, maintaining the performance of distance-based algorithms like KNN."
    ],
    "disadvantages": [
      "Feature extraction techniques (like PCA) make model inputs less interpretable as they transform original features.",
      "Dimensionality reduction can lead to information loss if important features are accidentally discarded.",
      "Adds preprocessing complexity, requiring additional scaling steps (e.g., standardizing) and pipeline tuning."
    ],
    "bestPractices": [
      "Maintain a healthy data-to-feature ratio, aiming for at least 10–20 training samples per feature.",
      "Always standardize or scale features before applying dimensionality reduction to prevent scale dominance.",
      "Avoid using distance-based algorithms like KNN, K-Means, or SVM on high-dimensional data without first reducing dimensions.",
      "Compare training and test metrics to detect the optimal number of features and stop before test performance degrades.",
      "Choose feature selection (forward/backward) when original features must remain interpretable, and feature extraction (PCA) when combinations are acceptable."
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the primary reason distance-based algorithms like KNN fail in high-dimensional spaces?",
        "answer": "As the number of dimensions increases, the data points become highly sparse and the distance between any two points converges (they become nearly equidistant), making it impossible for the algorithm to distinguish between close and far neighbors."
      },
      {
        "question": "How does the volume of the feature space scale as features are added, and what does this require to maintain density?",
        "answer": "The volume of the feature space grows exponentially with each added feature, requiring an exponentially larger amount of training data to prevent the space from becoming sparse."
      },
      {
        "question": "What are the two main branches of dimensionality reduction mentioned as solutions to the Curse of Dimensionality, and how do they differ?",
        "answer": "Feature Selection (which selects a subset of the original features using methods like forward selection or backward elimination) and Feature Extraction (which projects features into a new, lower-dimensional space using methods like PCA)."
      }
    ],
    "id": "curse-of-dimensionality",
    "name": "Curse of Dimensionality",
    "lectureNum": 46,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "principle-component-analysis-pca": {
    "summary": "Principle Component Analysis (PCA) is an unsupervised dimensionality reduction technique that projects high-dimensional data onto a lower-dimensional subspace of orthogonal axes called principal components. By maximizing the variance of the projected data points, PCA preserves the maximum possible information while reducing dimensions. The principal components correspond to the eigenvectors of the covariance matrix, ordered by their corresponding eigenvalues which quantify the explained variance.",
    "subtopics": [
      "Orthogonal projection",
      "Variance maximization",
      "Covariance matrix",
      "Eigendecomposition",
      "Explained variance ratio"
    ],
    "advantages": [
      "Reduces storage and computational complexity by projecting data onto a lower-dimensional subspace.",
      "Helps mitigate overfitting in machine learning models by reducing the number of input features.",
      "Eliminates multicollinearity among features because the resulting principal components are orthogonal to each other."
    ],
    "disadvantages": [
      "The principal components are linear combinations of the original features, which makes the transformed features difficult to interpret.",
      "It is an unsupervised technique that does not consider the target label, potentially discarding low-variance but highly predictive features.",
      "Results in information loss during projection unless all principal components are retained."
    ],
    "bestPractices": [
      "Always standardize features (mean=0, variance=1) before applying PCA to prevent features with larger scales from dominating the components.",
      "Ensure the dataset is mean-centered before computing the covariance matrix so that principal components capture variance rather than the mean.",
      "Determine the optimal number of components by analyzing the cumulative explained variance ratio or using a scree plot.",
      "Do not treat PCA as a feature selection method, as it creates new synthetic projection features rather than selecting a subset of the original ones."
    ],
    "code": "from sklearn.preprocessing import StandardScaler\nfrom sklearn.decomposition import PCA\n\n# Standardize features and apply PCA to reduce to 2 components\nX_scaled = StandardScaler().fit_transform(X)\npca = PCA(n_components=2)\nX_pca = pca.fit_transform(X_scaled)",
    "keyFormulas": [
      "proj_{u}(x) = (u^T x) u",
      "Var(u^T X) = \\frac{1}{n} \\sum_{i=1}^{n} (u^T x_i - u^T \\bar{x})^2 = u^T C u",
      "\\max_{u} u^T C u \\quad \\text{s.t.} \\quad u^T u = 1",
      "C = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})(x_i - \\bar{x})^T",
      "C u = \\lambda u",
      "\\text{Explained Variance Ratio} = \\frac{\\lambda_k}{\\sum_{j=1}^{d} \\lambda_j}"
    ],
    "recallQuestions": [
      {
        "question": "What mathematical property of the projected data does PCA attempt to maximize, and why?",
        "answer": "PCA maximizes the variance of the projected data. Maximizing variance ensures that the data points remain as spread out as possible, thereby retaining the maximum amount of original information and distinguishing features in the lower-dimensional space."
      },
      {
        "question": "How are the principal components mathematically related to the covariance matrix of the dataset?",
        "answer": "The principal components are the eigenvectors of the covariance matrix. The first principal component corresponds to the eigenvector with the largest eigenvalue, the second to the second-largest, and so on, where the eigenvalues represent the amount of variance captured by each component."
      },
      {
        "question": "Why is feature standardization (using StandardScaler) a critical preprocessing step before running PCA?",
        "answer": "PCA is highly sensitive to the scale of the features because it identifies directions of maximum variance. If features are not standardized, a feature with a much larger scale or range will dominate the variance calculations, causing the principal components to align primarily with that feature regardless of its actual information content."
      },
      {
        "question": "What is the shape of the transformation matrix used to project centered data with shape (1000, 3) to 2 dimensions, and how is the projection computed?",
        "answer": "The transformation matrix has shape (3, 2), where the columns are the top two eigenvectors (principal components) of the covariance matrix. The projection is computed via matrix multiplication: X_new = X_centered * W, resulting in a shape of (1000, 2)."
      }
    ],
    "id": "principle-component-analysis-pca",
    "name": "Principle Component Analysis (PCA)",
    "lectureNum": 48,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "pca": {
    "summary": "Principal Component Analysis (PCA) is an unsupervised feature extraction technique that projects high-dimensional data onto a lower-dimensional space while preserving maximum variance. By computing the eigenvectors and eigenvalues of the data's covariance matrix, PCA finds orthogonal axes of maximum spread to construct new, uncorrelated features. This process is primarily used to speed up machine learning algorithms and enable 2D or 3D visualization of high-dimensional datasets.",
    "subtopics": [
      "Feature extraction vs. feature selection",
      "Variance maximization as information preservation",
      "Covariance matrix and eigen-decomposition",
      "Eigenvectors (principal components) and eigenvalues",
      "Explained variance ratio and scree plots"
    ],
    "advantages": [
      "Speeds up training and execution times of machine learning algorithms by reducing the number of input features.",
      "Enables human visualization of high-dimensional datasets by projecting them into 2D or 3D space.",
      "Eliminates multicollinearity by producing new features (principal components) that are mathematically orthogonal and uncorrelated."
    ],
    "disadvantages": [
      "Reduces interpretability because the principal components are linear combinations of the original features, losing direct real-world meaning.",
      "Can discard critical predictive features if the target variable's relationship is aligned with low-variance directions, due to its unsupervised nature.",
      "Highly sensitive to the scaling of original features and outliers, requiring careful standardization beforehand."
    ],
    "bestPractices": [
      "Always standardize features using StandardScaler before applying PCA so that high-magnitude variables do not disproportionately dominate the covariance matrix.",
      "Use a scree plot or cumulative explained variance ratio to select the number of components, typically aiming to retain 90-95% of the total variance.",
      "Do not apply PCA to categorical variables, as the algorithm assumes continuous numeric features."
    ],
    "code": "from sklearn.decomposition import PCA\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import Pipeline\n\npca_pipeline = Pipeline([\n    ('scaler', StandardScaler()),\n    ('pca', PCA(n_components=0.95))\n])\n\nX_reduced = pca_pipeline.fit_transform(X)",
    "keyFormulas": [
      "\\text{Variance} = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}{n}",
      "\\Sigma = \\frac{1}{m} \\sum_{i=1}^{m} (x^{(i)} - \\bar{x})(x^{(i)} - \\bar{x})^T",
      "\\Sigma v = \\lambda v",
      "Z = X W_k",
      "\\text{Explained Variance Ratio}_j = \\frac{\\lambda_j}{\\sum_{i=1}^{n} \\lambda_i}"
    ],
    "recallQuestions": [
      {
        "question": "What is the key difference between feature selection and feature extraction in dimensionality reduction?",
        "answer": "Feature selection chooses a subset of the original features without altering them. Feature extraction, like PCA, creates entirely new features (principal components) by projecting the data onto new directions that are linear combinations of the original features."
      },
      {
        "question": "Why is feature standardization using StandardScaler mandatory before running PCA?",
        "answer": "PCA finds directions of maximum variance. If features are on different scales (e.g., salary vs. age), the features with larger scales will naturally have much larger variance and dominate the principal components, even if they contain less informative pattern variation."
      },
      {
        "question": "How are eigenvalues and eigenvectors used to define principal components?",
        "answer": "Eigenvectors of the covariance matrix represent the directions of the principal components (axes of projection), while their corresponding eigenvalues indicate the magnitude of variance captured along each direction. The first principal component corresponds to the largest eigenvalue."
      },
      {
        "question": "What is the purpose of a scree plot when applying PCA?",
        "answer": "A scree plot displays the explained variance ratio for each principal component in descending order. It is used to identify the 'elbow' or 'knee' point where variance begins to level off, helping decide the optimal number of dimensions to retain."
      },
      {
        "question": "Why can PCA potentially hurt classification performance?",
        "answer": "PCA is an unsupervised technique and finds directions that maximize variance without considering class labels. The directions of maximum variance in the input features might not align with the directions that best separate the classes, which could lead to discarding low-variance dimensions that contain crucial predictive info."
      }
    ],
    "id": "pca",
    "name": "Principal Component Analysis (PCA)",
    "lectureNum": 47,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "principle-component-analysispca": {
    "summary": "Principal Component Analysis (PCA) is an unsupervised dimensionality reduction technique that projects high-dimensional data onto a new set of orthogonal axes, known as principal components. It accomplishes this by finding directions that maximize the variance of the projected data points, which correspond to the eigenvectors of the data's covariance matrix. This transformation helps accelerate downstream algorithms like K-Nearest Neighbors on high-dimensional datasets like MNIST by reducing computational overhead and noise.",
    "subtopics": [
      "Orthogonal projection",
      "Variance maximization",
      "Covariance matrix estimation",
      "Eigenvalue decomposition",
      "Explained variance ratio"
    ],
    "advantages": [
      "Speeds up training and prediction times for downstream distance-based models like KNN by reducing feature dimensionality.",
      "Mitigates the curse of dimensionality and filters out noise by discarding low-variance components.",
      "Eliminates multicollinearity by converting correlated features into orthogonal, linearly independent components."
    ],
    "disadvantages": [
      "Principal components are linear combinations of the original variables, making the transformed features difficult to interpret.",
      "Leads to information loss since components capturing lower variance are discarded during the projection.",
      "May not find optimal class-separating directions because it is an unsupervised method that does not consider labels.",
      "Fails to capture complex, non-linear structures in the underlying dataset."
    ],
    "bestPractices": [
      "Standardize features before applying PCA if they are on different scales, as PCA is highly sensitive to feature magnitudes.",
      "Initialize PCA with n_components=None to calculate all eigenvalues and inspect the full variance spectrum.",
      "Use a cumulative explained variance plot to find the elbow point and determine the optimal number of components.",
      "Retain enough principal components to capture a target total variance threshold, typically between 90% and 95%."
    ],
    "code": "from sklearn.decomposition import PCA\n\npca = PCA(n_components=100)\nX_train_trf = pca.fit_transform(X_train)\nX_test_trf = pca.transform(X_test)",
    "keyFormulas": [
      "Covariance Matrix: C = \\frac{1}{n} Z^T Z",
      "Eigenvalue Equation: C v = \\lambda v",
      "Projected Variance: \\text{Var}(Xw) = w^T C w",
      "Projection: X_{reduced} = X W_k",
      "Explained Variance Ratio: \\frac{\\lambda_i}{\\sum_{j=1}^{d} \\lambda_j}"
    ],
    "recallQuestions": [
      {
        "question": "How are principal components geometrically related to each other?",
        "answer": "All principal components are orthogonal (perpendicular) to each other, forming a new set of independent axes."
      },
      {
        "question": "Why is PCA considered an unsupervised technique?",
        "answer": "PCA identifies directions of maximum variance using only the feature matrix X, without taking class labels (y) into account."
      },
      {
        "question": "What mathematical relationship exists between the eigenvalues and explained variance in PCA?",
        "answer": "The eigenvalue corresponding to an eigenvector represents the amount of variance captured along that principal component direction, and the sum of eigenvalues represents the total variance."
      },
      {
        "question": "Under what condition does PCA fail to capture the underlying structure of a dataset?",
        "answer": "PCA fails when the relationships between variables are highly non-linear, as it can only identify linear combinations of the original features."
      }
    ],
    "id": "principle-component-analysispca",
    "name": "Principle Component Analysis(PCA)",
    "lectureNum": 49,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "simple-linear-regression": {
    "summary": "Simple Linear Regression models the linear relationship between a single independent feature and a continuous dependent target using the equation y = mx + b. The model is trained by minimizing the Mean Squared Error (MSE) cost function, which represents the average of the squared differences between actual and predicted values. During training, gradient descent iteratively updates the slope (m) and intercept (b) using simultaneous parameter update equations to find the line of best fit.",
    "subtopics": [
      "One Feature and Target Setup",
      "Mean Squared Error (MSE) Cost Function",
      "Gradient Descent and Parameter Updates",
      "Overfitting and L1/L2 Regularization"
    ],
    "advantages": [
      "Highly interpretable coefficients where the slope directly represents the target change per unit of feature change",
      "Extremely fast to train, serving as a clean and simple baseline model",
      "Easy to visualize, facilitating clear intuitive understanding of training and optimization process"
    ],
    "disadvantages": [
      "Assumes a strictly linear relationship, making it unsuitable for complex non-linear patterns without feature engineering",
      "Highly sensitive to outliers, which can disproportionately skew the slope and intercept of the best-fit line"
    ],
    "bestPractices": [
      "Always update the slope (m) and intercept (b) simultaneously during gradient descent to prevent mathematical inconsistency",
      "Carefully tune the learning rate alpha to avoid slow convergence or divergence where cost increases",
      "Apply regularization penalties to prevent overfitting when expanding input features using polynomial terms",
      "Pass a 2D array or DataFrame to the predict method to avoid ValueErrors when performing single-sample predictions"
    ],
    "code": "from sklearn.linear_model import LinearRegression\n\n# Initialize and fit the model\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\n\n# Predict on the test set\npredictions = model.predict(X_test)\n\n# Predict on a single sample (must use 2D slicing to avoid ValueError)\nsingle_pred = model.predict(X_test.iloc[0:1])",
    "keyFormulas": [
      "y = mx + b",
      "J(m, b) = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - (mx_i + b))^2",
      "\\frac{\\partial J}{\\partial m} = -\\frac{2}{n} \\sum_{i=1}^{n} x_i (y_i - \\hat{y}_i)",
      "\\frac{\\partial J}{\\partial b} = -\\frac{2}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)",
      "m := m - \\alpha \\frac{\\partial J}{\\partial m}",
      "b := b - \\alpha \\frac{\\partial J}{\\partial b}",
      "J_{reg} = J + \\lambda m^2"
    ],
    "recallQuestions": [
      {
        "question": "What is the hypothesis equation for Simple Linear Regression used in the lecture, and what do the parameters represent?",
        "answer": "The equation is y = mx + b, where y is the predicted target (placement package), x is the input feature (CGPA), m is the slope (representing weightage), and b is the intercept."
      },
      {
        "question": "Why must the parameter updates for slope (m) and intercept (b) be performed simultaneously during gradient descent?",
        "answer": "Updating one parameter before calculating the gradient of the other results in a mixed gradient computed with a combination of old and new parameters. This is mathematically incorrect and fails to optimize the cost function properly."
      },
      {
        "question": "What error occurs in scikit-learn when you call predict() with a 1D array or Series like X_test.iloc[0], and how do you resolve it?",
        "answer": "It raises a ValueError stating that a 2D array is expected but a 1D array was received. It can be resolved by passing a 2D slice like X_test.iloc[0:1] or reshaping the 1D input into a 2D array."
      },
      {
        "question": "How does regularization prevent overfitting when polynomial features are introduced in simple linear regression?",
        "answer": "Regularization adds a penalty term (such as lambda * m^2) to the cost function. This penalizes large values of the parameters, keeping the weights small and preventing the model from capturing noise or overfitting to the training data."
      }
    ],
    "id": "simple-linear-regression",
    "name": "Simple Linear Regression",
    "lectureNum": 50,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "feature-construction": {
    "summary": "Feature construction manually derives new features from existing columns using arithmetic and domain knowledge, such as combining siblings and parents to get family size. Feature splitting breaks down non-atomic columns, like splitting name strings on delimiters, to isolate hidden predictive indicators. On the Titanic dataset, constructing family types and extracting titles (and flags like marital status) improves the accuracy of models like Logistic Regression.",
    "subtopics": [
      "Feature Construction via Arithmetic Combinations",
      "Feature Splitting using Vectorized String Parsing",
      "Constructing Family_size and Family_type Categories",
      "Extracting Title and Deriving Marital Status (Is_Married)",
      "Evaluating Engineered Features using cross_val_score"
    ],
    "advantages": [
      "Exposes non-linear relationships and interactions to simpler linear models (like Logistic Regression) without increasing model complexity.",
      "Extracts hidden structured information from raw, concatenated text columns (e.g., titles from names).",
      "Reduces noise by grouping sparse or continuous values into meaningful domain-justified categories."
    ],
    "disadvantages": [
      "Requires extensive manual domain analysis and custom coding, making it difficult to automate.",
      "Risk of overfitting if too many noisy or redundant constructed features are introduced.",
      "High sensitivity to formatting variations and edge cases in raw data (e.g., missing titles or unexpected string structures)."
    ],
    "bestPractices": [
      "Include the passenger themselves when constructing family size features by adding the '+1' offset.",
      "Use domain-justified thresholds when binning continuous features to avoid arbitrary categories.",
      "Employ vectorized pandas `.str.split(expand=True)` operations instead of slow lambda `.apply()` functions for string parsing.",
      "Avoid chained assignment and the resulting SettingWithCopyWarning by using the `.loc` accessor for conditional feature creation."
    ],
    "code": "import pandas as pd\n\n# Feature Construction\ndf['Family_size'] = df['SibSp'] + df['Parch'] + 1\n\ndef get_family_type(size):\n    if size == 1:\n        return 0\n    elif size <= 4:\n        return 1\n    else:\n        return 2\n\ndf['Family_type'] = df['Family_size'].apply(get_family_type)\n\n# Feature Splitting & Derivation\ndf['Title'] = df['Name'].str.split(', ', expand=True)[1].str.split('.', expand=True)[0]\ndf['Is_Married'] = 0\ndf.loc[df['Title'] == 'Mrs', 'Is_Married'] = 1",
    "keyFormulas": [
      "Family_size = SibSp + Parch + 1",
      "Family_type = \\begin{cases} 0 & \\text{if } Family\\_size = 1 \\\\ 1 & \\text{if } 1 < Family\\_size \\le 4 \\\\ 2 & \\text{if } Family\\_size > 4 \\end{cases}"
    ],
    "recallQuestions": [
      {
        "question": "Why is the +1 term added to the Family_size formula in the Titanic dataset?",
        "answer": "The +1 term accounts for the passenger themselves, ensuring solo passengers are correctly marked as family size 1 instead of 0."
      },
      {
        "question": "How does Feature Construction differ from Feature Transformation?",
        "answer": "Feature construction creates brand new features from existing columns using arithmetic or domain logic, whereas feature transformation modifies existing feature distributions or representations."
      },
      {
        "question": "What pandas method parameter is used to split a single string column into multiple columns in a DataFrame?",
        "answer": "The `expand=True` parameter in the `str.split()` method returns a DataFrame with separate columns instead of a Series of lists."
      },
      {
        "question": "How should a SettingWithCopyWarning be resolved when creating a binary feature conditionally?",
        "answer": "Instead of using chained indexers like `df['col'].loc[cond] = val`, use `df.loc[cond, 'col'] = val` to modify the DataFrame directly."
      }
    ],
    "id": "feature-construction",
    "name": "Feature Construction & Feature Splitting",
    "lectureNum": 45,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "multiple-linear-regression": {
    "summary": "Multiple Linear Regression models the relationship between multiple independent features and a continuous target by fitting a hyperplane. The model parameters can be optimized iteratively using gradient descent or solved directly using the closed-form Normal Equation. When using gradient descent, feature normalization is crucial to ensure efficient convergence, while regularization techniques like Ridge and Lasso are employed to prevent overfitting.",
    "subtopics": [
      "Matrix formulation of hypothesis",
      "Ordinary Least Squares (OLS) cost function",
      "Normal Equation closed-form solution",
      "Gradient descent optimization with simultaneous updates",
      "Feature scaling and normalization",
      "Overfitting and regularization (L1/L2 penalties)"
    ],
    "advantages": [
      "Highly interpretable coefficients that indicate the impact of each feature on the target.",
      "Computationally fast to train and serves as an excellent baseline regression model.",
      "Closed-form solution (Normal Equation) calculates optimal weights directly without hyperparameter tuning."
    ],
    "disadvantages": [
      "Assumes a linear relationship between features and the target, which is often violated in real-world data.",
      "Highly sensitive to multicollinearity, which makes coefficient estimates unstable and hard to interpret.",
      "Matrix inversion in the Normal Equation is computationally expensive when the number of features is very large."
    ],
    "bestPractices": [
      "Standardize or normalize features before running gradient descent to prevent slow convergence.",
      "Do not apply regularization penalties to the intercept term (bias), only to feature coefficients.",
      "Simultaneously update all weights during gradient descent iterations to avoid using stale parameters.",
      "Use L1 (Lasso) regularization for feature selection and L2 (Ridge) to manage multicollinearity and prevent overfitting."
    ],
    "code": "from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)",
    "keyFormulas": [
      "\\hat{Y} = X \\beta",
      "\\beta = (X^T X)^{-1} X^T y",
      "E = e^T e = (y - \\hat{y})^T (y - \\hat{y})",
      "J(w) = \\frac{1}{2m} \\sum_{i=1}^{m} (\\hat{y}^{(i)} - y^{(i)})^2",
      "w_j := w_j - \\alpha \\frac{\\partial J}{\\partial w_j}"
    ],
    "recallQuestions": [
      {
        "question": "What is the closed-form solution (Normal Equation) for Multiple Linear Regression, and what are the dimensions of its components?",
        "answer": "The closed-form solution is \\beta = (X^T X)^{-1} X^T y. If X has shape n \\times (m+1) (including the intercept column of 1s) and y has shape n \\times 1, then the parameter vector \\beta has a shape of (m+1) \\times 1."
      },
      {
        "question": "Why must weights be updated simultaneously rather than sequentially during gradient descent?",
        "answer": "Sequential updates use newly updated weights to calculate the gradients of remaining weights within the same iteration. This uses stale/incorrect information, breaks the mathematical formulation, and prevents proper convergence."
      },
      {
        "question": "How do L1 (Lasso) and L2 (Ridge) regularization handle feature weights differently?",
        "answer": "L1 regularization adds an absolute value penalty which can shrink coefficients exactly to zero, performing feature selection. L2 regularization adds a squared magnitude penalty which shrinks coefficients toward zero but never exactly to zero."
      }
    ],
    "id": "multiple-linear-regression",
    "name": "Multiple Linear Regression",
    "lectureNum": 54,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "simple-lr-math": {
    "summary": "Simple Linear Regression finds the line of best fit by solving for slope (m) and intercept (b) that minimize the Sum of Squared Errors (SSE) cost function. This optimization can be done via a one-shot closed-form Ordinary Least Squares (OLS) calculation or through iterative Gradient Descent updates. The closed-form solution leverages calculus to compute parameters directly from feature averages, while Gradient Descent steps downhill toward the cost minimum.",
    "subtopics": [
      "Ordinary Least Squares (OLS) closed-form solution",
      "Sum of Squared Errors (SSE) cost function",
      "Derivation of intercept (b) and slope (m)",
      "Gradient descent parameter updates",
      "L1 (Lasso) and L2 (Ridge) regularization"
    ],
    "advantages": [
      "Provides an exact, one-shot mathematical solution via OLS without needing iterative optimization or hyperparameter tuning",
      "Extremely interpretable parameters where the slope represents the direct change in target per unit change in input",
      "Very fast to train and serves as a primary baseline model for regression tasks"
    ],
    "disadvantages": [
      "Highly sensitive to outlier data points since squaring the error terms penalizes large errors quadratically",
      "Computing the closed-form matrix solution is computationally expensive for datasets with many features",
      "Assumes a strictly linear relationship, rendering it incapable of capturing non-linear patterns without feature transformation"
    ],
    "bestPractices": [
      "Verify the assumption of linearity between the input feature and target variable before training",
      "Standardize features using StandardScaler when optimization is done via iterative Gradient Descent to speed up convergence",
      "Use scikit-learn's LinearRegression for closed-form OLS and SGDRegressor when implementing gradient descent",
      "Apply Ridge or Lasso regularization to penalize large weights and prevent overfitting as model complexity grows"
    ],
    "code": "from sklearn.linear_model import LinearRegression\nmodel = LinearRegression()\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)",
    "keyFormulas": [
      "E = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2",
      "b = \\bar{y} - m\\bar{x}",
      "m = \\frac{\\sum_{i=1}^{n} (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{n} (x_i - \\bar{x})^2}",
      "E(m) = \\sum_{i=1}^{n} (y_i - m x_i)^2 \\text{ (assuming } b=0\\text{)}",
      "E(b) = \\sum_{i=1}^{n} (y_i - x_i - b)^2 \\text{ (assuming } m=1\\text{)}"
    ],
    "recallQuestions": [
      {
        "question": "What is the OLS closed-form formula for the intercept (b) in Simple Linear Regression?",
        "answer": "b = \\bar{y} - m\\bar{x}, where \\bar{y} is the mean of target values, \\bar{x} is the mean of input values, and m is the slope."
      },
      {
        "question": "Why is the error squared in the Sum of Squared Errors (SSE) cost function?",
        "answer": "Squaring the errors prevents positive and negative errors from canceling each other out, and it penalizes larger errors more heavily, leading to a smooth, convex parabola with a single global minimum."
      },
      {
        "question": "How are the slope (m) and intercept (b) iteratively updated using Gradient Descent?",
        "answer": "They are updated in the direction of steepest descent: m := m - \\alpha * (\\partial E / \\partial m) and b := b - \\alpha * (\\partial E / \\partial b), where \\alpha is the learning rate."
      }
    ],
    "id": "simple-lr-math",
    "name": "Simple LR Mathematical Formulation",
    "lectureNum": 51,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "linear-regression": {
    "summary": "Linear Regression is a parametric, supervised machine learning algorithm that models the relationship between features and a continuous target by fitting a line or hyperplane of best fit. The Ordinary Least Squares (OLS) method minimizes the sum of squared residuals to find the optimal coefficients (weights) and intercept (offset). Simple linear regression maps a single feature (like CGPA) to a target (like LPA), while multiple linear regression extends this to multiple features (like CGPA and IQ). Model performance is typically evaluated using metrics such as Mean Absolute Error (MAE), Mean Squared Error (MSE), and R2 Score.",
    "subtopics": [
      "Simple Linear Regression (2D Line fitting)",
      "Multiple Linear Regression (Hyperplane / 3D Plane fitting)",
      "Ordinary Least Squares (OLS) optimization",
      "Model Parameters: Coefficients (Weights) and Intercept (Offset)",
      "Evaluation Metrics (MAE, MSE, R2 Score)",
      "Model Assumptions and Pitfalls (Outliers, Multicollinearity, and Scaling)"
    ],
    "advantages": [
      "Highly interpretable parameters: Coefficients directly indicate the direction and strength of each feature's effect on the target, holding other features constant.",
      "Fast training and inference: Computed via efficient closed-form equations (OLS matrix algebra) or linear solver methods.",
      "Ideal baseline model: Simple to implement and acts as a standard benchmark for evaluating more complex models."
    ],
    "disadvantages": [
      "Linear relationship assumption: Cannot capture non-linear relationships natively, which can lead to model underfitting.",
      "Outlier sensitivity: Squaring residuals penalizes large errors heavily, meaning a few outliers can severely skew the line of best fit.",
      "Susceptibility to multicollinearity: Highly correlated features make coefficient estimates unstable and hard to interpret."
    ],
    "bestPractices": [
      "Apply feature scaling (e.g., StandardScaler or MinMaxScaler) in multiple linear regression to avoid numerical instability.",
      "Examine residual plots to confirm errors are randomly and normally distributed around zero with no apparent patterns.",
      "Inspect the learned coefficients and intercept for domain sanity checks to ensure the weights make physical sense.",
      "Retain the intercept parameter unless there is a strong physical justification to force predictions through the origin."
    ],
    "code": "from sklearn.linear_model import LinearRegression\nfrom sklearn.metrics import mean_squared_error, r2_score\n\n# Initialize and train model\nlr = LinearRegression()\nlr.fit(X_train, y_train)\n\n# Predict and evaluate\ny_pred = lr.predict(X_test)\nprint(\"Coefficients:\", lr.coef_)\nprint(\"Intercept:\", lr.intercept_)\nprint(\"MSE:\", mean_squared_error(y_test, y_pred))\nprint(\"R2:\", r2_score(y_test, y_pred))",
    "keyFormulas": [
      "Y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\dots + \\beta_n X_n",
      "\\text{Residual} = y_i - \\hat{y}_i",
      "RSS = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2",
      "b_1 = \\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})(y_i - \\bar{y})}{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}",
      "B = (X^TX)^{-1}X^TY"
    ],
    "recallQuestions": [
      {
        "question": "What is the physical interpretation of coefficient \\beta_1 in the model: lpa = \\beta_0 + \\beta_1 * cgpa + \\beta_2 * iq?",
        "answer": "\\beta_1 represents the average change in the target variable (lpa) for every one-unit increase in cgpa, holding all other features (iq) constant."
      },
      {
        "question": "How does the Ordinary Least Squares (OLS) cost function treat large vs. small errors?",
        "answer": "OLS minimizes the sum of squared residuals, which penalizes larger errors much more severely than smaller ones, making the model highly sensitive to outliers."
      },
      {
        "question": "What does a visible curve or non-random pattern in a residual plot indicate about a linear regression model?",
        "answer": "A non-random pattern indicates that the assumption of linearity is violated and that the model is missing a non-linear relationship in the data."
      },
      {
        "question": "Why is feature scaling important for multiple linear regression?",
        "answer": "When features have wildly different ranges (e.g., salary vs. age), the coefficients can become extremely small or large, leading to potential numerical instability during optimization."
      }
    ],
    "id": "linear-regression",
    "name": "Linear Regression (Simple & Multiple)",
    "lectureNum": 53,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "multiple-lr-scratch": {
    "summary": "This card details the scratch implementation of Multiple Linear Regression using the analytical closed-form solution (Normal Equation) in NumPy. By prepending a column of ones to the feature matrix, the bias and weight parameters are calculated simultaneously. The resulting custom estimator replicates the API and results of scikit-learn's LinearRegression.",
    "subtopics": [
      "The Intercept Trick (inserting ones column)",
      "Closed-form Ordinary Least Squares (Normal Equation)",
      "NumPy matrix transposition and inversion",
      "Separating intercept from coefficients",
      "Vectorized predictions using dot products"
    ],
    "advantages": [
      "Does not require tuning hyperparameters like learning rate or training epochs.",
      "Directly computes the mathematically optimal global minimum in a single step.",
      "Highly efficient for datasets where the number of features is relatively small."
    ],
    "disadvantages": [
      "Computing matrix inversion is computationally intensive for high-dimensional feature spaces.",
      "Fails if the feature matrix transpose-product is singular (non-invertible) due to multicollinearity.",
      "Requires loading the entire dataset into memory, making it unscalable for extremely large datasets."
    ],
    "bestPractices": [
      "Prepending the ones column using np.insert on axis 1 must be done before coefficient estimation.",
      "Use separate properties for coef_ and intercept_ to ensure compatibility with scikit-learn APIs.",
      "Avoid highly correlated features to prevent numerical instability during matrix inversion.",
      "Perform predictions using vectorized matrix dot products rather than slow iterative loops."
    ],
    "code": "import numpy as np\n\nclass MeraLR:\n    def __init__(self):\n        self.coef_ = None\n        self.intercept_ = None\n\n    def fit(self, X_train, y_train):\n        X_train = np.insert(X_train, 0, 1, axis=1)\n        betas = np.linalg.inv(np.dot(X_train.T, X_train)).dot(X_train.T).dot(y_train)\n        self.intercept_ = betas[0]\n        self.coef_ = betas[1:]\n\n    def predict(self, X_test):\n        return np.dot(X_test, self.coef_) + self.intercept_",
    "keyFormulas": [
      "\\beta = (X^T X)^{-1} X^T Y",
      "y = \\beta_0 + \\beta_1 x_1 + \\beta_2 x_2 + \\dots + \\beta_n x_n"
    ],
    "recallQuestions": [
      {
        "question": "How is the bias term (intercept) incorporated into the feature matrix in this scratch implementation?",
        "answer": "A column of ones is prepended to the feature matrix using `np.insert(X, 0, 1, axis=1)`, allowing the intercept to be calculated alongside the feature weights in a single matrix operation."
      },
      {
        "question": "What mathematical equation is solved to compute the coefficients in the scratch `fit` method, and how is it implemented in NumPy?",
        "answer": "The Normal Equation $\\beta = (X^T X)^{-1} X^T Y$ is solved. In NumPy, it is implemented as: `np.linalg.inv(np.dot(X_train.T, X_train)).dot(X_train.T).dot(y_train)`."
      },
      {
        "question": "What is a major limitation of using the closed-form Normal Equation to fit a linear regression model compared to Gradient Descent?",
        "answer": "It requires inverting the matrix $X^T X$. If the number of features is extremely large, matrix inversion becomes computationally expensive and slow, and it fails if $X^T X$ is singular (non-invertible) due to multicollinearity."
      }
    ],
    "id": "multiple-lr-scratch",
    "name": "Multiple LR Code From Scratch",
    "lectureNum": 55,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "gradient-descent": {
    "summary": "Gradient Descent is an iterative optimization algorithm that minimizes a loss function by updating parameters in the opposite direction of the gradient. The variations—Batch GD, Stochastic GD (SGD), and Mini-batch GD—differ in the amount of training data used to compute the gradient before each parameter update. Batch GD uses the entire dataset for stable but slow updates, SGD uses a single random sample for fast but noisy steps, and Mini-batch GD strikes a balance by updating on small data chunks.",
    "subtopics": [
      "Batch Gradient Descent",
      "Stochastic Gradient Descent (SGD)",
      "Mini-batch Gradient Descent",
      "Learning Rate (eta)",
      "Epochs vs Iterations",
      "Feature Scaling (Contour Impact)"
    ],
    "advantages": [
      "Batch GD: Provides stable, monotonic convergence to the global minimum for convex optimization problems.",
      "SGD: Highly computationally efficient per update, enables online learning, and its random noise can help escape shallow local minima.",
      "Mini-batch GD: Balances speed and stability by leveraging vectorized matrix operations on modern hardware."
    ],
    "disadvantages": [
      "Batch GD is computationally impractical for large datasets as each update requires a full pass over all data.",
      "SGD's high gradient variance causes the parameter path to fluctuate wildly, preventing exact convergence without learning rate decay.",
      "Mini-batch GD introduces additional hyperparameters (like batch size) that require tuning."
    ],
    "bestPractices": [
      "Scale features (e.g., standard scaling) before running gradient descent to prevent stretched elliptical contours that cause slow, oscillating convergence.",
      "Shuffle the dataset before every epoch for SGD and Mini-batch GD to avoid learning spurious patterns from ordered samples.",
      "Apply a learning rate decay scheduler to gradually reduce step size (eta) over epochs to help parameters settle at the minimum.",
      "Monitor loss curves during training; an exploding loss suggests the learning rate is too high, while a flat line suggests it is too low."
    ],
    "code": "from sklearn.linear_model import SGDRegressor\n\nsgd_reg = SGDRegressor(max_iter=1000, tol=1e-3, penalty=None, eta0=0.01)\nsgd_reg.fit(X_train_scaled, y_train)",
    "keyFormulas": [
      "L(m, b) = \\sum (y_i - (m x_i + b))^2",
      "\\text{slope}_b = -2 \\sum (y_i - (m x_i + b))",
      "\\text{slope}_m = -2 \\sum (y_i - (m x_i + b)) x_i",
      "b = b - \\eta \\cdot \\text{slope}_b",
      "m = m - \\eta \\cdot \\text{slope}_m"
    ],
    "recallQuestions": [
      {
        "question": "How does feature scaling affect the contours of the loss function and the convergence of Gradient Descent?",
        "answer": "Without feature scaling, the cost function contours are stretched into elongated ellipses, causing gradient updates to oscillate heavily and converge slowly. Standardizing features makes the contours circular, allowing gradient descent to take a direct, faster path to the minimum."
      },
      {
        "question": "What is the difference in parameter updates per epoch between Batch GD, Stochastic GD (SGD), and Mini-batch GD?",
        "answer": "Batch GD performs 1 update per epoch using the entire dataset. SGD performs m updates per epoch (where m is the dataset size), updating parameters after every single random sample. Mini-batch GD performs m/b updates per epoch (where b is batch size), updating after each small subset of samples."
      },
      {
        "question": "Why is a learning rate decay schedule particularly important for Stochastic Gradient Descent (SGD)?",
        "answer": "Because SGD updates parameters using only a single random sample at a time, its path is highly noisy and will oscillate around the minimum instead of converging. Gradually decaying the learning rate (eta) over epochs shrinks the step size, allowing the parameters to settle closely into the minimum."
      },
      {
        "question": "What loss function formulation is used in the lecture's mathematical formulation, and how does its gradient computation differ from Mean Squared Error (MSE)?",
        "answer": "The lecture uses the Sum of Squared Errors (SSE): L = sum(y_i - (m*x_i + b))^2. Consequently, the gradient computations do not divide by the number of samples (m), resulting in the slope updates being multiplied by the sum of residuals rather than their average."
      }
    ],
    "id": "gradient-descent",
    "name": "Gradient Descent Variations",
    "lectureNum": 57,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "linear-assumptions": {
    "summary": "Linear Regression relies on five core assumptions—linearity, no multicollinearity, normality of residuals, homoscedasticity, and no autocorrelation—to ensure that coefficient estimates are unbiased and hypothesis tests are statistically valid. If these assumptions are violated, standard errors can be underestimated, coefficients can become highly unstable, and model predictions may be misleading. Practitioners diagnose these assumptions using visual plots like pairplots, Q-Q plots, and residual scatter plots, alongside statistical tests like VIF, Breusch-Pagan, and Durbin-Watson.",
    "subtopics": [
      "Linearity of Feature-Target Relationships",
      "No Multicollinearity (Variance Inflation Factor)",
      "Normality of Residuals (Q-Q Plots and Histograms)",
      "Homoscedasticity (Constant Residual Variance)",
      "No Autocorrelation of Residuals (Durbin-Watson Test)"
    ],
    "advantages": [
      "Ensures that coefficient estimates are minimum variance unbiased estimators (MVUE).",
      "Provides a sound mathematical basis for conducting hypothesis tests (t-tests, F-tests) and constructing confidence intervals.",
      "Aids in debugging model performance by identifying structural mismatch, redundant features, or ordering effects."
    ],
    "disadvantages": [
      "Real-world data rarely satisfies all five assumptions perfectly, necessitating transformations or more complex model types.",
      "Statistical tests for assumptions (such as Jarque-Bera or Breusch-Pagan) are highly sensitive to sample size, often flagging minor, practically negligible violations in large datasets.",
      "Visual diagnostics are subjective and require expertise to interpret correctly, particularly on small or highly noisy datasets."
    ],
    "bestPractices": [
      "Verify linearity for every individual feature against the target using scatter plots or pairplots rather than checking only overall model fit.",
      "Calculate the Variance Inflation Factor (VIF) for all independent variables, where a VIF > 5 indicates problematic multicollinearity.",
      "Check the normality of the residuals (errors) rather than incorrectly expecting the input features or target variable itself to be normally distributed.",
      "Plot residuals against predicted values to inspect for a funnel/bowtie shape (heteroscedasticity) and confirm using the Breusch-Pagan test.",
      "Use the Durbin-Watson statistic to check for autocorrelation of error terms, aiming for a value close to 2 to confirm independence."
    ],
    "code": "import pandas as pd\nfrom sklearn.linear_model import LinearRegression\nfrom statsmodels.stats.outliers_influence import variance_inflation_factor\nfrom statsmodels.stats.diagnostic import het_breuschpagan\nfrom statsmodels.stats.stattools import durbin_watson\n\n# Fit Linear Regression model\nmodel = LinearRegression()\nmodel.fit(X, y)\ny_pred = model.predict(X)\nresiduals = y - y_pred\n\n# 1. Check Multicollinearity (VIF)\nvifs = [variance_inflation_factor(X.values, i) for i in range(X.shape[1])]\n\n# 2. Check Homoscedasticity (Breusch-Pagan test)\n# het_breuschpagan returns: (lm, lm_pvalue, fvalue, f_pvalue)\nbp_pvalue = het_breuschpagan(residuals, X)[1]\n\n# 3. Check Autocorrelation (Durbin-Watson)\ndw_stat = durbin_watson(residuals)",
    "keyFormulas": [
      "y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_2 + \\dots + \\beta_n X_n + \\varepsilon",
      "e_i = y_i - \\hat{y}_i",
      "\\text{VIF}_j = \\frac{1}{1 - R_j^2}",
      "d = \\frac{\\sum_{t=2}^{T} (e_t - e_{t-1})^2}{\\sum_{t=1}^{T} e_t^2}"
    ],
    "recallQuestions": [
      {
        "question": "Why does multicollinearity make the coefficient estimates of a Linear Regression model unstable?",
        "answer": "When independent variables are highly correlated, the model cannot isolate the individual effect of one feature on the target while holding other features constant. This inflates the standard errors of the coefficients, making them highly sensitive to small changes in the data."
      },
      {
        "question": "Is it a requirement that the target variable y itself must be normally distributed for Linear Regression?",
        "answer": "No, the target variable does not need to be normally distributed. The assumption of normality applies strictly to the residuals (errors) of the model, which is necessary for valid hypothesis testing and confidence intervals."
      },
      {
        "question": "What visual pattern in a plot of residuals versus predicted values indicates heteroscedasticity, and how is it interpreted?",
        "answer": "A funnel or cone shape (where the spread of residuals widens or narrows as predicted values increase) indicates heteroscedasticity. It means the variance of the error terms is not constant, violating the homoscedasticity assumption."
      },
      {
        "question": "How is the Durbin-Watson statistic interpreted when checking for autocorrelation?",
        "answer": "A Durbin-Watson value of approximately 2 indicates no autocorrelation. Values significantly below 2 (close to 0) indicate positive autocorrelation, while values significantly above 2 (close to 4) indicate negative autocorrelation."
      },
      {
        "question": "Why is it incorrect to check linearity only on the overall model predictions rather than per feature?",
        "answer": "Linearity must hold for each individual input feature against the target. A single feature can have a non-linear relationship (e.g., quadratic) that gets masked or averages out in overall model metrics, leading to structural underfitting."
      }
    ],
    "id": "linear-assumptions",
    "name": "Assumptions of Linear Regression",
    "lectureNum": 56,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "mini-batch-gradient-descent": {
    "summary": "Mini-Batch Gradient Descent is an optimization algorithm that splits the training dataset into small, fixed-size batches and updates model parameters after processing each batch. It serves as a practical compromise between the computational stability of Full Batch Gradient Descent and the speed of Stochastic Gradient Descent. By calculating gradients over mini-batches, it leverages vectorized operations for hardware efficiency while introducing noisy gradient estimates that help the model escape shallow local minima.",
    "subtopics": [
      "Batch size selection (powers of 2)",
      "Epoch vs. iteration definitions",
      "Random data shuffling per epoch",
      "L2 regularization scaling factor",
      "Incremental learning using partial_fit"
    ],
    "advantages": [
      "Offers faster convergence and more parameter updates per epoch than Batch Gradient Descent.",
      "Reduces gradient variance and path oscillation compared to pure Stochastic Gradient Descent through batch averaging.",
      "Enables hardware acceleration (GPUs) by utilizing vectorized operations on power-of-two batch sizes.",
      "Introduces gradient noise that acts as implicit regularization, helping the optimizer escape shallow local minima."
    ],
    "disadvantages": [
      "Adds hyperparameters to tune, including batch size (b) and a sensitive learning rate.",
      "Increases susceptibility to poor local minima or oscillation if proper random shuffling is not performed before every epoch.",
      "Requires careful handling of the final partial batch when the dataset size (m) is not perfectly divisible by the batch size (b)."
    ],
    "bestPractices": [
      "Unconditionally shuffle the dataset at the start of each training epoch to avoid training cycle oscillation.",
      "Scale the regularization penalty term using the total dataset size (m), not the mini-batch size (b).",
      "Select mini-batch sizes in powers of two (e.g., 32, 64, 128, 256) to leverage hardware accelerator optimizations.",
      "Evaluate the loss function on the full dataset or validation set at the end of each epoch to get an accurate convergence signal.",
      "Use scikit-learn's SGDRegressor or SGDClassifier with the partial_fit method to process data incrementally in mini-batches."
    ],
    "code": "import numpy as np\nfrom sklearn.linear_model import SGDRegressor\n\n# Instantiate estimator\nmodel = SGDRegressor()\n\n# Generate dummy data\nX = np.random.randn(1000, 10)\ny = np.random.randn(1000)\n\n# Perform one epoch of mini-batch gradient descent\nbatch_size = 32\nfor i in range(0, len(X), batch_size):\n    X_batch = X[i:i+batch_size]\n    y_batch = y[i:i+batch_size]\n    model.partial_fit(X_batch, y_batch)",
    "keyFormulas": [
      "\\theta_j := \\theta_j - \\alpha \\left[ \\frac{1}{b} \\sum_{i=1}^{b} \\left( h_\\theta(x^{(i)}) - y^{(i)} \\right) x_j^{(i)} + \\frac{\\lambda}{m} \\theta_j \\right]",
      "\\text{Iterations per Epoch} = \\lceil m / b \\rceil"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary difference in how Batch, Stochastic, and Mini-Batch Gradient Descent update model parameters?",
        "answer": "The difference lies in the number of samples used to compute the gradient for each parameter update: Batch GD uses the entire dataset, Stochastic GD uses a single random sample, and Mini-Batch GD uses a small, fixed-size chunk of data."
      },
      {
        "question": "Why must the L2 regularization penalty be scaled by the total dataset size (m) instead of the batch size (b)?",
        "answer": "Scaling by the total dataset size (m) ensures that the regularization strength remains consistent and independent of the chosen mini-batch size."
      },
      {
        "question": "What is the purpose of shuffling the dataset at the start of every epoch in Mini-Batch Gradient Descent?",
        "answer": "Shuffling ensures that each mini-batch is a random, unbiased sample of the dataset, preventing the model from repeatedly seeing the same sequence of batches, which can lead to oscillations or convergence to a poor local minimum."
      }
    ],
    "id": "mini-batch-gradient-descent",
    "name": "Mini-Batch Gradient Descent",
    "lectureNum": 60,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "batch-gradient-descent-with-code-demo": {
    "summary": "Batch Gradient Descent (BGD) is an optimization algorithm that iteratively minimizes a model's cost function by calculating gradients over the entire training dataset at each step. Using the full dataset ensures a stable, noise-free gradient direction directly pointing toward the global minimum for convex functions like MSE. However, this global calculation makes each update step computationally expensive and memory-intensive, especially for large datasets.",
    "subtopics": [
      "Loss/Cost Function (Mean Squared Error)",
      "Simultaneous parameter updates (coefficients and intercept)",
      "Gradient derivatives and slope direction",
      "Learning rate hyperparameter tuning and convergence",
      "Importance of feature scaling for circular cost contours"
    ],
    "advantages": [
      "Stable convergence path due to noise-free gradients computed over the full dataset.",
      "Simple vectorization using linear algebra libraries like NumPy for efficient matrix operations.",
      "Guaranteed convergence to the global minimum for convex optimization problems when learning rate is appropriately set."
    ],
    "disadvantages": [
      "High computational cost per iteration because the entire training set must be processed for every single update.",
      "Extremely memory-hungry, making it impractical for very large datasets that cannot fit in RAM.",
      "Highly sensitive to hyperparameter choices, potentially leading to slow convergence or divergence."
    ],
    "bestPractices": [
      "Always apply feature scaling (such as standardization) to ensure symmetric cost contours and prevent slow zigzagging.",
      "Ensure parameters (coefficients and intercept) are updated simultaneously to maintain mathematical correctness.",
      "Track the cost history over iterations to verify monotonic decrease and diagnose learning rate issues.",
      "Start with a conservative learning rate (e.g., 0.01 or 0.1) and reduce it if the cost diverges or oscillates."
    ],
    "code": "import numpy as np\n\nclass GDRegressor:\n    def __init__(self, learning_rate, epochs):\n        self.coef_ = None\n        self.intercept_ = None\n        self.lr = learning_rate\n        self.epochs = epochs\n\n    def fit(self, X_train, y_train):\n        self.intercept_ = 0\n        self.coef_ = np.ones(X_train.shape[1])\n        \n        for _ in range(self.epochs):\n            y_hat = np.dot(X_train, self.coef_) + self.intercept_\n            intercept_der = -2 * np.mean(y_train - y_hat)\n            coef_der = -2 * np.dot((y_train - y_hat), X_train) / X_train.shape[0]\n            self.intercept_ -= self.lr * intercept_der\n            self.coef_ -= self.lr * coef_der\n\n    def predict(self, X_test):\n        return np.dot(X_test, self.coef_) + self.intercept_",
    "keyFormulas": [
      "Loss function (MSE): L = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2",
      "Intercept gradient: \\frac{\\partial L}{\\partial \\beta_0} = -\\frac{2}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)",
      "Coefficient gradient: \\frac{\\partial L}{\\partial \\beta_j} = -\\frac{2}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i) x_{ij}",
      "Parameter update rule: \\beta_j := \\beta_j - \\alpha \\frac{\\partial L}{\\partial \\beta_j}"
    ],
    "recallQuestions": [
      {
        "question": "What does the 'batch' aspect of Batch Gradient Descent imply for each update step?",
        "answer": "It means the gradients of the loss function are computed using the entire training dataset (all samples) before performing a single update step."
      },
      {
        "question": "Why is simultaneous parameter updating critical in gradient descent implementations?",
        "answer": "Updating parameters sequentially would mean subsequent gradient calculations use new values from the current step instead of the previous step, violating the partial derivative definitions and leading to mathematical errors."
      },
      {
        "question": "How does feature scaling affect the optimization path of Batch Gradient Descent?",
        "answer": "Scaling prevents the loss function contours from becoming elongated ellipses. Standardized features create more symmetric, circular contours, allowing the gradient updates to point directly toward the minimum rather than zigzagging inefficiently."
      }
    ],
    "id": "batch-gradient-descent-with-code-demo",
    "name": "Batch Gradient Descent with Code Demo",
    "lectureNum": 58,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "stochastic-gradient-descent": {
    "summary": "Stochastic Gradient Descent (SGD) is an optimization algorithm that updates model parameters iteratively using only a single random training sample at a time. This approach makes each update step extremely fast and computationally feasible for massive datasets compared to Batch Gradient Descent. Although using single samples makes the optimization path noisy and erratic, this variance helps the model escape local minima and saddle points. To ensure stable convergence to the minimum, a learning rate decay schedule is typically applied.",
    "subtopics": [
      "Batch vs. Stochastic update frequency",
      "Single-sample gradient updates",
      "Noisy convergence trajectories",
      "Escaping local minima in non-convex optimization",
      "Learning rate decay schedules",
      "Shuffling and feature scaling requirements"
    ],
    "advantages": [
      "Extremely fast parameter updates and low memory usage, making it highly scalable to massive datasets.",
      "The noisy, erratic update steps help parameters escape local minima and saddle points to find the global minimum.",
      "Supports online learning where the model is incrementally updated with new individual samples as they arrive."
    ],
    "disadvantages": [
      "The parameter trajectory to the minimum is highly erratic, making the loss curve noisy and non-monotonic.",
      "Requires careful tuning of hyperparameters, especially the learning rate decay schedule, to prevent bouncing around the minimum.",
      "Highly sensitive to the scale of input features, making preprocessing steps like feature scaling mandatory."
    ],
    "bestPractices": [
      "Always scale input features using StandardScaler or MinMaxScaler before training to ensure stable and even gradient steps.",
      "Shuffle the training dataset before each epoch to ensure random sample order and prevent gradient bias.",
      "Use learning rate decay schedules (such as invscaling or adaptive) rather than a constant learning rate to guarantee convergence.",
      "Monitor convergence using a rolling average of the loss since individual iteration losses fluctuate significantly."
    ],
    "code": "from sklearn.linear_model import SGDRegressor\nfrom sklearn.preprocessing import StandardScaler\n\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\nmodel = SGDRegressor(max_iter=1000, tol=1e-3, random_state=42)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)",
    "keyFormulas": [
      "\\theta := \\theta - \\alpha \\cdot \\nabla_\\theta L(\\hat{y}_i, y_i)",
      "w := w - \\alpha \\cdot 2(\\hat{y}_i - y_i) \\cdot x_i",
      "b := b - \\alpha \\cdot 2(\\hat{y}_i - y_i)",
      "\\alpha_t = \\frac{\\alpha_0}{1 + k \\cdot t}"
    ],
    "recallQuestions": [
      {
        "question": "How does the number of parameter updates per epoch differ between Batch Gradient Descent and Stochastic Gradient Descent?",
        "answer": "In Batch Gradient Descent, only one parameter update is performed per epoch using the gradient computed over all $m$ samples. In Stochastic Gradient Descent, $m$ separate parameter updates are performed per epoch, where each update uses the gradient computed from a single random sample."
      },
      {
        "question": "What is the advantage of the noisy update trajectory of Stochastic Gradient Descent in non-convex optimization landscapes?",
        "answer": "The noise and variance from single-sample updates allow the parameters to make erratic steps, which helps the optimizer escape shallow local minima and saddle points that would trap a smooth Batch Gradient Descent optimizer, potentially leading to a better global minimum."
      },
      {
        "question": "Why is feature scaling considered mandatory for Stochastic Gradient Descent?",
        "answer": "SGD is highly sensitive to feature scales. If features have vastly different ranges, the gradient updates will be dominated by the large-scale features, causing the optimization path to zigzag erratically, converge very slowly, or diverge entirely."
      },
      {
        "question": "Why is a learning rate decay schedule preferred over a constant learning rate in SGD?",
        "answer": "Because SGD updates are based on single noisy samples, a constant learning rate causes the parameters to bounce around the minimum indefinitely without settling. A decay schedule reduces the learning rate over time, allowing the model to make large steps early on and smaller, refined steps near the minimum for stable convergence."
      }
    ],
    "id": "stochastic-gradient-descent",
    "name": "Stochastic Gradient Descent",
    "lectureNum": 59,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "ridge-regression": {
    "summary": "Ridge Regression (L2 Regularization) is a modification to linear regression that combats overfitting by adding a penalty proportional to the sum of squared weights to the loss function. This penalty shrinks the coefficients toward zero, which reduces model variance and stabilizes predictions in the presence of multicollinearity. The hyperparameter alpha (or lambda) controls the regularization strength, making feature standardization a critical preprocessing step to prevent scale-biased penalties.",
    "subtopics": [
      "L2 Penalty (L2 Regularization)",
      "Weight Shrinkage",
      "Alpha (α) / Lambda (λ) Hyperparameter",
      "Multicollinearity Stabilization",
      "Feature Standardization"
    ],
    "advantages": [
      "Effectively prevents overfitting by shrinking coefficients and reducing model variance.",
      "Handles multicollinearity cleanly by distributing weight shrinkage across correlated features rather than selecting one arbitrarily.",
      "Provides stable coefficient estimates for datasets where features are highly correlated."
    ],
    "disadvantages": [
      "Does not perform feature selection because coefficients are shrunk close to zero but never reach exactly zero.",
      "Requires careful tuning of the hyperparameter alpha to avoid underfitting.",
      "Retains all features in the final model, which can reduce model interpretability when many noise features are present."
    ],
    "bestPractices": [
      "Always standardize features (e.g., using StandardScaler) before applying Ridge Regression so features are penalized on a uniform scale.",
      "Tune the regularization strength hyperparameter (alpha) using cross-validation (e.g., RidgeCV).",
      "Do not apply the L2 penalty to the intercept term (scikit-learn's Ridge estimator handles this automatically)."
    ],
    "code": "from sklearn.linear_model import Ridge\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# Pipeline standardizing features before applying Ridge Regression\nmodel = make_pipeline(StandardScaler(), Ridge(alpha=1.0))\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "Loss_{Ridge} = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2 + \\alpha \\sum_{j=1}^{p} w_j^2",
      "Loss_{2D} = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2 + \\lambda m^2"
    ],
    "recallQuestions": [
      {
        "question": "How does Ridge Regression differ from Ordinary Least Squares (OLS) linear regression in its objective function?",
        "answer": "OLS minimizes only the Residual Sum of Squares (RSS), whereas Ridge Regression minimizes both the RSS and an L2 penalty, which is the sum of squared weights multiplied by the hyperparameter alpha (or lambda)."
      },
      {
        "question": "In the whiteboard worked example with data points (1, 2.3) and (3, 5.3), why does Ridge Regression with lambda = 1 select the line y = 0.9x + 1.5 (Loss = 2.03) over the perfect-fitting line y = 1.5x + 0.8 (Loss = 2.25)?",
        "answer": "Although the line y = 1.5x + 0.8 has zero RSS, its steeper slope (m = 1.5) incurs a high L2 penalty (1.5^2 = 2.25). The line y = 0.9x + 1.5 has non-zero RSS (1.22) but its smaller slope (m = 0.9) incurs a much smaller L2 penalty (0.81), resulting in a lower overall loss."
      },
      {
        "question": "Why does Ridge Regression not perform feature selection?",
        "answer": "The L2 penalty shrinks feature coefficients towards zero asymptotically, but they never reach exactly zero, meaning all features are kept in the final model."
      },
      {
        "question": "What is the consequence of setting the alpha hyperparameter to a very high value?",
        "answer": "A very large alpha applies a massive penalty that shrinks the coefficients extremely close to zero. This reduces model complexity too much, causing the model to underfit and behave like a flat horizontal line."
      },
      {
        "question": "Why is feature scaling mandatory before training a Ridge Regression model?",
        "answer": "Because the L2 penalty is scale-sensitive; features with larger numeric scales will have larger coefficients and will be penalized disproportionately compared to features with smaller scales."
      }
    ],
    "id": "ridge-regression",
    "name": "Ridge Regression (L2 Regularization)",
    "lectureNum": 63,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "bias-variance-trade-off": {
    "summary": "The bias-variance trade-off describes the fundamental tension between a model's systematic error (bias) and its sensitivity to training data fluctuations (variance). A model that is too simple suffers from high bias and underfits, while a model that is too complex suffers from high variance and overfits. Finding the sweet spot minimizes the expected test error, which is the sum of squared bias, variance, and irreducible noise.",
    "subtopics": [
      "Expected test error decomposition",
      "Underfitting (high bias, low variance)",
      "Overfitting (low bias, high variance)",
      "Model complexity curve and sweet spot",
      "Regularization as a trade-off dial",
      "Variance reduction via bagging and boosting"
    ],
    "advantages": [
      "Provides a theoretical framework to diagnose whether a model is underfitting or overfitting.",
      "Guides the selection of appropriate model complexity and features based on error behavior.",
      "Identifies which corrective action to take (e.g., getting more data vs. changing model complexity)."
    ],
    "disadvantages": [
      "True bias and variance are theoretical expectations that cannot be calculated precisely in practice since the true data-generating function is unknown.",
      "Reducing bias inevitably increases variance (and vice-versa), forcing a trade-off rather than eliminating both errors.",
      "The irreducible error component establishes a hard lower bound on test error that no modeling technique can overcome."
    ],
    "bestPractices": [
      "Monitor both training and validation errors: high training error indicates high bias, while low training error with high validation error indicates high variance.",
      "Address high variance by adding regularization, collecting more training data, or using bagging ensembles.",
      "Address high bias by adding features, using a more complex model architecture, or using boosting ensembles.",
      "Use cross-validation to tune hyperparameters like regularization strength to find the optimal trade-off point."
    ],
    "code": "",
    "keyFormulas": [
      "E[(y - \\hat{f}(x))^2] = \\text{Bias}(\\hat{f}(x))^2 + \\text{Var}(\\hat{f}(x)) + \\sigma^2",
      "\\text{Bias}(\\hat{f}(x)) = E[\\hat{f}(x)] - f(x)",
      "\\text{Var}(\\hat{f}(x)) = E[(\\hat{f}(x) - E[\\hat{f}(x)])^2]",
      "\\text{Cost} = \\text{Loss}(\\text{training data}) + \\lambda \\cdot \\text{Penalty}(\\text{model weights})"
    ],
    "recallQuestions": [
      {
        "question": "What are the three components that make up the expected test error of a model?",
        "answer": "Squared bias (systematic error), variance (sensitivity to training data fluctuations), and irreducible error (noise in the data itself)."
      },
      {
        "question": "How do underfitting and overfitting map to bias and variance?",
        "answer": "Underfitting corresponds to high bias and low variance (the model is too simple). Overfitting corresponds to low bias and high variance (the model is too complex and fits training noise)."
      },
      {
        "question": "According to the lecture whiteboard, what three techniques can be used to address the bias-variance trade-off?",
        "answer": "1) Regularization, 2) Bagging, and 3) Boosting."
      },
      {
        "question": "Does collecting more training data help reduce bias, variance, or both?",
        "answer": "Collecting more training data reduces variance by helping the model average out noise, but it does not reduce bias (systematic model assumptions remain unchanged)."
      }
    ],
    "id": "bias-variance-trade-off",
    "name": "Bias Variance Trade-off",
    "lectureNum": 62,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "polynomial-regression": {
    "summary": "Polynomial Regression is a feature engineering technique that models non-linear relationships by creating polynomial powers and interaction terms from original features. While the relationship between the target and the features becomes curved, the model remains linear with respect to the coefficients, allowing standard linear regression optimization methods to be used. Selecting the appropriate polynomial degree is critical, as low degrees underfit and high degrees result in severe overfitting and numerical instability.",
    "subtopics": [
      "Polynomial Feature Expansion",
      "Interaction Terms",
      "Degree Selection (Bias-Variance Tradeoff)",
      "Numerical Instability and Overflow",
      "Bias Term Redundancy"
    ],
    "advantages": [
      "Fits complex, curved relationships while leveraging the simplicity and speed of standard linear regression.",
      "Retains closed-form analytical solutions like the Normal Equation.",
      "Interaction terms capture coupled feature effects where the impact of one variable depends on another."
    ],
    "disadvantages": [
      "Extremely susceptible to overfitting, especially near the boundaries of the training data.",
      "The number of features scales combinatorially with the degree and original feature count.",
      "High degrees cause numerical instability and floating-point overflow during training."
    ],
    "bestPractices": [
      "Use validation or test datasets to evaluate the model complexity (degree) rather than relying on training error.",
      "Apply feature scaling (e.g., StandardScaler) before polynomial expansion to prevent numerical overflow.",
      "Set include_bias=False in PolynomialFeatures if the downstream LinearRegression model is fitting the intercept.",
      "Avoid applying polynomial expansion to one-hot encoded categorical columns to prevent meaningless interaction terms."
    ],
    "code": "from sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\n# Transform features to degree 2\npoly = PolynomialFeatures(degree=2)\nX_train_trans = poly.fit_transform(X_train)\nX_test_trans = poly.transform(X_test)\n\n# Fit linear regression model on transformed features\nlr = LinearRegression()\nlr.fit(X_train_trans, y_train)",
    "keyFormulas": [
      "y = \\beta_0 + \\beta_1 x + \\beta_2 x^2 + \\dots + \\beta_d x^d",
      "y = \\beta_0 + \\beta_1 X_1 + \\beta_2 X_1^2 + \\beta_3 X_2 + \\beta_4 X_2^2",
      "\\text{num\\_features} = \\binom{n + d}{d} = \\frac{(n + d)!}{n! d!}"
    ],
    "recallQuestions": [
      {
        "question": "Why is Polynomial Regression considered a form of feature engineering rather than a fundamentally new algorithm?",
        "answer": "Because it uses standard linear regression machinery and loss functions, but maps the input feature space to a higher-dimensional space containing powers and products of features before fitting."
      },
      {
        "question": "What runtime warning is generated in Python when fitting a model with an excessively high degree (e.g., degree 350) without scaling?",
        "answer": "It triggers floating-point overflow warnings ('overflow encountered in multiply' and 'overflow encountered in reduce') due to excessively large intermediate calculations."
      },
      {
        "question": "How can you prevent a redundant column of ones from being generated when using scikit-learn?",
        "answer": "Set include_bias=False in PolynomialFeatures, as scikit-learn's LinearRegression fits its own intercept (bias) term by default."
      },
      {
        "question": "What is the formula to calculate the total number of output features generated by PolynomialFeatures for n input features and degree d?",
        "answer": "The feature count (including the bias term) is given by the combination formula: C(n + d, d) = (n + d)! / (n! * d!)."
      }
    ],
    "id": "polynomial-regression",
    "name": "Polynomial Regression",
    "lectureNum": 61,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "ridge-regression-part-2": {
    "summary": "Ridge Regression Part 2 focuses on the mathematical derivation and implementation of the L2 regularization penalty for both simple (2D) and multi-dimensional (nD) linear models. It introduces the closed-form analytical solution and the gradient descent update rules, illustrating how the regularization hyperparameter shrinks coefficients toward zero. Through scratch implementation in Python, it highlights key practical details like the bias-variance tradeoff and how intercept penalization differs from standard library behavior.",
    "subtopics": [
      "Analytical derivation of slope for simple 2D Ridge Regression",
      "Matrix formulation of the Ridge Loss function with L2 penalty",
      "Closed-form solution using the modified Normal Equation",
      "NumPy implementation of a custom Ridge class (MeraRidge) from scratch",
      "Coefficient shrinkage behavior as a function of regularization strength"
    ],
    "advantages": [
      "Guarantees matrix invertibility in the closed-form solution via the addition of the regularization term, even under multicollinearity or when the number of features exceeds samples.",
      "Provides a direct, non-iterative analytical solution to find optimal coefficients.",
      "Stabilizes model weights when independent variables are highly correlated by sharing and shrinking the coefficient magnitudes."
    ],
    "disadvantages": [
      "Adds bias to the model in exchange for lower variance, meaning the resulting estimator is no longer unbiased.",
      "Does not perform feature selection, meaning coefficients are shrunk close to zero but never set exactly to zero.",
      "Requires proper feature scaling (standardization) before training to ensure the L2 penalty is applied equally across all variables."
    ],
    "bestPractices": [
      "Standardize all input features to mean 0 and standard deviation 1 before training to prevent scale differences from biasing the coefficient shrinkage.",
      "Do not penalize the intercept term in production models, as it only shifts the prediction hyperplane and does not contribute to variance.",
      "Use cross-validation to select the optimal regularization strength parameter (alpha or lambda).",
      "Verify that custom closed-form implementations explicitly set the identity matrix's first diagonal entry to zero to avoid penalizing the intercept column."
    ],
    "code": "import numpy as np\n\nclass MeraRidge:\n    def __init__(self, alpha=0.1):\n        self.alpha = alpha\n        self.coef_ = None\n        self.intercept_ = None\n\n    def fit(self, X_train, y_train):\n        X_train = np.insert(X_train, 0, 1, axis=1)\n        I = np.identity(X_train.shape[1])\n        # Note: Screenshot implementation penalizes intercept by not setting I[0][0] = 0\n        result = np.linalg.inv(np.dot(X_train.T, X_train) + self.alpha * I).dot(X_train.T).dot(y_train)\n        self.intercept_ = result[0]\n        self.coef_ = result[1:]\n\n    def predict(self, X_test):\n        return np.dot(X_test, self.coef_) + self.intercept_",
    "keyFormulas": [
      "L = \\sum_{i=1}^n (y_i - m x_i - \\bar{y} + m \\bar{x})^2 + \\lambda m^2",
      "m = \\frac{\\sum_{i=1}^n (y_i - \\bar{y})(x_i - \\bar{x})}{\\lambda + \\sum_{i=1}^n (x_i - \\bar{x})^2}",
      "L = (XW - y)^T (XW - y) + \\lambda W^T W",
      "W = (X^T X + \\alpha I)^{-1} X^T y"
    ],
    "recallQuestions": [
      {
        "question": "How does the analytical solution of Ridge Regression ensure the design matrix product is always invertible?",
        "answer": "OLS requires inverting X^T X, which is singular if features are perfectly collinear or if n < p. Ridge adds a positive penalty scale to the diagonal (alpha * I), ensuring the matrix (X^T X + alpha * I) is non-singular and always invertible."
      },
      {
        "question": "What is the formula for the slope m in simple 2D Ridge Regression, and how does it demonstrate shrinkage?",
        "answer": "The slope is given by m = sum((y_i - y_bar)(x_i - x_bar)) / (lambda + sum((x_i - x_bar)^2)). The addition of lambda in the denominator mathematically guarantees that m is smaller in magnitude than the OLS slope, shrinking it toward zero as lambda increases."
      },
      {
        "question": "Why does the class implementation in the lecture screenshot produce slightly different coefficients compared to scikit-learn's Ridge?",
        "answer": "The screenshot implementation appends a column of ones to X_train and uses a standard identity matrix I without zeroing out the element corresponding to the intercept. This applies the L2 penalty to the intercept coefficient, whereas scikit-learn excludes the intercept from regularization."
      }
    ],
    "id": "ridge-regression-part-2",
    "name": "Ridge Regression Part 2",
    "lectureNum": 64,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "ridge-regression-part-3": {
    "summary": "This lecture focuses on the mathematical derivation and step-by-step implementation of Ridge Regression using Gradient Descent in vector form. Starting from a regularized loss function with a scaling factor of 1/2, the gradient of the loss is derived as $X^T X w - X^T y + \\lambda w$. This is implemented via a custom Python class (`MeraRidgeGD`) that inserts the intercept into the parameter vector and updates all weights, including the regularized intercept, iteratively.",
    "subtopics": [
      "Vector form loss function with L2 regularization",
      "Gradient derivation of the Ridge cost function",
      "Gradient descent update rules in matrix form",
      "Implementation of custom gradient descent estimator (MeraRidgeGD)",
      "Regularization of the bias/intercept term"
    ],
    "advantages": [
      "Scales better to very large datasets where computing the closed-form inverse is computationally expensive.",
      "Mitigates multicollinearity and prevents overfitting by shrinking parameter values.",
      "Formulating the regularization penalty in vector form simplifies gradient calculation and parameter updates."
    ],
    "disadvantages": [
      "Requires careful tuning of learning rate, number of epochs, and regularization strength.",
      "Standard vector form implementation (MeraRidgeGD) regularizes the intercept term, which can introduce unnecessary bias if features are not centered.",
      "Does not perform feature selection, meaning all coefficients are shrunk but remain non-zero."
    ],
    "bestPractices": [
      "Always standardize input features before running Ridge Regression so the penalty is applied fairly across all scales.",
      "Select the regularization strength parameter using cross-validation rather than manual tuning.",
      "Monitor the training cost history to ensure gradient descent has converged and the learning rate is not too high."
    ],
    "code": "import numpy as np\n\nclass MeraRidgeGD:\n    def __init__(self, epochs=500, learning_rate=0.005, alpha=0.001):\n        self.learning_rate = learning_rate\n        self.epochs = epochs\n        self.alpha = alpha\n        self.coef_ = None\n        self.intercept_ = None\n\n    def fit(self, X_train, y_train):\n        self.coef_ = np.ones(X_train.shape[1])\n        self.intercept_ = 0\n        theta = np.insert(self.coef_, 0, self.intercept_)\n        X_train_b = np.insert(X_train, 0, 1, axis=1)\n        \n        for _ in range(self.epochs):\n            theta_der = np.dot(X_train_b.T, X_train_b).dot(theta) - np.dot(X_train_b.T, y_train) + self.alpha * theta\n            theta = theta - self.learning_rate * theta_der\n            \n        self.coef_ = theta[1:]\n        self.intercept_ = theta[0]\n\n    def predict(self, X_test):\n        return np.dot(X_test, self.coef_) + self.intercept_",
    "keyFormulas": [
      "L = \\frac{1}{2} (Xw - y)^T (Xw - y) + \\frac{1}{2} \\lambda w^T w",
      "\\frac{dL}{dw} = X^T X w - X^T y + \\lambda w",
      "w \\leftarrow w - \\eta \\frac{dL}{dw}"
    ],
    "recallQuestions": [
      {
        "question": "What is the vector form loss function for Ridge Regression derived in the lecture?",
        "answer": "L = \\frac{1}{2} (Xw - y)^T (Xw - y) + \\frac{1}{2} \\lambda w^T w, where X is the design matrix, w is the parameter vector (including intercept), y is the targets, and \\lambda is the regularization strength."
      },
      {
        "question": "How is the gradient of the regularized loss function calculated with respect to the weight vector w?",
        "answer": "\\frac{dL}{dw} = X^T X w - X^T y + \\lambda w. The gradient combines the OLS data-fitting gradient with the regularization gradient."
      },
      {
        "question": "How does the custom MeraRidgeGD implementation handle the intercept term in its parameter vector theta?",
        "answer": "The intercept is prepended to the coefficient vector to form theta, and a column of ones is prepended to the training matrix. Crucially, the entire theta vector (including intercept) is multiplied by the penalty alpha during gradient calculation."
      }
    ],
    "id": "ridge-regression-part-3",
    "name": "Ridge Regression Part 3",
    "lectureNum": 65,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "key-points---ridge-regression": {
    "summary": "Ridge Regression is a regularization technique that prevents overfitting in linear models by adding an L2 penalty (\\lambda \\|w\\|^2) to the loss function, which shrinks coefficients toward zero but never forces them to exactly zero. This shrinkage introduces a bias-variance trade-off, where a small increase in bias leads to a significant decrease in model variance. It is particularly useful for handling multicollinearity and high-dimensional data, as adding the regularization term guarantees that the normal equation matrix (X^T X + \\lambda I) is invertible.",
    "subtopics": [
      "L2 Regularization Penalty (\\lambda \\|w\\|^2)",
      "Bias-Variance Trade-off",
      "Weight Decay in Gradient Descent",
      "Closed-Form Solution and Matrix Invertibility",
      "Geometric Constraint Representation (L2 Ball)",
      "Treatment of Higher Coefficients vs. Lower Coefficients"
    ],
    "advantages": [
      "Prevents overfitting by reducing model variance and keeping coefficients stable.",
      "Ensures the closed-form normal equation is solvable even when features are highly correlated (multicollinearity) or when there are more features than samples (p > n).",
      "Protects the model from being dominated by noisy features with extremely large coefficient values."
    ],
    "disadvantages": [
      "Does not perform feature selection; coefficients are shrunk toward zero but never set exactly to zero, keeping all features in the model.",
      "Requires careful tuning of the regularization strength (\\lambda / alpha) via cross-validation, as choosing a value too high leads to underfitting (high bias).",
      "Sensitive to the scale of features, requiring mandatory input standardization (scaling) before training."
    ],
    "bestPractices": [
      "Always standardize/scale features (e.g., using StandardScaler) before training to ensure the L2 penalty is applied uniformly across features.",
      "Select the optimal regularization strength alpha systematically using cross-validation (e.g., RidgeCV in scikit-learn).",
      "Use Ridge Regression instead of Ordinary Least Squares (OLS) when there are multiple input columns (>= 2 features) or high multicollinearity is suspected.",
      "Do not apply the L2 penalty to the intercept (bias) term, as doing so would bias the baseline predictions."
    ],
    "code": "from sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import Ridge\n\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\nmodel = Ridge(alpha=1.0)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)",
    "keyFormulas": [
      "L = \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2 + \\lambda \\|w\\|^2",
      "\\theta = (X^T X + \\lambda I)^{-1} X^T y",
      "\\theta_j := \\theta_j(1 - 2\\alpha\\lambda) - \\alpha \\frac{\\partial \\text{MSE}}{\\partial \\theta_j}"
    ],
    "recallQuestions": [
      {
        "question": "Why does Ridge Regression guarantee that the closed-form normal equation is solvable (invertible)?",
        "answer": "Adding the L2 penalty term translates to adding a positive constant \\lambda to the diagonal elements of X^T X (i.e., X^T X + \\lambda I). This guarantees that the matrix is positive definite and thus invertible, even in cases of severe multicollinearity or when the number of features exceeds the number of observations (p > n)."
      },
      {
        "question": "How does the L2 penalty affect larger coefficients compared to smaller ones?",
        "answer": "Because the penalty is proportional to the square of the coefficients (quadratic), larger coefficients are penalized and shrunk much more aggressively than smaller coefficients."
      },
      {
        "question": "Why is feature scaling (standardization) mandatory before applying Ridge Regression?",
        "answer": "Ridge Regression penalizes the sum of squared coefficients. If features are on different scales, the model will disproportionately shrink coefficients of features with smaller scales (which naturally require larger coefficients to make the same impact), leading to unfair regularization."
      },
      {
        "question": "Does Ridge Regression perform feature selection? Why or why not?",
        "answer": "No, Ridge Regression does not perform feature selection. It shrinks the coefficients toward zero asymptotically, but they never become exactly zero. All features remain in the final model (unlike Lasso Regression, which can shrink coefficients to exactly zero)."
      }
    ],
    "id": "key-points---ridge-regression",
    "name": "Key Points - Ridge Regression",
    "lectureNum": 66,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "lasso-regression": {
    "summary": "Lasso Regression (L1 Regularization) adds a penalty term proportional to the sum of the absolute values of the coefficients to the ordinary least squares loss. This penalty drives coefficients of less important or noisy features exactly to zero, producing a sparse model. Consequently, Lasso acts as a built-in feature selection method, making it highly suitable for high-dimensional datasets.",
    "subtopics": [
      "L1 Penalty",
      "Sparsity Creation",
      "Automatic Feature Selection",
      "Coordinate Descent & Soft-Thresholding",
      "Regularization Strength (Alpha / Lambda)"
    ],
    "advantages": [
      "Performs automatic feature selection by zeroing out coefficients of irrelevant features, simplifying model interpretation.",
      "Creates sparse models that are computationally simpler and highly interpretable.",
      "Reduces overfitting by penalizing complexity, effectively lowering variance and improving generalization in high-dimensional settings."
    ],
    "disadvantages": [
      "Arbitrarily selects one feature from a group of highly correlated features and discards the rest, leading to unstable selections.",
      "Saturates and cannot select more features than the number of training samples (p > n).",
      "Coordinate descent solvers do not converge well without regularization (alpha = 0), triggering convergence warnings."
    ],
    "bestPractices": [
      "Always apply feature scaling (e.g., StandardScaler) before running Lasso since the L1 penalty is scale-sensitive.",
      "Use cross-validation (e.g., LassoCV) to systematically select the optimal alpha parameter.",
      "Avoid setting alpha = 0 directly in Lasso; use OLS LinearRegression instead if regularization is not needed.",
      "Consider Elastic Net if features are highly correlated to avoid arbitrary feature selection."
    ],
    "code": "from sklearn.linear_model import Lasso\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# Scale features and apply Lasso regression\nmodel = make_pipeline(StandardScaler(), Lasso(alpha=0.1))\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "J(\\theta) = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2 + \\lambda \\sum_{j=1}^{p} |\\theta_j|",
      "\\theta_j = \\text{sign}(\\theta_j^*) \\cdot \\max\\left( |\\theta_j^*| - \\frac{\\lambda}{2}, 0 \\right)",
      "\\frac{\\partial J}{\\partial \\theta_j} = \\frac{-2}{n} \\sum_{i=1}^{n} x_{ij}(y_i - \\hat{y}_i) + \\lambda \\cdot \\text{sign}(\\theta_j)"
    ],
    "recallQuestions": [
      {
        "question": "What is the key difference between Ridge (L2) and Lasso (L1) regularization regarding coefficient shrinkage?",
        "answer": "Ridge shrinks coefficients toward zero but never makes them exactly zero, whereas Lasso shrinks coefficients and drives unimportant ones exactly to zero, producing a sparse model."
      },
      {
        "question": "Why does the L1 penalty in Lasso drive coefficients exactly to zero?",
        "answer": "The geometric constraint region of L1 is a diamond, which tends to touch the elliptical contours of the MSE loss at its corners (where one or more coefficients are zero). Analytically, the absolute value function has a non-smooth point at zero where the gradient is undefined, which acts as a trap that pushes coefficients to exactly zero during optimization."
      },
      {
        "question": "How does Lasso regression handle a group of highly correlated features?",
        "answer": "Lasso arbitrarily selects one feature from the group of highly correlated features and drives the coefficients of the rest to exactly zero, which can make feature selection unstable across different samples."
      },
      {
        "question": "What limitation does Lasso face when the number of features (p) is greater than the number of samples (n)?",
        "answer": "When p > n, Lasso is mathematically limited and can select at most n non-zero coefficients before saturating."
      },
      {
        "question": "What warning occurs when fitting a scikit-learn Lasso model with alpha=0, and what is recommended instead?",
        "answer": "A warning is raised stating that the coordinate descent algorithm does not converge well with no regularization, and it is recommended to use the LinearRegression estimator instead."
      }
    ],
    "id": "lasso-regression",
    "name": "Lasso Regression (L1 Regularization)",
    "lectureNum": 67,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "why-lasso-regression-creates-sparsity": {
    "summary": "Lasso regression creates sparsity because its L1 penalty term ($|m|$) results in the regularization parameter ($\\lambda$) appearing in the numerator of the coefficient update equation, allowing coefficients to become exactly zero at a finite value of $\\lambda$. Geometrically, the L1 constraint region is a diamond with sharp corners on the axes, which often intersect the contours of the loss function directly on the axis where one or more coefficients are zero. In contrast, Ridge regression places $\\lambda$ in the denominator, meaning coefficients asymptotically shrink toward zero but only reach it at $\\lambda = \\infty$.",
    "subtopics": [
      "L1 vs. L2 penalty geometry (Diamond vs. Circle)",
      "Analytical slope derivation (Numerator vs. Denominator constraint)",
      "Constant-force push of L1 subgradient",
      "Effect of regularization strength lambda/alpha",
      "Feature selection and sparsity behavior"
    ],
    "advantages": [
      "Performs automatic feature selection by setting coefficients of irrelevant features to exactly zero.",
      "Produces highly interpretable and simpler (parsimonious) models.",
      "Reduces overfitting and improves model generalization when the true relationship depends on a subset of features."
    ],
    "disadvantages": [
      "Arbitrarily selects one feature and zeroes out others when features are highly correlated (multicollinearity).",
      "May underperform compared to Ridge regression if all features are actually relevant.",
      "Highly sensitive to feature scales, requiring strict standardization before training."
    ],
    "bestPractices": [
      "Always standardize features (e.g., using StandardScaler) before applying Lasso to ensure fair penalization.",
      "Use cross-validation (such as LassoCV) to search for the optimal regularization strength alpha/lambda.",
      "Do not apply the L1 penalty to the intercept term to avoid shifting the prediction baseline."
    ],
    "code": "from sklearn.linear_model import Lasso\nmodel = Lasso(alpha=0.5)\nmodel.fit(X_train_scaled, y_train)\npredictions = model.predict(X_test_scaled)",
    "keyFormulas": [
      "L = \\sum_{i=1}^n (y_i - \\hat{y}_i)^2 + \\lambda |m|",
      "m = \\frac{\\sum_{i=1}^n (y_i - \\bar{y})(x_i - \\bar{x}) - \\lambda}{\\sum_{i=1}^n (x_i - \\bar{x})^2} \\quad (\\text{for } m > 0)",
      "m = \\frac{\\sum_{i=1}^n (y_i - \\bar{y})(x_i - \\bar{x})}{\\sum_{i=1}^n (x_i - \\bar{x})^2 + \\lambda}"
    ],
    "recallQuestions": [
      {
        "question": "Why mathematically does Lasso set coefficients to exactly zero at finite lambda, while Ridge does not?",
        "answer": "In the 1D derivation, Lasso's penalty places lambda in the numerator: $m = (\\sum(y_i - \\bar{y})(x_i - \\bar{x}) - \\lambda) / \\sum(x_i - \\bar{x})^2$, letting $m$ reach exactly zero at a finite value of $\\lambda$. For Ridge, lambda is in the denominator: $m = \\sum(y_i - \\bar{y})(x_i - \\bar{x}) / (\\sum(x_i - \\bar{x})^2 + \\lambda)$, which only asymptotically approaches zero as lambda goes to infinity."
      },
      {
        "question": "Explain the geometric intuition of Lasso's sparsity.",
        "answer": "The L1 regularization constraint region in 2D is a diamond shape, which has sharp corners located directly on the axes where one coefficient is exactly zero. The contours of the loss function (ellipses) are mathematically more likely to touch the constraint boundary at one of these sharp corners than along the flat edges, resulting in a sparse coefficient set."
      },
      {
        "question": "What happens when Lasso is applied to two highly correlated features?",
        "answer": "Lasso tends to arbitrarily pick one of the correlated features, assign it a non-zero coefficient, and set the other feature's coefficient to exactly zero. This selection can be highly unstable across different bootstrap samples."
      }
    ],
    "id": "why-lasso-regression-creates-sparsity",
    "name": "Why Lasso Regression creates sparsity?",
    "lectureNum": 68,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "elasticnet-regression": {
    "summary": "ElasticNet Regression is a hybrid regularized linear regression model that combines both L1 (Lasso) and L2 (Ridge) penalties in its objective function. It addresses Lasso's limitation of arbitrarily selecting a single feature from a group of highly correlated features by leveraging the L2 penalty to encourage the grouping effect, where correlated features are kept or dropped together. The balance between L1 and L2 regularization is controlled by the L1 ratio (l1_ratio) hyperparameter, while the overall regularization strength is governed by the alpha parameter.",
    "subtopics": [
      "L1 and L2 Penalty Hybridization",
      "L1 Ratio (l1_ratio / r)",
      "The Grouping Effect",
      "Overall Regularization Strength (alpha / \\lambda)",
      "Feature Scaling Sensitivity"
    ],
    "advantages": [
      "Combines the feature selection capability of Lasso (L1) with the grouping/shrinkage benefits of Ridge (L2).",
      "Handles groups of highly correlated features (multicollinearity) gracefully by keeping or dropping them together (grouping effect) instead of picking one arbitrarily like Lasso.",
      "Provides greater stability and predictive performance than Lasso when multicollinearity is present or when the number of features exceeds the number of samples."
    ],
    "disadvantages": [
      "Adds another hyperparameter to tune (l1_ratio between 0 and 1) alongside alpha, which increases hyperparameter tuning complexity.",
      "If a sparse model with strict feature selection is required with highly correlated features, ElasticNet might keep more features than desired due to the grouping effect.",
      "Requires features to be scaled beforehand because the penalty terms are not scale-invariant, meaning features with larger scales will be disproportionately penalized."
    ],
    "bestPractices": [
      "Always scale input features using StandardScaler prior to fitting to ensure equal penalty contribution.",
      "Perform a joint grid search over both hyperparameters (alpha and l1_ratio) instead of tuning only alpha.",
      "Set l1_ratio close to 1.0 if you suspect only a small subset of features is useful, and close to 0.0 if you want to retain correlated feature groups.",
      "Use ElasticNet when you have many features, suspect multicollinearity, and want feature selection without Lasso's arbitrary selection instability."
    ],
    "code": "from sklearn.linear_model import ElasticNet\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# Create a pipeline with feature scaling and ElasticNet regression\nmodel = make_pipeline(StandardScaler(), ElasticNet(alpha=0.1, l1_ratio=0.5))\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "J(\\theta) = \\frac{1}{2m} \\sum_{i=1}^{m} (h_\\theta(x^{(i)}) - y^{(i)})^2 + \\lambda \\left( r \\sum_{j=1}^{n} |\\theta_j| + \\frac{1-r}{2} \\sum_{j=1}^{n} \\theta_j^2 \\right)",
      "L(w) = \\frac{1}{2n_{\\text{samples}}} ||y - Xw||_2^2 + \\alpha \\cdot l1\\_ratio \\cdot ||w||_1 + \\frac{1}{2} \\alpha \\cdot (1 - l1\\_ratio) ||w||_2^2",
      "\\alpha = a + b, \\quad l1\\_ratio = \\frac{a}{a+b} \\quad \\text{(where L1 penalty coefficient is } a \\text{ and L2 is } b \\text{)}"
    ],
    "recallQuestions": [
      {
        "question": "What is the grouping effect in ElasticNet, and how does it differ from Lasso's behavior?",
        "answer": "The grouping effect is ElasticNet's ability to keep or drop a group of highly correlated features together with similar coefficient magnitudes. In contrast, Lasso tends to select only one feature from the correlated group arbitrarily and set the others to zero, which makes Lasso's feature selection unstable."
      },
      {
        "question": "How do the hyperparameters alpha (\\lambda) and l1_ratio (r) control the ElasticNet penalty?",
        "answer": "alpha controls the overall regularization strength (larger values increase penalty and shrink coefficients more). l1_ratio controls the mix between L1 (Lasso) and L2 (Ridge) penalties: a value of 1.0 corresponds to pure Lasso, 0.0 corresponds to pure Ridge, and values in between control the hybrid blend."
      },
      {
        "question": "Why is feature scaling (e.g., using StandardScaler) critical before training an ElasticNet model?",
        "answer": "Like Ridge and Lasso, ElasticNet is not scale-invariant. Features on larger scales will dominate the penalty term because their coefficients are naturally smaller, leading to biased regularization. Scaling ensures all features contribute equally to the penalty."
      },
      {
        "question": "Under what conditions is ElasticNet preferred over Lasso or Ridge?",
        "answer": "ElasticNet is preferred when there are multiple highly correlated features (multicollinearity) and feature selection is desired. Lasso would arbitrarily pick one feature, and Ridge would not perform feature selection (coefficients never reach zero), whereas ElasticNet performs feature selection while maintaining the grouping effect."
      }
    ],
    "id": "elasticnet-regression",
    "name": "ElasticNet Regression",
    "lectureNum": 69,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "logistic-regression": {
    "summary": "Logistic Regression is a linear model for binary classification that predicts class probabilities by passing a linear combination of features through the Sigmoid function. Unlike the precursor Perceptron trick, which outputs hard predictions and updates weights only when a sample is misclassified, Logistic Regression provides continuous confidence scores. It is trained by minimizing the convex Binary Cross Entropy (Log Loss) cost function using Gradient Descent, ensuring stable convergence to a global minimum.",
    "subtopics": [
      "Perceptron trick and unified update rule",
      "Sigmoid function and probability mapping",
      "Linear decision boundary definition",
      "Log Loss (Binary Cross Entropy) cost function",
      "Gradient Descent optimization and derivatives",
      "Sigmoid saturation and feature scaling"
    ],
    "advantages": [
      "Outputs well-calibrated class probability scores representing classification confidence rather than simple hard predictions.",
      "Uses a convex cost function (Log Loss), ensuring Gradient Descent converges reliably to the global minimum.",
      "Highly interpretable baseline classification model where weights correspond directly to log-odds changes."
    ],
    "disadvantages": [
      "Natively limited to modeling linear decision boundaries and struggles with highly complex non-linear relationships.",
      "Vulnerable to sigmoid saturation at extreme input values, causing vanishing gradients that slow down training.",
      "Requires careful feature scaling to ensure stable numerical behavior and fast Gradient Descent convergence."
    ],
    "bestPractices": [
      "Perform feature scaling (standardization or normalization) before training to avoid sigmoid saturation and speed up convergence.",
      "Fit feature scalers on the training set only and apply that fit to the test set to prevent data leakage.",
      "Adjust the classification threshold away from the default 0.5 when working with class-imbalanced datasets.",
      "Interpret weights as linear changes to the log-odds of the positive class rather than direct changes to probabilities."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\n\nclf = LogisticRegression()\nclf.fit(X_train, y_train)\ny_prob = clf.predict_proba(X_test)[:, 1]",
    "keyFormulas": [
      "z = w^T x + b",
      "p = \\sigma(z) = \\frac{1}{1 + e^{-z}}",
      "w_n = w_o + \\eta(y_i - \\hat{y}_i)x_i",
      "J(w, b) = -\\frac{1}{m} \\sum_{i=1}^{m} [y_i \\log(p_i) + (1 - y_i) \\log(1 - p_i)]",
      "\\frac{\\partial J}{\\partial w_j} = \\frac{1}{m} \\sum_{i=1}^{m} (p_i - y_i) x_{ij}"
    ],
    "recallQuestions": [
      {
        "question": "Why is Mean Squared Error (MSE) unsuitable as a loss function for Logistic Regression?",
        "answer": "Using MSE with the non-linear Sigmoid function makes the cost function non-convex with multiple local minima, which can cause Gradient Descent to get stuck. Log Loss provides a convex shape with a single global minimum."
      },
      {
        "question": "How does the Perceptron trick update weights differently for misclassified positive versus misclassified negative points?",
        "answer": "For a misclassified positive class (true label 1, predicted 0), the update adds the feature vector: w_n = w_o + \\eta x_i. For a misclassified negative class (true label 0, predicted 1), it subtracts the feature vector: w_n = w_o - \\eta x_i."
      },
      {
        "question": "What is sigmoid saturation and what is its main consequence?",
        "answer": "Sigmoid saturation occurs when the raw linear input z is extremely large or small, making the Sigmoid output flat (near 1 or 0) and the gradient close to zero. This slows down the weight updates during learning."
      },
      {
        "question": "How are coefficients (weights) interpreted in Logistic Regression?",
        "answer": "Coefficients linearly change the log-odds (log(p/(1-p))) of the target class rather than the probability itself. A unit increase in feature x_j multiplies the odds of the positive class by e^(w_j)."
      }
    ],
    "id": "logistic-regression",
    "name": "Logistic Regression",
    "lectureNum": 70,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "logistic-regression-part-4": {
    "summary": "Logistic Regression maps continuous probability outputs to discrete class labels using a threshold, which defaults to 0.5 but can be adjusted to optimize the precision-recall tradeoff. The model's decision boundary is a linear hyperplane defined by the equation w^T x + b = 0 in the feature space. The complexity of this boundary is controlled by the regularization hyperparameter C, where smaller values of C increase regularization strength to prevent overfitting.",
    "subtopics": [
      "Probability thresholding",
      "Linear decision boundaries",
      "Regularization strength C",
      "Bias-variance tradeoff",
      "Feature scaling in regularization"
    ],
    "advantages": [
      "Allows threshold tuning to optimize precision or recall based on specific application costs.",
      "Produces an interpretable linear decision boundary that is computationally simple to evaluate.",
      "Regularization strength control via C helps prevent overfitting on noisy data."
    ],
    "disadvantages": [
      "Cannot natively model non-linear decision boundaries without explicit feature engineering like polynomial features.",
      "Regularization is highly sensitive to feature scales, making standard feature scaling a prerequisite.",
      "Default threshold of 0.5 is often suboptimal for highly imbalanced datasets."
    ],
    "bestPractices": [
      "Always apply feature scaling, such as StandardScaler, before training a regularized Logistic Regression model.",
      "Tune the hyperparameter C using cross-validation to optimize the bias-variance tradeoff.",
      "Adjust the classification threshold using ROC or Precision-Recall curves to meet domain-specific requirements.",
      "Avoid setting C to extremely large values, which disables regularization and can cause optimization issues."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\nclf = LogisticRegression(C=1.0)\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "P(y=1|x) = \\frac{1}{1 + e^{-(w^T x + b)}}",
      "w^T x + b = 0",
      "L = -\\frac{1}{n} \\sum_{i=1}^{n} [y_i \\log(\\hat{y}_i) + (1 - y_i) \\log(1 - \\hat{y}_i)]",
      "J(w) = -\\frac{1}{n} \\sum_{i=1}^{n} [y_i \\log(\\hat{y}_i) + (1 - y_i) \\log(1 - \\hat{y}_i)] + \\frac{1}{C} \\sum_{j=1}^{p} w_j^2"
    ],
    "recallQuestions": [
      {
        "question": "What equation defines the decision boundary of a Logistic Regression model?",
        "answer": "The decision boundary is defined by the equation w^T x + b = 0, which corresponds to the hyperplane where the predicted probability is exactly 0.5."
      },
      {
        "question": "How does the hyperparameter C affect regularization and the bias-variance tradeoff in Logistic Regression?",
        "answer": "C is the inverse of regularization strength. A smaller C increases regularization strength (higher bias, lower variance), while a larger C reduces regularization strength (lower bias, higher variance)."
      },
      {
        "question": "Why must features be scaled before training a regularized Logistic Regression model?",
        "answer": "Regularization penalizes the magnitude of the model weights equally. If features are on different scales, features with larger scales will be penalized more heavily than those with smaller scales, leading to biased training."
      },
      {
        "question": "What is the effect of lowering the classification threshold below the default 0.5?",
        "answer": "Lowering the threshold (e.g., to 0.3) increases the number of positive class predictions, which raises the model's recall but typically decreases its precision."
      }
    ],
    "id": "logistic-regression-part-4",
    "name": "Logistic Regression Part 4",
    "lectureNum": 73,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "logistic-regression-part-2": {
    "summary": "Logistic Regression converts continuous probability outputs into discrete class labels using a prediction threshold, which by default is set to 0.5. The decision boundary is the linear hyperplane in feature space where the model is indifferent between the classes (log-odds equal zero). Adjusting the threshold shifts the boundary's position relative to the data, altering the precision-recall trade-off, but it does not change its linear shape. The boundary's placement is controlled by hyperparameters like C and penalty, which are tuned via cross-validation.",
    "subtopics": [
      "Probability thresholding and prediction rules",
      "Linear decision boundaries and log-odds derivation",
      "Regularization hyperparameters (C and penalty)",
      "Precision-recall trade-off adjustment",
      "Feature scaling requirements for regularization",
      "Perceptron trick classification contrast"
    ],
    "advantages": [
      "Provides interpretable probabilistic classification outputs that allow flexible threshold tuning.",
      "Efficient to train and represent, defining a clean linear decision boundary.",
      "Enables precise control over overfitting and complexity through C and penalty tuning."
    ],
    "disadvantages": [
      "Fundamentally limited to linear decision boundaries, failing on non-linearly separable datasets.",
      "Regularization is highly sensitive to feature scales, requiring prior standardization.",
      "Default threshold is suboptimal for imbalanced datasets, requiring alternative metric monitoring."
    ],
    "bestPractices": [
      "Standardize features with StandardScaler prior to training to ensure balanced regularization penalties.",
      "Tune the inverse regularization strength C and penalty using cross-validation (e.g., GridSearchCV).",
      "Adjust the decision threshold from the default 0.5 based on the asymmetric cost of false positives vs. false negatives.",
      "Assess performance using F1-score, Precision, Recall, and ROC-AUC rather than accuracy alone on imbalanced data."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression(C=1.0, penalty='l2')\nmodel.fit(X_train, y_train)\nprobs = model.predict_proba(X_test)[:, 1]\ny_pred = (probs >= 0.5).astype(int)",
    "keyFormulas": [
      "\\hat{p} = \\sigma(z) = \\frac{1}{1 + e^{-z}}",
      "\\ln\\left(\\frac{\\hat{p}}{1-\\hat{p}}\\right) = \\beta_0 + \\beta_1 x_1 + \\dots + \\beta_n x_n",
      "\\beta_0 + \\beta_1 x_1 + \\dots + \\beta_n x_n = 0",
      "w_{new} = w_{old} + \\eta(y_i - \\hat{y}_i)x_i"
    ],
    "recallQuestions": [
      {
        "question": "How does changing the probability threshold affect the decision boundary in Logistic Regression?",
        "answer": "Changing the threshold shifts the boundary's position (parallel shift) in feature space, changing the region classified as positive, but it does not alter the linear shape or orientation of the boundary."
      },
      {
        "question": "Why is feature scaling essential before training a regularized Logistic Regression model?",
        "answer": "Regularization penalties treat all coefficients equally. If features have different scales, their coefficients will naturally differ in magnitude, causing the regularization penalty to disproportionately affect coefficients of smaller-scale features."
      },
      {
        "question": "What is the key algorithm difference between the Perceptron update rule and Logistic Regression?",
        "answer": "The Perceptron uses a step function for binary predictions and updates weights iteratively based on misclassifications, whereas Logistic Regression outputs continuous probabilities via the sigmoid function and optimizes a differentiable cross-entropy loss."
      },
      {
        "question": "Why is accuracy a poor metric to rely on when selecting a prediction threshold on imbalanced datasets?",
        "answer": "On highly imbalanced datasets, a model using the default threshold of 0.5 can achieve high accuracy by simply predicting the majority class, while failing to detect any minority class instances. Precision, recall, and F1-score are better guides."
      }
    ],
    "id": "logistic-regression-part-2",
    "name": "Logistic Regression Part 2",
    "lectureNum": 71,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "logistic-regression-part-3": {
    "summary": "This lecture covers how to transition from probability outputs to discrete class labels using thresholding and outlines the geometric definition of a linear decision boundary. It highlights how logistic regression improves upon the perceptron by using continuous sigmoid probabilities for weight updates, ensuring all data points influence the boundary. Additionally, the lecture explains how to scale features and tune the regularization strength hyperparameter C using cross-validation.",
    "subtopics": [
      "Probability thresholding",
      "Linear decision boundaries",
      "Sigmoid vs. Perceptron weight updates",
      "Hyperparameter tuning (C)",
      "Feature scaling"
    ],
    "advantages": [
      "Allows adjusting classification sensitivity (precision/recall trade-off) by shifting the probability threshold.",
      "Continuous weight update rule allows both correctly and incorrectly classified points to guide boundary placement.",
      "Regularization parameter C helps control model complexity and prevent overfitting."
    ],
    "disadvantages": [
      "Linear decision boundary limits the model's ability to classify non-linearly separable datasets.",
      "Performance and convergence rate are highly sensitive to feature scaling.",
      "Tuning the regularization hyperparameter C requires careful cross-validation to avoid leakage from the test set."
    ],
    "bestPractices": [
      "Apply StandardScaler to features before training to ensure proper gradient descent convergence and regularization.",
      "Adjust the classification threshold based on the specific cost of false positives and false negatives instead of blindly using the default 0.5.",
      "Use cross-validation (like GridSearchCV) on the training set to search for the best C value."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.model_selection import GridSearchCV\n\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\ngrid = GridSearchCV(LogisticRegression(), param_grid={'C': [0.1, 1, 10]}, cv=5)\ngrid.fit(X_train_scaled, y_train)",
    "keyFormulas": [
      "\\hat{p} = \\sigma(z) = \\frac{1}{1 + e^{-z}}",
      "z = w_0 + w_1 x_1 + w_2 x_2",
      "W_{new} = W_{old} + \\eta (y_i - \\hat{y}_i) X_i",
      "w_0 + w_1 x_1 + w_2 x_2 = 0"
    ],
    "recallQuestions": [
      {
        "question": "How does the logistic regression weight update rule differ from the perceptron weight update rule in practice?",
        "answer": "While both share the update form W_new = W_old + eta*(y_i - y_hat_i)*X_i, the perceptron uses binary predictions (0 or 1) so it only updates on misclassified points. Logistic regression uses continuous sigmoid probabilities (0 to 1), meaning even correctly classified points contribute to the update."
      },
      {
        "question": "What mathematical condition defines the decision boundary in logistic regression?",
        "answer": "The decision boundary is defined by the set of points where the predicted probability is exactly 0.5 (p_hat = 0.5), which corresponds to the linear combination z = w_0 + w_1*x_1 + ... + w_n*x_n = 0."
      },
      {
        "question": "What is the effect of setting a small value for the hyperparameter C in scikit-learn's LogisticRegression?",
        "answer": "A small C value increases regularization strength (stronger penalty), resulting in a simpler model with higher bias and lower variance to prevent overfitting."
      }
    ],
    "id": "logistic-regression-part-3",
    "name": "Logistic Regression Part 3",
    "lectureNum": 72,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "derivative-of-sigmoid-function": {
    "summary": "The sigmoid function squashes input values to a range between 0 and 1, and its derivative represents the slope of this curve. Crucially, the derivative can be computed efficiently using only the sigmoid value itself: $\\sigma'(z) = \\sigma(z)(1 - \\sigma(z))$. This derivative is essential for adjusting weights via gradient descent in logistic regression and backpropagation in neural networks.",
    "subtopics": [
      "Quotient and chain rule derivation of the derivative",
      "Mathematical relationship between sigmoid and its derivative",
      "Maximum slope at the center (z = 0) vs. saturation at extremes",
      "Role in gradient descent and backpropagation",
      "Impact on the vanishing gradient problem in deep networks"
    ],
    "advantages": [
      "Highly efficient to compute in code, needing only a single multiplication of the already-calculated sigmoid value rather than slow exponential calculations.",
      "Provides a smooth, continuous gradient that enables stable optimization paths for gradient descent."
    ],
    "disadvantages": [
      "The maximum derivative is capped at 0.25, leading to the vanishing gradient problem when multiple layers are stacked in deep networks.",
      "Saturates at the extremes ($z \\to \\pm\\infty$) where the derivative drops to 0, which stalls optimization for confident predictions.",
      "When used with Mean Squared Error (MSE), it causes slow learning due to derivative-driven gradient scaling, requiring cross-entropy loss as a remedy."
    ],
    "bestPractices": [
      "Use numerically stable operations like scipy.special.expit or clip inputs to avoid exponential overflow when computing the sigmoid function.",
      "Pair sigmoid outputs with cross-entropy loss instead of Mean Squared Error to cancel out the derivative term and maintain a steady gradient flow.",
      "Avoid using sigmoid activations in hidden layers of deep networks, substituting them with activations like ReLU that do not suffer from a small maximum derivative.",
      "Apply the chain rule correctly during backpropagation by multiplying the sigmoid derivative by the corresponding input feature or incoming gradient."
    ],
    "code": "import numpy as np\n\ndef sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\ndef sigmoid_derivative(z):\n    s = sigmoid(z)\n    return s * (1 - s)",
    "keyFormulas": [
      "\\sigma(z) = \\frac{1}{1 + e^{-z}}",
      "\\frac{d}{dz} \\sigma(z) = \\sigma(z)(1 - \\sigma(z))",
      "\\frac{d}{dx} \\left[ \\frac{1}{1 + e^{-x}} \\right] = \\frac{e^{-x}}{(1 + e^{-x})^2} = \\frac{1}{1+e^{-x}} \\cdot \\frac{e^{-x}}{1+e^{-x}}"
    ],
    "recallQuestions": [
      {
        "question": "What is the formula for the derivative of the sigmoid function in terms of its output?",
        "answer": "The derivative is given by d/dz sigma(z) = sigma(z) * (1 - sigma(z))."
      },
      {
        "question": "Where does the maximum slope of the sigmoid function occur, and what is its value?",
        "answer": "The maximum slope occurs at the center (z = 0) and has a value of 0.25."
      },
      {
        "question": "Why does the sigmoid function suffer from the vanishing gradient problem in deep networks?",
        "answer": "Because the derivative of the sigmoid is always less than or equal to 0.25, multiplying these small values across many layers causes the gradient to shrink exponentially toward zero."
      },
      {
        "question": "How does using cross-entropy loss help overcome the slow learning caused by the sigmoid derivative?",
        "answer": "Cross-entropy loss mathematically cancels the sigma(z)(1 - sigma(z)) derivative term in the gradient, allowing learning to proceed based directly on the prediction error."
      }
    ],
    "id": "derivative-of-sigmoid-function",
    "name": "Derivative of Sigmoid Function",
    "lectureNum": 74,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "precision-recall-and-f1-score": {
    "summary": "Precision, recall, and F1 score are classification metrics used to evaluate model performance, especially on imbalanced datasets where standard accuracy can be highly misleading. Precision measures the proportion of predicted positive instances that are actually positive, whereas recall measures the fraction of actual positive instances successfully identified. The F1 score is the harmonic mean of precision and recall, serving as a single balanced metric that penalizes extreme imbalances between the two.",
    "subtopics": [
      "Confusion Matrix (TP, FP, FN, TN)",
      "Precision and Recall metrics",
      "F1 Score as a Harmonic Mean",
      "Probability Thresholding & Decision Boundaries",
      "Multi-class evaluation (Macro vs. Weighted averaging)"
    ],
    "advantages": [
      "Provides a more realistic performance evaluation on imbalanced datasets than accuracy.",
      "Allows optimization for specific business goals by adjusting the classification threshold (e.g., minimizing missed cases vs. false alarms).",
      "F1 score offers a single metric to balance precision and recall when both types of errors carry significant consequences."
    ],
    "disadvantages": [
      "F1 score treats precision and recall with equal weight, which may not align with asymmetric business costs.",
      "F1 score depends on the dataset's base rate of positive instances and cannot be compared directly across different datasets.",
      "Tuning the decision threshold exhibits a trade-off where increasing recall inherently decreases precision, and vice-versa."
    ],
    "bestPractices": [
      "Never rely on accuracy alone when evaluating models on imbalanced datasets; always inspect the confusion matrix.",
      "Adjust the probability threshold (rather than using the default 0.5) using a Precision-Recall curve to find the optimal operational balance.",
      "Use macro averaging if minority classes are equally important, or weighted averaging if class frequency should dictate importance in multi-class settings.",
      "Utilize scikit-learn's classification_report to quickly inspect class-wise precision, recall, F1-score, and support."
    ],
    "code": "from sklearn.metrics import precision_score, recall_score, f1_score, classification_report\n\n# Calculate basic evaluation metrics\nprecision = precision_score(y_true, y_pred)\nrecall = recall_score(y_true, y_pred)\nf1 = f1_score(y_true, y_pred)\n\n# Generate comprehensive text report of main classification metrics\nreport = classification_report(y_true, y_pred)\nprint(report)",
    "keyFormulas": [
      "Precision = TP / (TP + FP)",
      "Recall = TP / (TP + FN)",
      "F1 Score = 2 * P * R / (P + R)"
    ],
    "recallQuestions": [
      {
        "question": "Why is accuracy a misleading metric for highly imbalanced datasets?",
        "answer": "In imbalanced datasets, a naive model that always predicts the majority class will achieve high accuracy while failing to identify any minority class instances (e.g., 0% recall)."
      },
      {
        "question": "How does changing the probability threshold affect the balance between precision and recall?",
        "answer": "Lowering the classification threshold makes the model predict the positive class more easily, which increases recall (catches more positives) but decreases precision (increases false positives). Raising the threshold does the opposite."
      },
      {
        "question": "What is the mathematical definition of the F1 score, and why is it calculated as a harmonic mean rather than an arithmetic mean?",
        "answer": "F1 score = 2 * (Precision * Recall) / (Precision + Recall). It is the harmonic mean, which heavily penalizes extreme imbalances (e.g., if precision is 1.0 but recall is 0.0, F1 is 0.0, whereas the arithmetic mean would be 0.5)."
      },
      {
        "question": "In a multi-class confusion matrix, how is the precision for a specific class (e.g., Cat) computed?",
        "answer": "Precision for a class is the number of correct predictions (TP) divided by the total number of times the model predicted that class (column total). For example, if Cat-Cat is 30 and the total predicted Cats is 45, the Cat precision is 30/45 = 0.67."
      }
    ],
    "id": "precision-recall-and-f1-score",
    "name": "Precision, Recall and F1 Score",
    "lectureNum": 77,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "roc-curve-in-machine-learning": {
    "summary": "The Receiver Operating Characteristic (ROC) curve evaluates a binary classifier's performance by plotting the True Positive Rate (TPR) against the False Positive Rate (FPR) across all possible probability thresholds. The Area Under the Curve (AUC) summarizes this trade-off as a single metric, representing the probability that a randomly chosen positive sample is ranked higher than a randomly chosen negative one. This allows developers to select an optimal decision threshold based on the real-world costs of false positives versus false negatives.",
    "subtopics": [
      "Probability thresholding and decision boundaries",
      "True Positive Rate (Sensitivity / Recall)",
      "False Positive Rate (Fall-out)",
      "Area Under the Curve (AUC) interpretation",
      "ROC Space (Ideal, worst, and random states)",
      "Operating point selection based on error costs"
    ],
    "advantages": [
      "Evaluates classifier performance across all possible probability thresholds instead of relying on a single arbitrary cutoff",
      "Enables threshold selection optimized for specific real-world costs of false positives versus false negatives",
      "Provides a threshold-independent comparison of different classifiers (like Logistic Regression and SVM) based on overall class separation quality"
    ],
    "disadvantages": [
      "Can paint an overly optimistic picture of performance on highly imbalanced datasets, where a Precision-Recall curve is more informative",
      "Depends only on the probability ranking of predictions and does not reflect whether the model's probability outputs are properly calibrated",
      "Requires post-hoc validation-set tuning to select the actual decision threshold for production deployment"
    ],
    "bestPractices": [
      "Compare classifiers using the full ROC curve or AUC rather than accuracy at a single default threshold",
      "Tune the decision threshold post-training on validation data, never on the test set",
      "Use Precision-Recall curves instead of ROC curves when the dataset is highly imbalanced",
      "Align the final operating threshold selection with the specific business costs of false positives versus false negatives"
    ],
    "code": "from sklearn.metrics import roc_curve, auc\nfpr, tpr, thresholds = roc_curve(y_true, y_scores)\nroc_auc = auc(fpr, tpr)",
    "keyFormulas": [
      "TPR = TP / (TP + FN)",
      "FPR = FP / (FP + TN)"
    ],
    "recallQuestions": [
      {
        "question": "What does the Area Under the Curve (AUC) represent probabilistically?",
        "answer": "AUC represents the probability that a randomly chosen positive sample will be assigned a higher predicted probability of being positive by the classifier than a randomly chosen negative sample."
      },
      {
        "question": "How do the True Positive Rate (TPR) and False Positive Rate (FPR) change as the decision threshold is lowered?",
        "answer": "Lowering the decision threshold increases both the TPR (recall) and the FPR (fall-out) because the model predicts the positive class more frequently."
      },
      {
        "question": "Why is the ROC curve potentially misleading on highly imbalanced datasets, and what should be used instead?",
        "answer": "On datasets with a dominant negative class, the FPR remains low even with a large absolute number of false positives because the denominator (FP + TN) is very large. Precision-Recall curves should be used instead."
      },
      {
        "question": "Why shouldn't you tune the decision threshold on the test dataset?",
        "answer": "The threshold is a hyperparameter chosen post-training. Tuning it on the test set causes data leakage and optimistic bias; it should be tuned on validation data."
      }
    ],
    "id": "roc-curve-in-machine-learning",
    "name": "ROC Curve in Machine Learning",
    "lectureNum": 78,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "logistic-regression-part-5": {
    "summary": "Logistic Regression predicts probabilities using the sigmoid function, which are mapped to binary classes by applying a decision threshold (defaulting to 0.5). The decision boundary is a linear hyperplane defined by w^T x + b = 0, which can be shifted parallel to itself by tuning the threshold to balance precision and recall. To find the optimal weights w and bias b that minimize the cross-entropy loss, gradient descent is iteratively run on the dataset.",
    "subtopics": [
      "Probability thresholding",
      "Linear decision boundaries",
      "Precision-recall tradeoff",
      "Cross-entropy loss matrix formulation",
      "Gradient descent weight updates"
    ],
    "advantages": [
      "Tuning the threshold allows matching model performance to specific business objectives, such as prioritizing recall to avoid missing critical positive cases.",
      "The model's linear decision boundary is highly interpretable, allowing direct calculation of its slope and intercept from the weights.",
      "Formulating loss and gradient descent in matrix form enables highly efficient vectorized computations during training."
    ],
    "disadvantages": [
      "The decision boundary is strictly linear, which limits performance on datasets that require complex non-linear classification boundaries.",
      "Tuning the decision threshold introduces a strict trade-off where improving precision inevitably degrades recall.",
      "Using a default 0.5 threshold is often suboptimal for imbalanced datasets, potentially predicting only the majority class."
    ],
    "bestPractices": [
      "Use a validation set or cross-validation to search for the optimal decision threshold, avoiding tuning on the test set to prevent data leakage.",
      "Implement custom thresholds manually in scikit-learn by calling predict_proba() and thresholding the output, as predict() uses a hard-coded 0.5 default.",
      "Compute the 2D boundary line slope as -w1/w2 and intercept as -b/w2 using the trained model's coefficients to visualize boundary shifting.",
      "Select the final decision threshold based on a cost-benefit analysis of False Positives versus False Negatives for the target problem."
    ],
    "code": "import numpy as np\nfrom sklearn.linear_model import LogisticRegression\n\n# Train model and apply custom threshold (e.g., 0.3)\nmodel = LogisticRegression()\nmodel.fit(X, y)\nprobs = model.predict_proba(X)[:, 1]\ny_pred_custom = (probs >= 0.3).astype(int)\n\n# Extract decision boundary slope and intercept in 2D\nw1, w2 = model.coef_[0]\nb = model.intercept_[0]\nslope = -(w1 / w2)\nintercept = -(b / w2)\n\n# Gradient descent from scratch (vectorized)\ndef gd(X, y, lr=0.5, epochs=2500):\n    X = np.insert(X, 0, 1, axis=1)\n    w = np.ones(X.shape[1])\n    for _ in range(epochs):\n        y_hat = 1 / (1 + np.exp(-np.dot(X, w)))\n        w += lr * np.dot(y - y_hat, X) / X.shape[0]\n    return w[1:], w[0]",
    "keyFormulas": [
      "\\hat{Y} = \\sigma(XW)",
      "L = -\\frac{1}{m} \\sum_{i=1}^m [y_i \\log(\\hat{y}_i) + (1 - y_i) \\log(1 - \\hat{y}_i)]",
      "L = -\\frac{1}{m} [Y^T \\log(\\hat{Y}) + (1-Y)^T \\log(1-\\hat{Y})]",
      "\\frac{dL}{dW} = -\\frac{1}{m} (Y - \\hat{Y})^T X",
      "W = W + \\frac{\\eta}{m} (Y - \\hat{Y})^T X",
      "w_1 x_1 + w_2 x_2 + b = 0 \\implies x_2 = -\\frac{w_1}{w_2} x_1 - \\frac{b}{w_2}",
      "\\hat{y} = \\begin{cases} 1 & \\text{if } \\hat{p} \\geq t \\\\ 0 & \\text{if } \\hat{p} < t \\end{cases}"
    ],
    "recallQuestions": [
      {
        "question": "Why is the decision boundary of Logistic Regression always linear, and how is it defined mathematically?",
        "answer": "The decision boundary is defined by the set of points where the predicted probability is exactly 0.5, which corresponds to the linear activation input z = 0. Mathematically, this is the hyperplane equation w^T x + b = 0. In 2D, this forms a straight line w_1 x_1 + w_2 x_2 + b = 0."
      },
      {
        "question": "How does shifting the decision threshold from 0.5 to 0.3 affect the model's precision and recall?",
        "answer": "Lowering the threshold to 0.3 makes the model more aggressive in predicting the positive class. This increases Recall (catching more true positives) but decreases Precision (introducing more false positives/false alarms) as the decision boundary shifts into the negative region."
      },
      {
        "question": "How do you calculate the slope and intercept of the 2D decision boundary using a trained scikit-learn Logistic Regression model?",
        "answer": "Using the model's coefficients and intercept, the slope is computed as -w_1 / w_2 (using -model.coef_[0][0] / model.coef_[0][1]) and the y-intercept is -b / w_2 (using -model.intercept_[0] / model.coef_[0][1])."
      },
      {
        "question": "Write the matrix form equation for the gradient of the log loss in Logistic Regression and explain the weight update rule in gradient descent.",
        "answer": "The gradient is dL/dW = -1/m * (Y - Y_hat)^T * X. In gradient descent, we subtract this gradient multiplied by learning rate, which simplifies to the update rule: W = W + lr/m * (Y - Y_hat)^T * X."
      }
    ],
    "id": "logistic-regression-part-5",
    "name": "Logistic Regression Part 5",
    "lectureNum": 75,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "softmax-regression": {
    "summary": "Softmax Regression generalizes binary Logistic Regression to multiclass classification problems where target classes are mutually exclusive. The model computes a linear logit score for each class, which is then mapped to a probability distribution using the Softmax activation function. Training is achieved by minimizing the Cross Entropy Loss, which penalizes incorrect predictions based on the probability assigned to the true class label.",
    "subtopics": [
      "Multiclass Classification",
      "Logits (Raw Scores)",
      "Softmax Activation Function",
      "One-Hot Encoding",
      "Cross Entropy Loss"
    ],
    "advantages": [
      "Natively supports multiclass classification without training multiple independent binary models (e.g., One-vs-Rest).",
      "Outputs a valid probability distribution where values are bounded between 0 and 1 and sum to exactly 1, allowing for direct probabilistic interpretation.",
      "Functions as a direct generalization of Logistic Regression, reducing exactly to binary logistic regression when class count K = 2."
    ],
    "disadvantages": [
      "Decision boundaries between classes remain strictly linear, limiting the model's capacity to fit non-linearly separable data.",
      "Can suffer from numerical overflow during exponentiation of large logits, requiring protective measures like subtracting the maximum logit value.",
      "Softmax probabilities can be overconfident, producing high probability values even for uncertain predictions near decision boundaries.",
      "Sensitive to class imbalance, which can bias predictions towards the majority class if no corrective weights or resampling are used."
    ],
    "bestPractices": [
      "Always standardize features (e.g., via StandardScaler) prior to training to help gradient descent optimize the class parameters efficiently.",
      "Explicitly set multi_class='multinomial' in scikit-learn's LogisticRegression to ensure Softmax regression is used rather than One-vs-Rest.",
      "Apply a numerical stability modification (subtracting max logit) when manually implementing the Softmax activation to prevent overflow.",
      "Ensure target labels are properly encoded (such as using one-hot representation for loss formulation) when preparing multiclass datasets."
    ],
    "code": "from sklearn.linear_model import LogisticRegression\nfrom sklearn.preprocessing import StandardScaler\n\n# Scale features and train multinomial logistic regression\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\n\nmodel = LogisticRegression(multi_class='multinomial', solver='lbfgs')\nmodel.fit(X_train_scaled, y_train)",
    "keyFormulas": [
      "z_k = w_k^T x + b_k",
      "P(y=k|x) = \\frac{e^{z_k}}{\\sum_{j=1}^{K} e^{z_j}}",
      "L = -\\sum_{k=1}^{K} y_k \\log(\\hat{y}_k) = -\\log(\\hat{y}_{\\text{true}})",
      "\\hat{y} = \\arg\\max_k \\hat{y}_k"
    ],
    "recallQuestions": [
      {
        "question": "How does Softmax Regression differ from One-vs-Rest (OvR) multiclass classification?",
        "answer": "OvR trains K independent binary classifiers, whereas Softmax Regression trains a single joint model that outputs a normalized probability distribution over all classes simultaneously."
      },
      {
        "question": "What is a logit in Softmax Regression and how is it calculated?",
        "answer": "A logit is the raw, unnormalized score for a specific class k, computed as z_k = w_k^T x + b_k using that class's weight vector and bias."
      },
      {
        "question": "What numerical issue can occur when computing Softmax, and how is it resolved?",
        "answer": "Exponentiating large logit values can cause numerical overflow. This is resolved by subtracting the maximum logit value from all logits before exponentiating, which maintains mathematical equivalence but prevents overflow."
      },
      {
        "question": "What does the Cross Entropy Loss simplify to for a single training sample?",
        "answer": "Since the true target vector is one-hot encoded, the loss simplifies to L = -log(y_hat_true), which is the negative log of the predicted probability for the correct class."
      }
    ],
    "id": "softmax-regression",
    "name": "Softmax Regression (Multinomial Logistic Regression)",
    "lectureNum": 79,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "polynomial-features-in-logistic-regression": {
    "summary": "Polynomial feature engineering maps raw input features into a higher-dimensional space to enable logistic regression to learn non-linear decision boundaries. While the model remains linear in its expanded parameters, the decision boundary in the original input space becomes curved (such as circles or parabolas). This approach improves model flexibility but causes the feature space to grow combinatorially, making proper feature scaling, regularization, and cross-validation critical to prevent overfitting.",
    "subtopics": [
      "Linear vs. non-linear decision boundaries",
      "Polynomial feature transformation and expansion",
      "Combinatorial feature growth",
      "Hyperparameter tuning (degree d and regularization C)",
      "Feature scaling post-transformation"
    ],
    "advantages": [
      "Enables modeling of complex non-linear relationships using a standard linear classifier.",
      "Maintains linear optimization mathematics, allowing the use of standard solvers.",
      "Easily integrated into standard preprocessing workflows using scikit-learn pipelines."
    ],
    "disadvantages": [
      "Feature count explodes combinatorially at higher degrees, leading to high memory and training times.",
      "Highly susceptible to overfitting (high variance) without proper regularization.",
      "Reduces model interpretability as individual coefficients no longer represent direct feature impacts.",
      "Less efficient than implicit kernel methods when expanding to very high-dimensional feature spaces."
    ],
    "bestPractices": [
      "Always apply feature scaling (e.g., StandardScaler) after expanding polynomial features to avoid solver convergence issues.",
      "Set include_bias=False in PolynomialFeatures if the downstream model already handles the intercept/bias term.",
      "Use GridSearchCV to tune both the polynomial degree and regularization strength simultaneously.",
      "Start with low degrees (degree 2 or 3) before trying complex transformations to prevent feature explosion."
    ],
    "code": "from sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.pipeline import Pipeline\n\npipe = Pipeline([\n    ('poly', PolynomialFeatures(degree=2, include_bias=False)),\n    ('scaler', StandardScaler()),\n    ('logreg', LogisticRegression(C=1.0))\n])\npipe.fit(X_train, y_train)",
    "keyFormulas": [
      "[x_1, x_2] -> [x_1, x_2, x_1^2, x_2^2, x_1 x_2]",
      "w_0 + w_1 x_1 + w_2 x_2 + w_3 x_1^2 + w_4 x_2^2 + w_5 x_1 x_2 = 0",
      "P(y=1|x) = 1 / (1 + e^(-w^T * phi(x)))",
      "num_features = (n+d)! / (d! * n!)"
    ],
    "recallQuestions": [
      {
        "question": "How does the number of features scale with the original features n and polynomial degree d?",
        "answer": "The total number of features scales combinatorially according to the binomial coefficient formula: (n+d)! / (d! * n!)."
      },
      {
        "question": "Why is it essential to scale features after performing polynomial feature expansion?",
        "answer": "Polynomial expansion generates higher-order terms (like x^2 or x^3) that have vastly different magnitudes from raw features. Without scaling, these large-magnitude features dominate the optimizer, causing convergence failure in gradient descent or solvers like lbfgs."
      },
      {
        "question": "What is the difference between explicit polynomial expansion and the kernel trick?",
        "answer": "PolynomialFeatures explicitly constructs and stores the expanded features in memory, which can be computationally and memory expensive. The kernel trick computes dot products implicitly in the higher-dimensional space without ever materializing the features."
      }
    ],
    "id": "polynomial-features-in-logistic-regression",
    "name": "Polynomial Features in Logistic Regression",
    "lectureNum": 80,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "accuracy-and-confusion-matrix": {
    "summary": "Accuracy measures the fraction of correct classifications but can be highly misleading when evaluating models on imbalanced datasets. To reveal detailed model performance, the Confusion Matrix maps predictions to actual classes across four categories: True Positives, True Negatives, False Positives (Type I errors), and False Negatives (Type II errors). This allows practitioners to analyze the trade-offs of their classification threshold based on the asymmetric costs of different errors.",
    "subtopics": [
      "Probability thresholding",
      "2x2 Confusion Matrix structure (TP, TN, FP, FN)",
      "Accuracy definition and limitations",
      "Type I (False Positive) vs Type II (False Negative) errors",
      "Cost asymmetry in error evaluation",
      "Multi-class confusion matrices"
    ],
    "advantages": [
      "Accuracy provides a simple, intuitive, and globally understood classification metric when dataset classes are balanced.",
      "The Confusion Matrix displays the complete breakdown of predictions, exposing specific failure modes (Type I vs Type II errors).",
      "It helps evaluate model utility based on the asymmetric real-world costs of errors, such as in tumor detection or spam filtering."
    ],
    "disadvantages": [
      "Accuracy can be dangerously high and misleading on highly imbalanced datasets, hiding the fact that a model completely misses the minority class.",
      "The matrix itself is a static evaluation at a single threshold; choosing the optimal threshold requires manual tuning on a validation set.",
      "Frameworks differ in matrix orientation, and misreading rows/columns (e.g., scikit-learn's default of actuals as rows and predictions as columns) can lead to incorrect conclusions."
    ],
    "bestPractices": [
      "Always report the Confusion Matrix and its derived metrics (precision, recall) alongside accuracy, especially when classes are imbalanced.",
      "Tune the probability decision threshold on a validation set, not the test set, to avoid overfitting the decision boundary.",
      "Confirm the orientation of the confusion matrix in your framework (scikit-learn defaults to sorting labels, resulting in [[TN, FP], [FN, TP]]).",
      "For multi-class classification, analyze the diagonal elements to identify which classes are correctly classified and where confusions occur."
    ],
    "code": "from sklearn.metrics import accuracy_score, confusion_matrix\n\n# Compute accuracy and the confusion matrix from ground truth and predictions\naccuracy = accuracy_score(y_true, y_pred)\ncm = confusion_matrix(y_true, y_pred)",
    "keyFormulas": [
      "\\text{Accuracy} = \\frac{\\text{TP} + \\text{TN}}{\\text{TP} + \\text{TN} + \\text{FP} + \\text{FN}}",
      "\\text{Accuracy} = \\frac{1}{N} \\sum_{i=1}^{N} \\mathbb{1}(\\hat{y}_i = y_i)",
      "\\text{Precision} = \\frac{\\text{TP}}{\\text{TP} + \\text{FP}}",
      "\\text{Recall (Sensitivity)} = \\frac{\\text{TP}}{\\text{TP} + \\text{FN}}"
    ],
    "recallQuestions": [
      {
        "question": "Why is accuracy a misleading metric for highly imbalanced datasets?",
        "answer": "A naive model that always predicts the majority class can achieve a very high accuracy score while failing to predict any instances of the critical minority class, making the model practically useless."
      },
      {
        "question": "What is the difference between a Type I error and a Type II error in classification?",
        "answer": "A Type I error is a False Positive, where the model predicts the positive class when the actual label is negative. A Type II error is a False Negative, where the model predicts the negative class when the actual label is positive."
      },
      {
        "question": "How does scikit-learn's default confusion_matrix layout arrange binary outcomes?",
        "answer": "For binary targets with default labels [0, 1], scikit-learn arranges the rows as actual labels (0, then 1) and columns as predicted labels (0, then 1), resulting in the format [[TN, FP], [FN, TP]]."
      }
    ],
    "id": "accuracy-and-confusion-matrix",
    "name": "Accuracy and Confusion Matrix",
    "lectureNum": 76,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-classifier": {
    "summary": "The Naive Bayes classifier is a probabilistic machine learning model that applies Bayes' Theorem with the assumption that all features are conditionally independent given the class label. It calculates the posterior probability of each class for a given input and selects the class with the highest probability via Maximum A Posteriori (MAP) estimation. It is computationally efficient, requires minimal training data, and performs well as a baseline classifier, especially in high-dimensional settings.",
    "subtopics": [
      "Conditional Probability",
      "Bayes' Theorem",
      "Conditional Independence Assumption",
      "Maximum A Posteriori (MAP) Decision Rule",
      "Laplace (Additive) Smoothing",
      "Log-Space Computation"
    ],
    "advantages": [
      "Highly computationally efficient, training rapidly with a single pass over the training data.",
      "Performs well in high-dimensional spaces (like text classification) and requires minimal training data.",
      "Serves as a robust baseline classifier because relative class orderings are often correct even if probability estimates are biased."
    ],
    "disadvantages": [
      "Relies on the conditional independence assumption, which rarely holds in practice and leads to overconfident probability estimates.",
      "Highly sensitive to highly correlated features, leading to double-counting of evidence and skewed predictions.",
      "Prone to the zero-frequency problem where unseen feature values during training zero out the entire joint probability distribution.",
      "Assumes features follow specific distributions (like Gaussian) for continuous data, which can fail if data is skewed or multimodal."
    ],
    "bestPractices": [
      "Use Laplace (additive) smoothing (α = 1) to prevent unseen feature values from zeroing out the joint probability.",
      "Perform computations in log-space to avoid numerical underflow when multiplying many small probabilities.",
      "Avoid using highly correlated features to prevent the model from double-counting evidence.",
      "Transform skewed continuous features (e.g., using log transforms) to better align with the Gaussian assumption of Gaussian Naive Bayes."
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nclf = GaussianNB()\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "P(Y|X) = (P(X|Y) * P(Y)) / P(X)",
      "P(A|B) = P(A ∩ B) / P(B) (where P(B) ≠ 0)",
      "P(X|Y) = ∏ P(x_i|Y)",
      "P(x_i|Y=c) = (N_ic + α) / (N_c + α * d)",
      "y_hat = argmax(log P(c) + ∑ log P(x_i|c))"
    ],
    "recallQuestions": [
      {
        "question": "What is the core 'naive' assumption in the Naive Bayes classifier?",
        "answer": "It assumes that all features are conditionally independent of each other given the class label, meaning the joint probability is simply the product of individual conditional probabilities."
      },
      {
        "question": "How does Laplace smoothing resolve the zero-probability problem in Naive Bayes?",
        "answer": "By adding a smoothing parameter alpha to the count of each feature-class pair and alpha times the number of distinct feature values to the denominator, ensuring no probability becomes zero and nullifies the entire product."
      },
      {
        "question": "In the conditional probability example of rolling two fair six-sided dice, what is P(D1 = 5 | D1 + D2 <= 10)?",
        "answer": "5/33. There are 33 outcomes where the sum is <= 10, and among those, 5 outcomes have D1 = 5 (specifically (5,1), (5,2), (5,3), (5,4), and (5,5))."
      },
      {
        "question": "Why do we compute Naive Bayes classifications in log-space?",
        "answer": "To prevent numerical underflow, which occurs when multiplying many small conditional probabilities, by converting the product into a sum of logarithms."
      }
    ],
    "id": "naive-bayes-classifier",
    "name": "Naive Bayes Classifier",
    "lectureNum": 82,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-independent": {
    "summary": "Naive Bayes is a probabilistic classification algorithm that assumes all features are conditionally independent given the class label. By utilizing this assumption, the joint probability of features decomposes into a product of individual likelihoods, simplifying calculation and training. In practice, Laplace smoothing is applied to handle unseen feature values, and log probabilities are summed to avoid numerical underflow.",
    "subtopics": [
      "Independent vs conditionally independent events",
      "Bayes' Theorem components (prior, likelihood, posterior, evidence)",
      "The Naive Bayes decision rule and classification",
      "Laplace smoothing (handling the zero probability problem)",
      "Log-space probability summation"
    ],
    "advantages": [
      "Highly computationally efficient to train and predict because features are processed independently.",
      "Performs exceptionally well in high-dimensional text classification tasks like spam filtering.",
      "Requires relatively small amounts of training data to estimate necessary parameters."
    ],
    "disadvantages": [
      "The strong feature independence assumption is rarely satisfied in real-world datasets.",
      "Vulnerable to the zero-probability problem if a feature value does not appear in the training data.",
      "Probability estimates can be poorly calibrated (overconfident) when features are highly correlated."
    ],
    "bestPractices": [
      "Use Laplace smoothing (alpha=1.0) to prevent zero probabilities from neutralizing the classification calculation.",
      "Perform computation in log-space to avoid floating-point underflow when multiplying many small probabilities.",
      "Choose the correct Naive Bayes variant (e.g., CategoricalNB for categorical data, GaussianNB for continuous data)."
    ],
    "code": "from sklearn.naive_bayes import CategoricalNB\nmodel = CategoricalNB()\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)",
    "keyFormulas": [
      "P(A \\cap B) = P(A) * P(B)",
      "P(A|B) = \\frac{n(A \\cap B)}{n(B)}",
      "P(x_1, x_2, \\dots, x_n | C) = \\prod_{i=1}^{n} P(x_i | C)",
      "\\hat{y} = \\arg\\max_C P(C) \\prod_{i=1}^{n} P(x_i|C)"
    ],
    "recallQuestions": [
      {
        "question": "What is the core mathematical assumption behind the Naive Bayes classifier?",
        "answer": "It assumes that all input features are conditionally independent of each other given the class label."
      },
      {
        "question": "What is the 'zero probability problem' and how is it resolved in Naive Bayes?",
        "answer": "If a feature value has never appeared with a class in the training data, its conditional probability is 0, which zeroes out the entire product. This is resolved using Laplace smoothing by adding a small constant (usually 1.0) to all feature counts."
      },
      {
        "question": "Why are Naive Bayes calculations typically carried out in log-space?",
        "answer": "Multiplying many small probability values can lead to numerical underflow. Computing in log-space converts the multiplication of probabilities into addition, preventing underflow and keeping calculations stable."
      }
    ],
    "id": "naive-bayes-independent",
    "name": "Naive Bayes: Independent Events",
    "lectureNum": 83,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "logistic-hyperparameters": {
    "summary": "Logistic Regression relies on hyperparameter tuning of the inverse regularization strength `C` and optimization `solver` choices to control model complexity and convergence. To classify non-linearly separable data, `PolynomialFeatures` transforms inputs into polynomial combinations, mapping the problem to a higher-dimensional space where a linear boundary can be fit. Because polynomial transformations generate features of vastly different scales, incorporating `StandardScaler` is crucial to prevent optimization failure, especially with solvers like `saga` and `sag` that are sensitive to unscaled inputs.",
    "subtopics": [
      "C parameter (inverse regularization strength)",
      "Solver options and suitability",
      "Polynomial feature expansion",
      "Feature scaling in polynomial pipelines",
      "Penalty and loss configuration"
    ],
    "advantages": [
      "Allows linear models to learn complex, non-linear decision boundaries (e.g., circular or elliptical) through feature space mapping.",
      "Enables optimization tuning via solvers tailored to data size (e.g., saga for large datasets) and regularization requirements.",
      "Provides explicit complexity control via the C parameter to balance the bias-variance tradeoff and prevent overfitting."
    ],
    "disadvantages": [
      "Polynomial feature expansion scales combinatorially with feature count and degree, leading to memory and computational bottlenecks.",
      "Solvers like sag and saga are not robust to unscaled features, requiring mandatory feature scaling after polynomial transformation.",
      "The liblinear solver cannot handle multinomial loss directly and is forced to penalize the intercept term, which is often undesirable."
    ],
    "bestPractices": [
      "Always chain PolynomialFeatures and StandardScaler in a pipeline before fitting LogisticRegression to ensure solver convergence.",
      "Use solver='lbfgs' (the default) for general L2-penalized problems on small to medium datasets, and solver='saga' for large datasets or L1/elasticnet penalties.",
      "Perform a logarithmic grid search over C (e.g., [0.001, 0.01, 0.1, 1, 10, 100]) to find the optimal inverse regularization strength.",
      "Keep polynomial degrees low (typically 2 or 3) to prevent feature explosion and severe overfitting."
    ],
    "code": "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import PolynomialFeatures, StandardScaler\nfrom sklearn.linear_model import LogisticRegression\n\n# Pipeline incorporating polynomial expansion, feature scaling, and regularized logistic regression\nclf = make_pipeline(\n    PolynomialFeatures(degree=2),\n    StandardScaler(),\n    LogisticRegression(C=1.0, solver='lbfgs')\n)\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "J(\\theta) = -\\frac{1}{m} \\sum_{i=1}^{m} \\left[ y^{(i)} \\log(h_\\theta(x^{(i)})) + (1 - y^{(i)}) \\log(1 - h_\\theta(x^{(i)})) \\right] + \\frac{1}{C} \\sum_{j=1}^{n} \\theta_j^2",
      "h_\\theta(x) = \\sigma(\\theta^T x) = \\frac{1}{1 + e^{-\\theta^T x}}",
      "\\phi(x) = [1, x_1, x_2, x_1^2, x_2^2, x_1 x_2]"
    ],
    "recallQuestions": [
      {
        "question": "How does the C parameter affect the regularization strength and bias-variance tradeoff in Logistic Regression?",
        "answer": "C is the inverse regularization strength. A smaller C value results in stronger regularization (high bias, low variance, preventing overfitting), while a larger C value results in weaker regularization (low bias, high variance, increasing the risk of overfitting)."
      },
      {
        "question": "Why is feature scaling essential when using PolynomialFeatures, particularly with sag or saga solvers?",
        "answer": "Polynomial expansion creates features with widely different scales (e.g., squaring large values). Since sag and saga solvers are not robust to unscaled datasets, omitting StandardScaler can cause slow convergence or failure to converge."
      },
      {
        "question": "Which scikit-learn solvers support L1 regularization, and which is preferred for large-scale multinomial classification?",
        "answer": "Only liblinear and saga support L1 penalties. For large-scale multinomial classification, saga is preferred because liblinear does not support multinomial loss directly and scales poorly to large datasets."
      },
      {
        "question": "What is a major optimization difference between liblinear and other solvers regarding the intercept term?",
        "answer": "The liblinear solver penalizes the intercept term during regularization, which is generally considered bad practice, whereas lbfgs, newton-cg, sag, and saga do not penalize the intercept."
      }
    ],
    "id": "logistic-hyperparameters",
    "name": "Logistic Regression Hyperparameters & Polynomials",
    "lectureNum": 81,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-bayes-theorem": {
    "summary": "Bayes' Theorem provides the mathematical framework to calculate the posterior probability of a class given the observed features by combining the prior probability and feature likelihood. Naive Bayes simplifies this calculation by naively assuming conditional independence among features given the class, which reduces the joint likelihood to a product of individual probabilities. The classifier predicts the class maximizing this product using the Maximum A Posteriori (MAP) rule, safely omitting the constant evidence term unless absolute probabilities are required.",
    "subtopics": [
      "Conditional probability and Bayes' Theorem derivation",
      "Prior, likelihood, evidence, and posterior probabilities",
      "The naive conditional independence assumption",
      "Maximum A Posteriori (MAP) decision rule",
      "Zero probability problem and Laplace smoothing",
      "Numerical underflow and log-probability conversion"
    ],
    "advantages": [
      "Highly computationally tractable and simple to compute because the feature independence assumption simplifies joint likelihood to a product of 1D distributions.",
      "Robust in predicting the correct class ranking or ordering even when the naive independence assumption is violated in practice.",
      "Naturally handles continuous features by modeling their likelihood using parametric distributions like the Gaussian distribution."
    ],
    "disadvantages": [
      "The naive independence assumption is often unrealistic in practice as features are frequently correlated.",
      "Extremely sensitive to unseen feature values during training, where a zero likelihood zeroes out the entire posterior probability.",
      "Prone to numerical underflow when multiplying many small feature probabilities together, requiring conversion to log space.",
      "Requires assuming a specific probability distribution (e.g., Gaussian) for continuous features, which can lead to poor estimates if the actual distribution is heavily skewed."
    ],
    "bestPractices": [
      "Use Laplace smoothing (adding a small constant to all counts) to prevent zero probabilities from zeroing out the entire posterior.",
      "Work with log probabilities (converting the product into a sum of logs) to prevent numerical underflow with high-dimensional feature spaces.",
      "Omit the evidence term P(X) when comparing classes for classification, but compute it if actual posterior probability values are required.",
      "Check distribution assumptions for continuous features, using non-parametric approaches like histograms or KDE if features are heavily skewed."
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nclf = GaussianNB()\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "P(A|B) = \\frac{P(B|A) P(A)}{P(B)}",
      "P(A|B) = \\frac{P(A \\cap B)}{P(B)}",
      "\\hat{y} = \\arg\\max_{y} P(y) \\prod_{i=1}^{n} P(x_i|y)",
      "P(x_i|y) = \\frac{1}{\\sqrt{2\\pi\\sigma_y^2}} \\exp\\left(-\\frac{(x_i - \\mu_y)^2}{2\\sigma_y^2}\\right)"
    ],
    "recallQuestions": [
      {
        "question": "How is Bayes' Theorem derived from conditional probability?",
        "answer": "It starts with the conditional probability formula P(A|B) = P(A ∩ B) / P(B). By substituting the identity P(A ∩ B) = P(B|A) P(A) into the numerator, we obtain Bayes' Theorem: P(A|B) = P(B|A) P(A) / P(B) (where P(B) ≠ 0)."
      },
      {
        "question": "What is the 'naive' assumption in Naive Bayes, and why is it used?",
        "answer": "The naive assumption is that all features are conditionally independent given the class, meaning P(X|Y) = P(x1|Y) * P(x2|Y) * ... * P(xn|Y). It is used to simplify the joint likelihood calculation, making the computation highly tractable even for high-dimensional feature spaces."
      },
      {
        "question": "What is the zero probability problem, and how is it resolved?",
        "answer": "If a feature value does not appear with a certain class in the training data, its conditional probability becomes zero, which zeroes out the entire posterior probability. This is resolved by Laplace smoothing, which adds a small constant to all counts to prevent zero probability estimates."
      },
      {
        "question": "Why are log probabilities used in practical implementations of Naive Bayes?",
        "answer": "Multiplying many small probabilities can cause numerical underflow, where the product rounds down to absolute zero. Converting the product of probabilities into a sum of log probabilities (log P(y) + ∑ log P(xi|y)) avoids this underflow."
      }
    ],
    "id": "naive-bayes-bayes-theorem",
    "name": "Naive Bayes: Bayes Theorem",
    "lectureNum": 85,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-mutually-exclusive": {
    "summary": "Naive Bayes classification operates on the assumption that classes are mutually exclusive, meaning a single data point belongs to exactly one class and the posterior probabilities across all classes sum to one. Predictions are made using Bayes' Theorem by selecting the class that maximizes this posterior probability. Although the default decision threshold is 0.5 for binary classification, it can be adjusted to balance precision and recall based on the cost of errors.",
    "subtopics": [
      "Mutually exclusive vs. independent events",
      "Posterior probability sum rule",
      "Decision boundary conditions (linear vs. quadratic)",
      "Probability thresholding for custom decision rules",
      "Log-Odds decision formulation"
    ],
    "advantages": [
      "Provides calibrated probability outputs that sum to one across mutually exclusive classes.",
      "Allows post-training decision threshold adjustment without needing to retrain the model.",
      "Enables flexible decision boundaries (linear or quadratic) depending on variance assumptions."
    ],
    "disadvantages": [
      "Sensitive to class imbalance, as prior probabilities can disproportionately bias predictions.",
      "Assumes feature independence, which is rarely met in real-world scenarios.",
      "Requires custom threshold tuning when false positive and false negative costs are unequal."
    ],
    "bestPractices": [
      "Use predict_proba() to retrieve class probabilities when implementing custom decision thresholds.",
      "Tune decision thresholds using cross-validation to optimize metrics like F1-score or precision/recall.",
      "Employ the log-odds formulation to avoid numerical underflow when computing joint probabilities."
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nclf = GaussianNB()\nclf.fit(X_train, y_train)\nprobs = clf.predict_proba(X_test)\ny_pred = (probs[:, 1] > 0.8).astype(int)",
    "keyFormulas": [
      "P(A \\cap B) = 0 \\text{ and } P(A|B) = 0 \\text{ (for mutually exclusive events A, B)}",
      "P(y_1|x) + P(y_2|x) + \\dots + P(y_K|x) = 1",
      "P(y|x) = \\frac{P(x|y) \\cdot P(y)}{P(x)}",
      "\\log\\left(\\frac{P(y=1|x)}{P(y=0|x)}\\right) = \\log\\left(\\frac{P(x|y=1)}{P(x|y=0)}\\right) + \\log\\left(\\frac{P(y=1)}{P(y=0)}\\right)"
    ],
    "recallQuestions": [
      {
        "question": "What are the values of P(A ∩ B) and P(A|B) for two mutually exclusive events A and B?",
        "answer": "For mutually exclusive events, P(A ∩ B) = 0 and P(A|B) = 0."
      },
      {
        "question": "Why do posterior probabilities sum to 1 in Naive Bayes, and what rule is used for prediction?",
        "answer": "They sum to 1 because the classes are mutually exclusive, and prediction uses the argmax rule to select the class with the highest probability."
      },
      {
        "question": "Under what condition does Gaussian Naive Bayes produce a linear decision boundary instead of a quadratic one?",
        "answer": "It produces a linear boundary when feature variances are assumed to be equal across all classes."
      }
    ],
    "id": "naive-bayes-mutually-exclusive",
    "name": "Naive Bayes: Mutually Exclusive",
    "lectureNum": 84,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-theorem-problems": {
    "summary": "Naive Bayes calculates posterior probabilities of classes using Bayes' Theorem under the assumption that features are conditionally independent. The decision boundary is not learned directly but emerges from these distributions, forming a quadratic boundary in general or a linear one when variances are equal. To turn probabilities into decisions, a tunable threshold is used to control the trade-off between precision and recall.",
    "subtopics": [
      "Bayes' Theorem and total probability",
      "Probability thresholding and the precision-recall trade-off",
      "Linear and quadratic decision boundaries",
      "Hyperparameter tuning (Priors, Laplace smoothing, Variance smoothing)",
      "Log-sum trick for numerical underflow"
    ],
    "advantages": [
      "Serves as an extremely fast, computationally efficient, and robust baseline classifier",
      "Outputs actual probabilities allowing flexible decision threshold tuning",
      "Requires very few hyperparameters and performs well even with relatively small datasets"
    ],
    "disadvantages": [
      "Relies on a strict feature independence assumption that rarely holds in real-world data",
      "Prone to numerical underflow with high-dimensional feature spaces",
      "Suffers from the zero-probability problem for unseen features unless smoothing is applied"
    ],
    "bestPractices": [
      "Use predict_proba() instead of predict() to get probabilities and tune the decision threshold on a validation set",
      "Apply Laplace smoothing (alpha >= 1) in MultinomialNB to prevent unseen features from zeroing out predictions",
      "Implement the log-sum trick to perform computations in log-probability space to prevent underflow",
      "Tune the variance smoothing parameter in GaussianNB to stabilize variance estimation"
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nimport numpy as np\n\n# Fit estimator and get probabilities\ngnb = GaussianNB()\ngnb.fit(X_train, y_train)\nprobs = gnb.predict_proba(X_test)[:, 1]\n\n# Apply a custom decision threshold (e.g., 0.3)\ny_pred = (probs >= 0.3).astype(int)",
    "keyFormulas": [
      "P(A|B) = P(B|A)P(A) / P(B)",
      "P(D) = P(D|M_1)P(M_1) + P(D|M_2)P(M_2) + P(D|M_3)P(M_3)",
      "log P(C_k | x) \\propto log P(C_k) + \\sum log P(x_i | C_k)",
      "x^* = (\\mu_1 + \\mu_2) / 2"
    ],
    "recallQuestions": [
      {
        "question": "Given machines M1, M2, and M3 producing 20%, 30%, and 50% of factory items with defect rates of 5%, 3%, and 1% respectively, what is the probability that a defective item came from machine M3?",
        "answer": "Using Bayes' Theorem, P(M3|D) = P(D|M3)P(M3) / [P(D|M1)P(M1) + P(D|M2)P(M2) + P(D|M3)P(M3)] = (0.01 * 0.5) / (0.05 * 0.2 + 0.03 * 0.3 + 0.01 * 0.5) = 0.005 / 0.024 = 5/24 ≈ 20.83%."
      },
      {
        "question": "When does the decision boundary of a Gaussian Naive Bayes classifier become linear rather than quadratic?",
        "answer": "The decision boundary becomes linear when all classes share the exact same variance structure (covariance) for each feature, causing the quadratic terms in the exponent of the Gaussian conditional likelihoods to cancel out."
      },
      {
        "question": "What is the purpose of Laplace smoothing in Naive Bayes, and what value is typically used?",
        "answer": "Laplace smoothing (typically alpha = 1) adds a small value to the count of each feature-class combination during training to prevent zero probabilities (unseen features zeroing out the entire posterior product) when encountering new data."
      }
    ],
    "id": "naive-bayes-theorem-problems",
    "name": "Naive Bayes: Bayes Problems",
    "lectureNum": 86,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-intuition": {
    "summary": "Naive Bayes is a probabilistic classifier based on Bayes' Theorem that assumes conditional independence among all features given the class label. By calculating prior class probabilities and the product of individual feature likelihoods, it classifies new points into the class maximizing the posterior probability. It is a highly efficient, fast baseline model that works well in high-dimensional domains like text classification, though it often generates overconfident, poorly calibrated probability estimates.",
    "subtopics": [
      "Bayes' Theorem components (Prior, Likelihood, Posterior, Evidence)",
      "The Naive Conditional Independence Assumption",
      "Laplace Smoothing for zero-probability mitigation",
      "Gaussian Naive Bayes for continuous features",
      "Probability thresholding and calibration (overconfidence)"
    ],
    "advantages": [
      "Highly computationally efficient with very fast training and prediction times.",
      "Requires very little training data compared to other models to estimate parameters effectively.",
      "Performs exceptionally well in high-dimensional settings, such as text classification and spam filtering."
    ],
    "disadvantages": [
      "Features are assumed to be independent given the class, leading to double-counting and inflated importance for correlated features.",
      "Raw probability predictions are notoriously overconfident and poorly calibrated, requiring post-processing.",
      "Susceptible to the zero-probability problem where unseen categorical feature values in the test set zero out the entire product."
    ],
    "bestPractices": [
      "Apply Laplace smoothing (alpha >= 1) to prevent zero-probability errors when working with discrete features.",
      "De-correlate features before training using feature selection to eliminate redundant variables that violate the independence assumption.",
      "Utilize probability calibration (e.g., CalibratedClassifierCV) if the model's actual confidence scores are needed.",
      "Transform skewed continuous features (e.g., using log or Box-Cox transformations) to better satisfy the normality assumption of Gaussian Naive Bayes."
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nclf = GaussianNB()\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "P(C_k | x_1, x_2, ..., x_n) = \\frac{P(C_k) \\cdot P(x_1, x_2, ..., x_n | C_k)}{P(x_1, x_2, ..., x_n)}",
      "P(x_1, x_2, ..., x_n | C_k) = \\prod_{i=1}^{n} P(x_i | C_k)",
      "P(x_i | C_k) = \\frac{1}{\\sqrt{2\\pi\\sigma_{ik}^2}} \\exp\\left(-\\frac{(x_i - \\mu_{ik})^2}{2\\sigma_{ik}^2}\\right)",
      "P(x_i | C_k) = \\frac{N_{ik} + \\alpha}{N_k + \\alpha \\cdot n}"
    ],
    "recallQuestions": [
      {
        "question": "What is the 'naive' assumption in the Naive Bayes classifier, and how does it simplify calculations?",
        "answer": "It assumes that all features are conditionally independent given the class label. This simplifies calculations by allowing the joint probability P(x_1, ..., x_n | C_k) to be computed as the product of individual probabilities P(x_i | C_k), avoiding the need to calculate high-dimensional joint likelihoods."
      },
      {
        "question": "In the lecture's whiteboard example with 8 matches, what are the relative posterior probability values (numerator products) calculated for the query {toss = lost, venue = Mumbai, outlook = Sunny} for classes 'Won' and 'Lost', and what is the final prediction?",
        "answer": "For class 'Won': P(lost|W)*P(Mumbai|W)*P(Sunny|W)*P(W) = 1/5 * 2/5 * 4/5 * 5/8 = 0.04. For class 'Lost': P(lost|L)*P(Mumbai|L)*P(Sunny|L)*P(L) = 1/3 * 1/3 * 1/3 * 3/8 = 1/72 ≈ 0.0139. Since 0.04 > 0.0139, the final prediction is 'Won'."
      },
      {
        "question": "Why are raw probability predictions from a Naive Bayes classifier often not reliable as actual confidences, and how can they be fixed?",
        "answer": "The probabilities tend to be extremely overconfident (pushed close to 0 or 1) because the independence assumption leads to multiplying many independent probabilities. This can be corrected using probability calibration techniques such as CalibratedClassifierCV."
      },
      {
        "question": "What is the zero-probability problem in Naive Bayes, and how is it resolved mathematically?",
        "answer": "If a feature value never appears in a class during training, its likelihood is 0, which makes the entire joint product 0. It is resolved using Laplace smoothing: P(x_i | C_k) = (N_ik + alpha) / (N_k + alpha * n), where alpha (typically >= 1) is added to the numerator and alpha * n to the denominator."
      }
    ],
    "id": "naive-bayes-intuition",
    "name": "Naive Bayes Classifier Intuition",
    "lectureNum": 87,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes": {
    "summary": "Naive Bayes is a probabilistic classifier based on Bayes' Theorem that classifies samples by maximizing the posterior class probability. It assumes that all features are conditionally independent of each other given the class label, which simplifies the estimation of joint probabilities. Training is extremely fast because it only requires counting frequencies or estimating distribution parameters without any iterative optimization loop.",
    "subtopics": [
      "Bayes Theorem",
      "Conditional Independence Assumption",
      "Naive Bayes Decision Rule",
      "Laplace Smoothing",
      "Gaussian, Multinomial, and Bernoulli Likelihoods",
      "Log-Space Computation"
    ],
    "advantages": [
      "Extremely fast to train and predict because it requires only count or parameter estimation rather than iterative optimization.",
      "Performs well with high-dimensional text data (e.g., spam filtering, sentiment analysis) and handles small training datasets effectively.",
      "Highly scalable and computationally efficient."
    ],
    "disadvantages": [
      "The conditional independence assumption is rarely true in practice, causing predicted probability estimates to be poorly calibrated (though class rankings often remain correct).",
      "High feature correlation can lead to double-counting evidence, making the model overconfident.",
      "Continuous feature likelihoods assume normal distributions in GaussianNB, which performs poorly if features are heavily skewed or multimodal."
    ],
    "bestPractices": [
      "Use MultinomialNB for text word counts or TF-IDF frequencies, BernoulliNB for binary word presence indicators, and GaussianNB for continuous variables.",
      "Always apply Laplace smoothing (alpha >= 1) to prevent zero-probability products from unseen feature-class combinations.",
      "Perform computations in log-space to prevent floating-point underflow when dealing with high-dimensional feature spaces.",
      "Transform skewed continuous variables or use kernel density estimation before feeding them into GaussianNB."
    ],
    "code": "from sklearn.naive_bayes import MultinomialNB\nimport numpy as np\n\n# Train Multinomial Naive Bayes with Laplace smoothing\nX_train = np.array([[1, 2], [3, 4], [0, 1]])\ny_train = np.array([0, 1, 0])\n\nmodel = MultinomialNB(alpha=1.0)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "P(C_k | X) = \\frac{1}{Z} P(C_k) \\prod_{i=1}^{n} P(x_i | C_k)",
      "\\hat{y} = \\arg\\max_{k \\in \\{1, \\dots, K\\}} P(C_k) \\prod_{i=1}^{n} P(x_i | C_k)",
      "\\hat{y} = \\arg\\max_{k \\in \\{1, \\dots, K\\}} \\left[ \\log P(C_k) + \\sum_{i=1}^{n} \\log P(x_i | C_k) \\right]",
      "P(x_i | C_k) = \\frac{1}{\\sqrt{2\\pi\\sigma_{ik}^2}} \\exp\\left(-\\frac{(x_i - \\mu_{ik})^2}{2\\sigma_{ik}^2}\\right)",
      "P(X_i = v | C_k) = \\frac{\\text{count}(X_i = v, C_k) + \\alpha}{\\text{count}(C_k) + \\alpha \\cdot n_v}"
    ],
    "recallQuestions": [
      {
        "question": "What is the conditional independence assumption in Naive Bayes, and why is it used?",
        "answer": "It assumes that all features are independent of each other given the class label. It is used to simplify the joint probability likelihood calculation into a product of simple marginal likelihoods, making the computation tractable even with many features."
      },
      {
        "question": "Why is Laplace smoothing crucial for Naive Bayes classifiers?",
        "answer": "If a feature value never appears with a class in the training data, its probability estimate is zero. Without smoothing, multiplying this zero with other probabilities would make the entire class probability zero. Laplace smoothing adds a small alpha constant to counts to prevent this."
      },
      {
        "question": "Why should Naive Bayes calculations be performed in log-space?",
        "answer": "Multiplying many small probabilities can result in floating-point underflow, rounding the probability to absolute zero. Log-space converts multiplication of probabilities into addition of log-probabilities, maintaining numerical stability."
      },
      {
        "question": "Under what condition can Naive Bayes make overconfident predictions?",
        "answer": "When features are highly correlated, Naive Bayes effectively double-counts the evidence since it ignores correlation, resulting in poorly calibrated and overconfident probability estimates."
      }
    ],
    "id": "naive-bayes",
    "name": "Naive Bayes Classifier",
    "lectureNum": 88,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-code-example": {
    "summary": "Naive Bayes is a classification algorithm that applies Bayes' Theorem under the strong assumption that all features are conditionally independent given the class label. It computes class priors and feature likelihoods (either via normal distributions for continuous data or lookup tables for categorical data) to determine the class with the highest posterior probability. In practice, the computations are performed in log-space to prevent numerical underflow, and variance smoothing is used to prevent division-by-zero errors.",
    "subtopics": [
      "Naive independence assumption",
      "Gaussian likelihood calculation",
      "Log-space probability summation",
      "Probability thresholding and post-training tuning",
      "Variance smoothing regularization"
    ],
    "advantages": [
      "Extremely fast and computationally efficient for training and prediction.",
      "Performs well on high-dimensional datasets like text classification and spam detection.",
      "Provides direct probability estimates that can be dynamically thresholded."
    ],
    "disadvantages": [
      "Assumes conditional independence, leading to overconfident predictions when features are correlated.",
      "Prone to numerical underflow if joint probabilities are multiplied directly instead of summed in log-space.",
      "Fails with division-by-zero errors if a feature has zero variance within a class without smoothing."
    ],
    "bestPractices": [
      "Sum log-probabilities rather than multiplying raw probabilities to avoid numerical underflow.",
      "Use var_smoothing to add a small value to variances, preventing division-by-zero errors.",
      "Tune the var_smoothing parameter using cross-validation to prevent model overfitting.",
      "Adjust decision thresholds post-training rather than retraining the model when dealing with class imbalance."
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nclf = GaussianNB(var_smoothing=1e-9)\nclf.fit(X_train, y_train)\ny_pred = clf.predict(X_test)",
    "keyFormulas": [
      "P(y | x_1, \\dots, x_n) \\propto P(y) \\prod_{i=1}^{n} P(x_i | y)",
      "\\log P(y | x) \\propto \\log P(y) + \\sum_{i} \\log P(x_i | y)",
      "P(x_i | y) = \\frac{1}{\\sqrt{2\\pi\\sigma_{i,y}^2}} \\exp\\left(-\\frac{(x_i - \\mu_{i,y})^2}{2\\sigma_{i,y}^2}\\right)"
    ],
    "recallQuestions": [
      {
        "question": "What is the core naive assumption in Naive Bayes classification?",
        "answer": "It assumes that all input features are conditionally independent of each other given the target class label."
      },
      {
        "question": "Why is computing Naive Bayes probabilities in log-space essential for practical implementation?",
        "answer": "Multiplying many small fractional probabilities can cause numerical underflow, causing the computer to round the result to zero. Summing logs of probabilities prevents this."
      },
      {
        "question": "How does scikit-learn's GaussianNB handle features with zero variance within a class?",
        "answer": "It uses the var_smoothing hyperparameter to add a small fraction of the largest feature variance to all variances, preventing division-by-zero errors during likelihood calculation."
      }
    ],
    "id": "naive-bayes-code-example",
    "name": "Naive Bayes Simple Code",
    "lectureNum": 89,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "naive-bayes-part-9": {
    "summary": "Gaussian Naive Bayes handles continuous numerical features by assuming they follow a specific probability distribution, most commonly the Gaussian (normal) distribution. For each class, the model estimates the mean and standard deviation of each feature to construct a probability density function (PDF). During inference, continuous feature values are passed through these PDFs to compute class-conditional probabilities, which are then combined with prior probabilities to determine the final class.",
    "subtopics": [
      "Continuous numerical features",
      "Gaussian (normal) distribution assumption",
      "Probability Density Function (PDF)",
      "Class-conditional parameter estimation (mean and variance)",
      "Alternative probability distributions (Binomial, Multinomial, Poisson)"
    ],
    "advantages": [
      "Highly efficient, requiring only the calculation of mean and variance for each feature per class.",
      "Performs well with relatively small datasets compared to complex models since it estimates fewer parameters.",
      "Fast training and prediction speeds, making it suitable for real-time applications."
    ],
    "disadvantages": [
      "Strongly relies on the assumption that numerical features follow a Gaussian distribution, which can hurt performance if data is highly skewed.",
      "Assumes features are conditionally independent, which is often violated in practice (e.g., correlation between height and weight).",
      "Can suffer from numerical instability if the variance of a feature is zero or extremely small."
    ],
    "bestPractices": [
      "Apply power transformations (e.g., Box-Cox or log transform) to skewed features to make them look more Gaussian.",
      "Tune the `var_smoothing` hyperparameter to add a fraction of the largest variance to all variances, preventing division by zero.",
      "Always use `predict_proba()` to inspect class probabilities instead of relying solely on hardcoded class predictions."
    ],
    "code": "from sklearn.naive_bayes import GaussianNB\nmodel = GaussianNB()\nmodel.fit(X, y)",
    "keyFormulas": [
      "f(x) = \\frac{1}{\\sigma \\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}"
    ],
    "recallQuestions": [
      {
        "question": "Why can't we compute the class-conditional probability of a continuous feature by counting frequencies, and how does Gaussian Naive Bayes solve this?",
        "answer": "Continuous features have infinite possible values, making the probability of observing any exact value zero. Gaussian Naive Bayes solves this by assuming the feature follows a normal distribution and calculating the probability density at that value using the feature's class-specific mean and standard deviation."
      },
      {
        "question": "What parameters are estimated for each numerical feature in Gaussian Naive Bayes?",
        "answer": "The model estimates the mean (\\mu) and standard deviation (\\sigma) for each feature independently for each target class."
      },
      {
        "question": "What are the other types of random variables or distributions mentioned that can be used for numerical data in Naive Bayes?",
        "answer": "Binomial random variables, Multinomial random variables, and Poisson random variables."
      }
    ],
    "id": "naive-bayes-part-9",
    "name": "Naive Bayes Part 9",
    "lectureNum": 90,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "svm": {
    "summary": "Support Vector Machines (SVMs) find the optimal decision boundary that maximizes the margin between classes, defined entirely by the closest training points called support vectors. Soft Margin SVMs introduce slack variables and a regularization parameter C to allow controlled margin violations on noisy or overlapping data. By using the Kernel Trick (e.g., with the RBF kernel controlled by gamma), SVMs efficiently find non-linear boundaries in higher dimensions without explicit projection. This max-margin framework extends to regression (SVR) by fitting a flat function within an epsilon-insensitive tube where errors smaller than epsilon are ignored.",
    "subtopics": [
      "Hyperplane and Max-Margin Principle",
      "Support Vectors",
      "Hard Margin vs. Soft Margin (C Parameter)",
      "Kernel Trick & RBF Kernel (gamma Parameter)",
      "Support Vector Regression (SVR & epsilon-insensitive tube)"
    ],
    "advantages": [
      "Highly effective in high-dimensional spaces.",
      "Memory-efficient because the decision boundary is determined solely by the subset of support vectors.",
      "Versatile in finding complex, non-linear boundaries using the Kernel Trick without explicit feature expansion."
    ],
    "disadvantages": [
      "Scales poorly to very large datasets because training and kernel matrix storage scale quadratically with sample size.",
      "Highly sensitive to feature scales, making scaling/standardization of features mandatory.",
      "Hyperparameters (C, gamma, and epsilon) are highly sensitive, interact with each other, and require careful tuning."
    ],
    "bestPractices": [
      "Always standardize features using StandardScaler or MinMaxScaler before training an SVM.",
      "Use Soft Margin SVM (SVC/SVR) for real-world noisy data to prevent optimization convergence failure.",
      "Tune hyperparameters C, gamma (for RBF), and epsilon (for SVR) simultaneously using cross-validation (e.g., GridSearchCV).",
      "For large datasets with many samples, use LinearSVC or SGDClassifier with hinge loss to avoid quadratic scaling limits."
    ],
    "code": "from sklearn.svm import SVC, SVR\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# SVC Classification Pipeline\nsvc = make_pipeline(StandardScaler(), SVC(kernel='rbf', C=1.0, gamma='scale'))\nsvc.fit(X_train, y_train)\n\n# SVR Regression Pipeline\nsvr = make_pipeline(StandardScaler(), SVR(kernel='rbf', C=100.0, epsilon=5.0))\nsvr.fit(X_reg, y_reg)",
    "keyFormulas": [
      "w^T x + b = 0",
      "Margin = \\frac{2}{||w||}",
      "Hard Margin: \\min_{w,b} \\frac{1}{2}||w||^2 \\quad \\text{s.t.} \\quad y_i(w^T x_i + b) \\geq 1",
      "Soft Margin: \\min_{w,b,\\xi} \\frac{1}{2}||w||^2 + C \\sum_{i=1}^n \\xi_i \\quad \\text{s.t.} \\quad y_i(w^T x_i + b) \\geq 1 - \\xi_i",
      "RBF Kernel: K(x_i, x_j) = \\exp(-\\gamma ||x_i - x_j||^2)",
      "SVR Objective: \\min_{w,b} \\frac{1}{2}||w||^2 + C \\sum_{i=1}^n \\max(0, |y_i - (w^T x_i + b)| - \\epsilon)"
    ],
    "recallQuestions": [
      {
        "question": "What are support vectors in an SVM and what is their role in the model?",
        "answer": "Support vectors are the training data points that lie directly on the margins of the decision boundary. The hyperplane is entirely defined by these points, meaning removing any other points has no effect on the model's decision boundary."
      },
      {
        "question": "How does the parameter C control the trade-off in a Soft Margin SVM?",
        "answer": "C is a regularization parameter that penalizes margin violations. A large C heavily penalizes violations, resulting in a narrower margin (low bias, high variance), while a small C allows more violations, resulting in a wider margin (high bias, low variance)."
      },
      {
        "question": "What is the Kernel Trick and how does it benefit SVMs?",
        "answer": "The Kernel Trick calculates the similarity (dot product) of data points in a higher-dimensional space using a kernel function (like RBF) without explicitly projecting the features. This allows SVMs to learn non-linear boundaries with low computational cost."
      },
      {
        "question": "How does Support Vector Regression (SVR) utilize the epsilon-insensitive tube?",
        "answer": "SVR fits a tube of width 2*epsilon around the regression function. Points that fall within this tube contribute zero error to the objective function, and only points outside the tube (violations) are penalized, prioritizing a flat and robust regression function."
      },
      {
        "question": "What is the impact of the parameter gamma in the RBF kernel?",
        "answer": "Gamma determines the radius of influence of individual training points. A large gamma restricts influence to nearby points, leading to a complex, wiggly boundary that is prone to overfitting. A small gamma extends influence to distant points, creating a smoother boundary."
      }
    ],
    "id": "svm",
    "name": "Support Vector Machines (SVC & SVR)",
    "lectureNum": 92,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "mathematics-of-svm": {
    "summary": "Support Vector Machines (SVM) find an optimal decision boundary (hyperplane) that separates classes by maximizing the geometric margin, which is the physical distance between the closest training points of different classes. These critical data points, called support vectors, lie exactly on the margin hyperplanes where $y_i(\\mathbf{w}\\cdot\\mathbf{x}_i + b) = 1$ and uniquely determine the decision boundary. The optimization problem maximizes the total margin $d = \\frac{2}{\\|\\mathbf{w}\\|}$ by minimizing $\\frac{1}{2}\\|\\mathbf{w}\\|^2$ subject to classification constraints. For non-separable data, the soft margin formulation introduces slack variables $\\xi_i$ scaled by the regularization parameter $C$ to balance margin width against training errors.",
    "subtopics": [
      "Hyperplane Decision Boundary",
      "Functional and Geometric Margins",
      "Support Vector Constraints",
      "Hard Margin Optimization",
      "Soft Margin and Slack Variables",
      "Dual Formulation and Kernel Trick"
    ],
    "advantages": [
      "Guarantees a global optimum because the primal optimization is a convex quadratic programming problem with no local minima.",
      "Highly memory efficient and robust to outliers because the decision boundary depends exclusively on the support vectors rather than all data points.",
      "Enables non-linear classification by framing the optimization in a dual form that depends only on inner products, facilitating the kernel trick."
    ],
    "disadvantages": [
      "Highly sensitive to feature scales, making standard feature scaling mandatory to prevent features with larger ranges from dominating the distance metrics.",
      "Susceptible to overfitting or underfitting depending on the regularizer parameter $C$, requiring careful tuning via cross-validation.",
      "Performs poorly on non-linear datasets when restricted to a linear kernel, requiring manual kernel selection or complex feature engineering."
    ],
    "bestPractices": [
      "Always apply feature scaling, such as StandardScaler, before training the model to ensure all features contribute equally to the distance calculation.",
      "Tune the soft-margin regularization parameter $C$ using cross-validation to achieve the optimal bias-variance trade-off.",
      "Avoid using a hard margin ($C = \\infty$) on real-world datasets as noise and outliers can lead to optimization failure.",
      "Select non-linear kernels (e.g., RBF) or perform feature expansion if the data cannot be separated by a linear hyperplane."
    ],
    "code": "from sklearn.svm import SVC\nclf = SVC(kernel='linear', C=1.0)\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "Decision boundary: \\mathbf{w}^T \\mathbf{x} + b = 0",
      "Margin width: d = \\frac{2}{\\|\\mathbf{w}\\|}",
      "Support vector constraint: y_i(\\mathbf{w}^T \\mathbf{x}_i + b) = 1",
      "Primal soft-margin objective: \\min_{\\mathbf{w}, b, \\xi} \\frac{1}{2}\\|\\mathbf{w}\\|^2 + C \\sum_{i=1}^{n} \\xi_i \\quad \\text{s.t. } y_i(\\mathbf{w}^T \\mathbf{x}_i + b) \\ge 1 - \\xi_i, \\; \\xi_i \\ge 0",
      "Dual optimization objective: \\max_{\\alpha} \\sum_{i=1}^{n} \\alpha_i - \\frac{1}{2} \\sum_{i=1}^{n} \\sum_{j=1}^{n} \\alpha_i \\alpha_j y_i y_j (\\mathbf{x}_i \\cdot \\mathbf{x}_j) \\quad \\text{s.t. } \\sum_{i=1}^{n} \\alpha_i y_i = 0, \\; 0 \\le \\alpha_i \\le C"
    ],
    "recallQuestions": [
      {
        "question": "What is the difference between functional margin and geometric margin, and why is geometric margin preferred?",
        "answer": "The functional margin is scale-dependent (multiplying weights and bias by a constant scales the margin without changing the boundary). The geometric margin divides the functional margin by the norm of the weight vector ($||\\mathbf{w}||$) to compute the actual Euclidean distance, making it scale-invariant and suitable for optimization."
      },
      {
        "question": "What is the physical meaning of support vectors in SVM?",
        "answer": "Support vectors are the training examples that lie directly on the positive or negative margin hyperplanes ($y_i(\\mathbf{w} \\cdot \\mathbf{x}_i + b) = 1$). They are the only points that constrain and define the position and orientation of the decision boundary; all other data points can be removed without affecting the model."
      },
      {
        "question": "How does the regularization parameter $C$ affect the SVM decision boundary?",
        "answer": "$C$ controls the penalty for violating the margin. A large $C$ penalizes violations heavily, resulting in a narrow margin that fits the training data closely (high variance/low bias). A small $C$ allows more violations, leading to a wider margin that generalizes better (low variance/high bias)."
      },
      {
        "question": "Why is the dual formulation of SVM mathematically significant?",
        "answer": "The dual formulation expresses the optimization problem solely in terms of inner products between feature vectors ($\\mathbf{x}_i \\cdot \\mathbf{x}_j$). This allows the use of the kernel trick to implicitly compute decision boundaries in higher-dimensional spaces without explicitly mapping the input features, enabling non-linear classification."
      }
    ],
    "id": "mathematics-of-svm",
    "name": "Mathematics of SVM",
    "lectureNum": 93,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "knn-classifier": {
    "summary": "K-Nearest Neighbors (KNN) is a non-parametric, distance-based supervised learning algorithm used for classification and regression. As a lazy learner, it bypasses the traditional training phase by simply storing the training dataset and performing all distance computations and majority voting at prediction time. The algorithm's performance and decision boundaries are highly sensitive to the hyperparameter k, feature scaling, and the curse of dimensionality.",
    "subtopics": [
      "Lazy learning vs eager learning",
      "Euclidean distance and feature scaling",
      "Hyperparameter K and bias-variance tradeoff",
      "Selecting K via heuristic (sqrt(N)) vs cross-validation",
      "Majority voting and tie-breaking",
      "Prediction vs statistical inference"
    ],
    "advantages": [
      "Zero training time because the model simply stores the training instances without learning parameters or weights.",
      "Simple and intuitive to implement, requiring no prior assumptions about the underlying data distribution.",
      "Capable of naturally learning complex, non-linear decision boundaries directly from data."
    ],
    "disadvantages": [
      "High prediction latency (slow inference) and large memory footprint since the entire dataset must be stored and scanned for every query.",
      "Highly sensitive to noisy data, outliers, and feature scale differences.",
      "Struggles with high-dimensional spaces (curse of dimensionality) where distance metrics lose their discriminative power.",
      "Prone to majority-class voting bias on imbalanced datasets and is strictly for prediction, offering no statistical inference."
    ],
    "bestPractices": [
      "Always scale features using standardizers like StandardScaler before applying KNN to prevent larger-scale features from dominating the distance metric.",
      "Choose odd values of K (especially in binary settings) to prevent majority voting ties.",
      "Select the optimal K using cross-validation or use the heuristic rule of K = sqrt(N) adjusted to the nearest odd integer.",
      "Avoid deploying KNN on very large or high-dimensional datasets due to computation and memory limits."
    ],
    "code": "from sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\nknn_clf = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))\nknn_clf.fit(X_train, y_train)",
    "keyFormulas": [
      "d(p, q) = \\sqrt{\\sum_{i=1}^{n} (p_i - q_i)^2}",
      "\\hat{y} = \\underset{c \\in \\{0, 1\\}}{\\arg\\max} \\sum_{i=1}^{k} \\mathbb{1}(y_i = c)",
      "k \\approx \\sqrt{N}"
    ],
    "recallQuestions": [
      {
        "question": "Why is feature scaling considered mandatory before applying the K-Nearest Neighbors algorithm?",
        "answer": "KNN calculates distances (like Euclidean distance) between data points to find neighbors. If features are on different scales (e.g., Age 0–100 vs. CGPA 0–10), features with larger ranges will dominate the distance calculation, making the model insensitive to smaller-scale features."
      },
      {
        "question": "What are the effects of choosing an extremely small K (e.g., K=1) versus an extremely large K (e.g., K=N, where N is the number of samples)?",
        "answer": "A very small K (K=1) makes the model highly sensitive to noise and outliers, leading to high variance and overfitting (jagged decision boundary). A very large K (K=N) ignores local patterns and predicts the majority class of the entire dataset, leading to high bias and underfitting (smooth/simplistic boundary)."
      },
      {
        "question": "How do you handle a majority vote tie when selecting an even value of K in a binary classification setting?",
        "answer": "Ties can be prevented by choosing an odd value of K. If an even K is used and a tie occurs (e.g., 2 vs 2 for K=4), libraries like scikit-learn resolve it by assigning the query point to the class of the closest neighbor among the tied classes."
      },
      {
        "question": "Why is KNN described as a 'lazy learner' and what is the main drawback of this property during the inference phase?",
        "answer": "KNN is a lazy learner because it has no training phase and simply stores the training dataset in memory. The drawback is that inference is computationally slow and memory-intensive, as it must calculate the distance between the query point and every training sample at prediction time."
      },
      {
        "question": "Explain why KNN is suitable for prediction but not for statistical inference.",
        "answer": "KNN is a non-parametric model that makes predictions based on local neighbors without learning any global parameters (like coefficients or weights). Consequently, it does not explain the underlying relationships or causal impacts of individual features on the target variable."
      }
    ],
    "id": "knn-classifier",
    "name": "K-Nearest Neighbors (KNN)",
    "lectureNum": 91,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "kernel-trick-in-svm": {
    "summary": "The Kernel Trick allows Support Vector Machines (SVM) to find non-linear decision boundaries by implicitly projecting input data into a higher-dimensional space where it becomes linearly separable. Instead of computing coordinates in this higher space explicitly, it calculates pairwise similarities using kernel functions like RBF or Polynomial, saving significant computation. The boundary complexity and generalization are controlled by tuning the regularization parameter C and kernel parameters like gamma.",
    "subtopics": [
      "Implicit high-dimensional feature mapping",
      "Kernel functions (RBF, Polynomial, Sigmoid)",
      "RBF kernel width parameter (gamma)",
      "Support vectors and decision functions",
      "Grid search cross-validation for hyperparameter tuning"
    ],
    "advantages": [
      "Efficiently constructs complex, non-linear decision boundaries without explicitly computing high-dimensional coordinates.",
      "Can implicitly project data into infinite-dimensional spaces using the RBF kernel at the cost of a simple scalar similarity computation.",
      "Retains the global optimization and max-margin properties of SVMs, relying only on support vectors to define the boundary."
    ],
    "disadvantages": [
      "Highly sensitive to feature scaling, as unscaled features will dominate distance-based similarity calculations.",
      "Computational cost scales with the square of the sample size, making the kernel matrix memory-prohibitive for large datasets (100k+ samples).",
      "Risk of severe overfitting and high variance if the RBF kernel width parameter (gamma) is set too large."
    ],
    "bestPractices": [
      "Always apply feature scaling (e.g., StandardScaler) before training to ensure distance metrics are computed correctly.",
      "Use cross-validation (e.g., GridSearchCV) to jointly tune SVM regularization C and kernel-specific parameters like gamma.",
      "Use the RBF kernel as a robust default for non-linear problems, but revert to linear SVMs or SGD classifiers for very large datasets."
    ],
    "code": "from sklearn.svm import SVC\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.pipeline import make_pipeline\n\n# Scale features and train SVM with RBF kernel\nmodel = make_pipeline(StandardScaler(), SVC(kernel='rbf', C=1.0, gamma='scale'))\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)",
    "keyFormulas": [
      "K(x_i, x_j) = \\exp(-\\gamma \\|x_i - x_j\\|^2)",
      "K(x_i, x_j) = (x_i^T x_j + c)^d",
      "f(x) = \\text{sign}(\\sum_{i=1}^{n} \\alpha_i y_i K(x_i, x) + b)"
    ],
    "recallQuestions": [
      {
        "question": "What is the primary advantage of the Kernel Trick over explicit feature mapping?",
        "answer": "The Kernel Trick computes dot products (similarities) between points in a higher-dimensional space implicitly using a kernel function, avoiding the computationally expensive step of calculating and storing explicit high-dimensional coordinates."
      },
      {
        "question": "How does the gamma parameter control the bias-variance tradeoff in an RBF SVM?",
        "answer": "A large gamma makes the RBF kernel narrow, causing each support vector to have a highly localized influence, which leads to a complex boundary (high variance/overfitting). A small gamma makes the kernel wide, leading to a smoother boundary (high bias/underfitting)."
      },
      {
        "question": "Why is feature scaling essential before training a kernel SVM?",
        "answer": "Kernel SVMs rely on distance and dot product calculations to determine similarity. Without scaling, features with larger ranges will dominate the calculation, rendering the classifier biased towards those features."
      }
    ],
    "id": "kernel-trick-in-svm",
    "name": "Kernel Trick in SVM",
    "lectureNum": 95,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "mathematics-of-support-vector-machine": {
    "summary": "Support Vector Machine (SVM) finds the optimal decision boundary by maximizing the margin width between classes, which is geometrically defined as $2/\\|w\\|$. While Hard Margin SVM enforces strict separation for linearly separable data, Soft Margin SVM introduces slack variables ($\\xi_i$) to tolerate margin violations and errors on noisy or non-separable datasets. The optimization process minimizes a cost function combining margin error and classification (hinge) error, with hyperparameter $C$ regulating this tradeoff.",
    "subtopics": [
      "Decision boundary and separating hyperplanes ($w^T x + b = 0$)",
      "Margin maximization ($2/\\|w\\|$) and support vectors",
      "Hard Margin vs. Soft Margin SVM optimization",
      "Slack variables ($\\xi_i$) and margin violations",
      "Hinge loss and classification error",
      "Regularization parameter $C$ and the bias-variance tradeoff"
    ],
    "advantages": [
      "Maximizing the margin creates a safety zone that reduces overfitting and improves generalization to unseen data.",
      "Soft margin formulation handles noisy and non-linearly separable datasets effectively by penalizing violations via hinge loss.",
      "The mathematical framework allows the use of the kernel trick to classify complex, non-linear datasets by projecting them into higher-dimensional spaces."
    ],
    "disadvantages": [
      "Highly sensitive to feature scaling, meaning features with larger ranges will dominate the margin calculation if not standardized.",
      "Tuning the hyperparameter $C$ requires careful validation, as setting it too large reduces the margin safety zone and causes overfitting to noise and outliers."
    ],
    "bestPractices": [
      "Always standardize features using StandardScaler before training to ensure comparable scale across all dimensions.",
      "Sweep the regularization parameter $C$ using cross-validation to manage the bias-variance tradeoff.",
      "Do not apply L2 regularization to the bias term $b$ in the gradient descent updates to allow the decision boundary to shift freely."
    ],
    "code": "from sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\n\nclf = make_pipeline(StandardScaler(), SVC(kernel='linear', C=1.0))\nclf.fit(X_train, y_train)",
    "keyFormulas": [
      "w^T x + b = 0",
      "\\text{Margin} = \\frac{2}{\\|w\\|}",
      "\\operatorname{argmax}_{(w^*, b^*)} \\frac{2}{\\|w\\|} \\text{ s.t. } y_i(w^T x_i + b) \\ge 1",
      "\\operatorname{argmin}_{(w^*, b^*)} \\frac{\\|w\\|}{2} + C \\sum_{i=1}^n \\xi_i",
      "\\xi_i = 0 \\text{ for correctly classified points}",
      "\\max(0, 1 - y_i(w^T x_i + b))",
      "C \\propto \\frac{1}{\\lambda}"
    ],
    "recallQuestions": [
      {
        "question": "What is the geometric definition of the margin in SVM, and how does it relate to the weight vector w?",
        "answer": "The margin is the width of the safety zone between classes and is defined as $2/\\|w\\|$. Maximizing this margin is mathematically equivalent to minimizing the weight norm $\\|w\\|$ (or $\\|w\\|/2$)."
      },
      {
        "question": "What are slack variables ($\\xi_i$) and how are they used in Soft Margin SVM?",
        "answer": "Slack variables ($\\xi_i \\ge 0$) measure the distance by which a data point violates the margin or decision boundary. They are zero for correctly classified points outside the margin, and positive for points inside the margin or misclassified."
      },
      {
        "question": "How does the hyperparameter $C$ affect the decision boundary and the bias-variance tradeoff?",
        "answer": "The parameter $C$ controls the tradeoff between margin width and training error: a small $C$ focuses on a wider margin with more error tolerance (higher bias, lower variance), while a large $C$ strictly minimizes training misclassifications, leading to a narrower margin (lower bias, higher variance)."
      }
    ],
    "id": "mathematics-of-support-vector-machine",
    "name": "Mathematics of Support Vector Machine",
    "lectureNum": 94,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "svm-kernel-code": {
    "summary": "The SVM Kernel Trick implicitly projects non-linearly separable data into a higher-dimensional space where classes can be separated by a linear hyperplane. Instead of computing expensive coordinate transformations directly, it evaluates similarity between pairs of points using kernel functions like RBF or polynomial. The shape and complexity of the resulting decision boundary are controlled by hyperparameters C and gamma.",
    "subtopics": [
      "Kernel functions as similarity measures",
      "Radial Basis Function (RBF) and Polynomial kernels",
      "Non-linear decision boundaries using support vectors",
      "Hyperparameter tuning of C and gamma",
      "Feature scaling requirements for kernel SVMs"
    ],
    "advantages": [
      "Efficiently finds complex, non-linear decision boundaries without explicitly computing high-dimensional coordinates.",
      "Provides memory efficiency by depending only on the subset of data points that act as support vectors."
    ],
    "disadvantages": [
      "Highly sensitive to feature scaling, as differing feature ranges distort the distance calculations in the kernel.",
      "Prone to severe overfitting if hyperparameter C or gamma is set too high, leading to a highly complex and fragmented boundary."
    ],
    "bestPractices": [
      "Always apply feature scaling (e.g., StandardScaler) to input features before fitting a kernel SVM.",
      "Perform a joint grid search or randomized search over both C and gamma to find their optimal combination.",
      "Use the Radial Basis Function (RBF) kernel as the default starting choice for non-linear classification tasks."
    ],
    "code": "from sklearn.svm import SVC\nclf = SVC(kernel='rbf', C=1.0, gamma=0.5)\nclf.fit(X_train, y_train)\ny_pred = clf.predict(X_test)",
    "keyFormulas": [
      "K(x_i, x_j) = \\exp(-\\gamma ||x_i - x_j||^2)",
      "K(x_i, x_j) = (\\gamma x_i \\cdot x_j + r)^d",
      "f(x) = \\text{sign}(\\sum_{i \\in SV} \\alpha_i y_i K(x, x_i) + b)"
    ],
    "recallQuestions": [
      {
        "question": "What does the kernel trick mathematically avoid doing when finding non-linear decision boundaries?",
        "answer": "It avoids explicitly mapping data points to a higher-dimensional coordinate space and calculating their coordinates, instead directly computing their dot product using a similarity function."
      },
      {
        "question": "How do C and gamma interact to cause overfitting in an RBF kernel SVM?",
        "answer": "A large C makes the model penalize training errors heavily, forcing a tighter margin, while a large gamma limits a support vector's influence to a small local radius, causing the boundary to become highly wiggly and wrap around individual points."
      },
      {
        "question": "Why is StandardScaler standard practice before training an SVM?",
        "answer": "SVM kernels rely on Euclidean distance calculations between points. Without scaling, features with larger numerical ranges dominate the distance calculations, making the model insensitive to features on smaller scales."
      }
    ],
    "id": "svm-kernel-code",
    "name": "SVM Kernel Trick Code Example",
    "lectureNum": 96,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "decision-trees---hyperparameters": {
    "summary": "Decision trees recursively partition the feature space, but without constraints, they will grow until nodes are pure, leading to severe overfitting. To control this growth, pre-pruning hyperparameters like `max_depth`, `min_samples_split`, and `min_samples_leaf` stop the tree early based on depth or sample size constraints. Alternatively, cost complexity post-pruning uses `ccp_alpha` to prune weaker branches from a fully grown tree based on a complexity penalty.",
    "subtopics": [
      "Splitting criteria (Gini Impurity vs. Entropy)",
      "Pre-pruning (max_depth, min_samples_leaf, min_samples_split, max_leaf_nodes)",
      "Post-pruning (Cost Complexity Pruning with ccp_alpha)",
      "Continuous feature thresholds and split evaluation"
    ],
    "advantages": [
      "Prevents overfitting and reduces model variance by restricting maximum depth or minimum leaf sizes.",
      "Improves generalization on unseen test data by finding the optimal balance between bias and variance.",
      "Allows systematic branch trimming through cost complexity pruning (ccp_alpha) rather than manual parameter tuning.",
      "Maintains tree interpretability by limiting the model's physical size, making the decision path easier to visualize."
    ],
    "disadvantages": [
      "Scikit-learn's decision tree implementation does not support categorical columns natively, requiring explicit encoding (like one-hot or ordinal) prior to training.",
      "Setting pre-pruning constraints too strictly (e.g., low max_depth or high min_samples_leaf) can lead to underfitting by stopping splits too early.",
      "Over-pruning using a high ccp_alpha penalty can collapse the tree into a simple root node (stump), erasing valuable predictive splits.",
      "Highly sensitive to class imbalance, causing the tree splits to bias heavily toward the majority class unless corrected using class_weight='balanced'."
    ],
    "bestPractices": [
      "Use cross-validation or cost_complexity_pruning_path to tune hyperparameters instead of guessing.",
      "Manually encode categorical features (using one-hot or ordinal encoding) before training, since scikit-learn decision trees do not handle them natively.",
      "Prefer setting min_samples_leaf over min_samples_split to prevent the tree from isolating tiny, noisy samples.",
      "Set class_weight='balanced' to prevent the tree from biasing toward the majority class on imbalanced datasets.",
      "Plot the tree using plot_tree to debug and ensure the splits and thresholds make intuitive sense."
    ],
    "code": "import pandas as pd\nfrom sklearn.tree import DecisionTreeClassifier\n\n# Categorical columns must be encoded first (scikit-learn does not support them natively)\nX_encoded = pd.get_dummies(X)\n\nclf = DecisionTreeClassifier(\n    max_depth=3,\n    min_samples_leaf=5,\n    class_weight='balanced',\n    random_state=42\n)\nclf.fit(X_encoded, y)",
    "keyFormulas": [
      "Gini = 1 - \\sum_{i=1}^{C} p_i^2",
      "Entropy = -\\sum_{i=1}^{C} p_i \\log_2(p_i)",
      "Gain = Impurity_{parent} - \\sum_{j} \\frac{N_j}{N} \\cdot Impurity_{child_j}",
      "Cost = R(T) + \\alpha \\cdot |T|"
    ],
    "recallQuestions": [
      {
        "question": "What is the main difference between min_samples_split and min_samples_leaf?",
        "answer": "min_samples_split is the minimum number of samples required in a node to attempt a split, whereas min_samples_leaf is the minimum number of samples that must be present in a child leaf node after a split. min_samples_leaf is generally more effective at preventing overfitting on small, noisy leaf nodes."
      },
      {
        "question": "How does Cost Complexity Pruning (CCP) work using the parameter ccp_alpha?",
        "answer": "Cost Complexity Pruning penalizes tree size. The cost function is defined as Cost = R(T) + alpha * |T|, where R(T) is the tree's misclassification error and |T| is the number of leaf nodes. By tuning ccp_alpha, we control the penalty per leaf: as ccp_alpha increases, more weak branches are pruned."
      },
      {
        "question": "How does scikit-learn handle threshold selection for continuous features?",
        "answer": "Scikit-learn sorts the feature values and only evaluates splits at the midpoints between consecutive distinct values. It does not natively handle categorical variables, so they must be encoded (e.g., via one-hot or ordinal encoding) before fitting."
      }
    ],
    "id": "decision-trees---hyperparameters",
    "name": "Decision Trees - Hyperparameters",
    "lectureNum": 98,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "regression-trees": {
    "summary": "Regression Trees partition the feature space into rectangular regions through recursive binary splitting, predicting the mean target value of training samples within each leaf. The algorithm greedily selects feature splits and thresholds that minimize the weighted sum of squared errors (SSE) of the child nodes. Overfitting is controlled either by early stopping (pre-pruning) or cost-complexity pruning (post-pruning).",
    "subtopics": [
      "Recursive binary splitting",
      "Sum of Squared Errors (SSE) splitting criterion",
      "Leaf prediction using regional mean values",
      "Pre-pruning constraints (max_depth, min_samples_leaf)",
      "Cost-complexity post-pruning with ccp_alpha",
      "Feature importance calculation"
    ],
    "advantages": [
      "Models complex non-linear relationships and feature interactions without assuming a specific parametric shape",
      "Requires no feature scaling or monotonic transformation of features",
      "Provides high interpretability through simple, trace-based decision rules"
    ],
    "disadvantages": [
      "High variance and instability, where minor changes in training data can produce completely different tree structures",
      "Incapable of extrapolating predictions beyond the range of training target values",
      "Does not support categorical variables natively in scikit-learn, requiring prior encoding"
    ],
    "bestPractices": [
      "Use pre-pruning parameters like max_depth, min_samples_split, and min_samples_leaf to prevent the tree from memorizing noise",
      "Leverage cost_complexity_pruning_path to find the optimal ccp_alpha for post-pruning rather than manually guessing pre-pruning limits",
      "Use feature_importances_ to identify which variables contribute most to reducing node impurity across the tree"
    ],
    "code": "from sklearn.tree import DecisionTreeRegressor\n\n# Initialize and train the regressor with pre-pruning constraints\nreg = DecisionTreeRegressor(max_depth=3, min_samples_leaf=5, random_state=42)\nreg.fit(X_train, y_train)\n\n# Predict and check feature importances\npredictions = reg.predict(X_test)\nimportances = reg.feature_importances_",
    "keyFormulas": [
      "\\hat{y}_m = \\frac{1}{N_m} \\sum_{i \\in D_m} y_i",
      "Q_m = \\sum_{i \\in D_m} (y_i - \\hat{y}_m)^2",
      "Q_{\\text{split}} = \\frac{N_{\\text{left}}}{N_m} Q_{\\text{left}} + \\frac{N_{\\text{right}}}{N_m} Q_{\\text{right}}",
      "R_\\alpha(T) = R(T) + \\alpha \\cdot |T|"
    ],
    "recallQuestions": [
      {
        "question": "How is the prediction calculated for a sample that reaches a specific leaf node in a Regression Tree?",
        "answer": "The prediction is the constant mean value of the target variable ($y_i$) for all training samples that fall into the region defined by that leaf node."
      },
      {
        "question": "What is the splitting criterion used by Regression Trees to select the best feature and split threshold at each node?",
        "answer": "The algorithm minimizes the weighted Sum of Squared Errors (SSE) of the left and right child nodes: $Q_{\\text{split}} = \\frac{N_{\\text{left}}}{N_m} Q_{\\text{left}} + \\frac{N_{\\text{right}}}{N_m} Q_{\\text{right}}$."
      },
      {
        "question": "How do pre-pruning and post-pruning differ in controlling overfitting in Regression Trees?",
        "answer": "Pre-pruning stops the tree from growing early by applying thresholds to parameters like max_depth or min_samples_leaf. Post-pruning grows the tree fully and then removes branches that do not sufficiently reduce cost-complexity (defined by $R_\\alpha(T) = R(T) + \\alpha \\cdot |T|$)."
      },
      {
        "question": "Why can Regression Trees perform poorly on datasets with strong trends when predicting values outside the training range?",
        "answer": "Because Regression Trees predict constant values within each leaf region, they cannot extrapolate trends; any test sample with feature values beyond the training range will just receive the mean value of the closest training leaf."
      }
    ],
    "id": "regression-trees",
    "name": "Regression Trees",
    "lectureNum": 99,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "dtreeviz": {
    "summary": "dtreeviz is a specialized visualization library for decision trees, random forests, and gradient boosted models that replaces standard block diagrams with detailed, data-annotated representations. At split nodes, it displays features, thresholds, and stacked histograms of class distributions, while leaf nodes show sample sizes, majority classes, and purity or target value distributions. It also enables rendering decision boundaries in feature space, highlighting prediction paths for individual samples, and plotting univariate or 3D regression splits.",
    "subtopics": [
      "Tree plots with stacked histograms",
      "Decision boundaries and split lines",
      "Leaf node distribution analysis",
      "Prediction path highlighting",
      "Regression tree visualizations"
    ],
    "advantages": [
      "Provides detailed, stacked histograms or distributions at each node to inspect split quality and confidence.",
      "Clearly highlights prediction paths and leaf node sample distributions to explain individual model decisions.",
      "Enhances model interpretability and debugging by visually exposing overfitting (e.g., extremely small, pure leaf nodes)."
    ],
    "disadvantages": [
      "Requires installing the external Graphviz C library, which can fail with ExecutableNotFound if not configured in the system path.",
      "Visualizations become cluttered and unreadable for deep trees, requiring tree depth constraints or branch filtering.",
      "Requires passing explicit feature and class names to avoid type errors, especially when working with NumPy arrays or regression models."
    ],
    "bestPractices": [
      "Keep Decision Trees shallow (e.g., max_depth of 2 or 3) when generating visualizations for stakeholder presentations.",
      "Use show_node_labels=True to reference node numbers directly during troubleshooting.",
      "For script-based execution or headless servers, save output using viz.save('tree.svg') instead of calling show().",
      "Do not pass class_names to the visualization when modeling a regression task, as this triggers a TypeError."
    ],
    "code": "from sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier\nfrom dtreeviz.trees import dtreeviz\n\niris = load_iris()\nX, y = iris.data, iris.target\n\nclf = DecisionTreeClassifier(max_depth=2, random_state=42)\nclf.fit(X, y)\n\nviz = dtreeviz(\n    clf,\n    X,\n    y,\n    target_name=\"species\",\n    feature_names=iris.feature_names,\n    class_names=list(iris.target_names)\n)\nviz",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "How does the split node visualization in dtreeviz differ from scikit-learn's default plot_tree?",
        "answer": "Instead of a simple text block, dtreeviz displays a stacked histogram (for classification) or scatter plot (for regression) showing the distribution of samples flowing to the left and right children, alongside the split threshold."
      },
      {
        "question": "What system-level dependency is required by dtreeviz to generate its vector graphics, and how do you resolve its absence?",
        "answer": "dtreeviz requires the C library Graphviz. If an ExecutableNotFound error occurs, you must install Graphviz on your system (e.g., using brew install graphviz on macOS or apt install graphviz on Linux) and ensure it is in the system PATH."
      },
      {
        "question": "How does dtreeviz visualize target predictions for regression tasks at the leaf nodes?",
        "answer": "It plots the distribution of the target values for all samples landing in that leaf and highlights the mean prediction (y-bar)."
      }
    ],
    "id": "dtreeviz",
    "name": "dtreeviz Visualizations",
    "lectureNum": 100,
    "source": "AI-assisted · screenshots spot-checked"
  },
  "introduction-to-ensemble-learning": {
    "summary": "Ensemble learning combines several predictors so their different errors can average out. The three patterns are parallel bagging, sequential boosting, and a meta-model in stacking.",
    "subtopics": [
      "Diversity and error cancellation",
      "Bagging vs boosting vs stacking",
      "Classification voting and regression averaging"
    ],
    "advantages": [
      "Combines diverse models so independent errors can partially cancel.",
      "Can improve stability without changing the underlying base estimator."
    ],
    "disadvantages": [
      "More models mean more training and inference cost.",
      "If base models make correlated errors, the ensemble adds little."
    ],
    "bestPractices": [
      "Keep base models diverse, not just numerous.",
      "Evaluate the ensemble against a strong single-model baseline.",
      "Use cross-validation when predictions feed another model."
    ],
    "code": "",
    "keyFormulas": [
      "f_ensemble(x) = average(f_1(x), ..., f_T(x))"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Introduction to Ensemble Learning solve?",
        "answer": "Ensemble learning combines several predictors so their different errors can average out."
      },
      {
        "question": "What is the main idea to remember from Diversity and error cancellation?",
        "answer": "The three patterns are parallel bagging, sequential boosting, and a meta-model in stacking."
      },
      {
        "question": "What is the main pitfall when using Introduction to Ensemble Learning?",
        "answer": "More models mean more training and inference cost."
      }
    ],
    "id": "introduction-to-ensemble-learning",
    "name": "Introduction to Ensemble Learning",
    "lectureNum": 101,
    "source": "source-backed manual completion"
  },
  "voting-ensemble-intro": {
    "summary": "Voting is the simplest ensemble idea: ask several models for a prediction and combine their answers. For classification this can mean majority labels or averaged probabilities; for regression it means averaged values.",
    "subtopics": [
      "Hard voting",
      "Soft voting",
      "Averaging regression predictions"
    ],
    "advantages": [
      "Simple way to combine complementary classifiers or regressors.",
      "Soft voting can use useful confidence information instead of labels alone."
    ],
    "disadvantages": [
      "A weak or badly calibrated member can pull the ensemble down.",
      "Soft voting requires compatible probability outputs."
    ],
    "bestPractices": [
      "Scale or preprocess each member through its own pipeline.",
      "Use weights only after validating that a member consistently helps.",
      "Compare hard and soft voting with cross-validation."
    ],
    "code": "",
    "keyFormulas": [
      "ŷ_class = argmax_c Σ 1[ŷ_t = c]",
      "ŷ_reg = (1/T) Σ ŷ_t"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Voting Ensemble: Core Idea solve?",
        "answer": "Voting is the simplest ensemble idea: ask several models for a prediction and combine their answers."
      },
      {
        "question": "What is the main idea to remember from Hard voting?",
        "answer": "For classification this can mean majority labels or averaged probabilities; for regression it means averaged values."
      },
      {
        "question": "What is the main pitfall when using Voting Ensemble: Core Idea?",
        "answer": "A weak or badly calibrated member can pull the ensemble down."
      }
    ],
    "id": "voting-ensemble-intro",
    "name": "Voting Ensemble: Core Idea",
    "lectureNum": 102,
    "source": "source-backed manual completion"
  },
  "voting-ensemble": {
    "summary": "Voting combines different model families at prediction time. Hard voting uses the majority label, while soft voting averages class probabilities and can use model weights.",
    "subtopics": [
      "Hard voting",
      "Soft voting",
      "Weights and probability calibration"
    ],
    "advantages": [
      "Simple way to combine complementary classifiers or regressors.",
      "Soft voting can use useful confidence information instead of labels alone."
    ],
    "disadvantages": [
      "A weak or badly calibrated member can pull the ensemble down.",
      "Soft voting requires compatible probability outputs."
    ],
    "bestPractices": [
      "Scale or preprocess each member through its own pipeline.",
      "Use weights only after validating that a member consistently helps.",
      "Compare hard and soft voting with cross-validation."
    ],
    "code": "from sklearn.ensemble import VotingClassifier\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.tree import DecisionTreeClassifier\n\nmodel = VotingClassifier([('lr', LogisticRegression()), ('tree', DecisionTreeClassifier())], voting='soft')\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "ŷ = argmax_c Σ_t w_t P_t(y=c)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Voting Ensemble solve?",
        "answer": "Voting combines different model families at prediction time."
      },
      {
        "question": "What is the main idea to remember from Hard voting?",
        "answer": "Hard voting uses the majority label, while soft voting averages class probabilities and can use model weights."
      },
      {
        "question": "What is the main pitfall when using Voting Ensemble?",
        "answer": "A weak or badly calibrated member can pull the ensemble down."
      }
    ],
    "id": "voting-ensemble",
    "name": "Voting Ensemble",
    "lectureNum": 103,
    "source": "source-backed manual completion"
  },
  "voting-ensemble-regression": {
    "summary": "Voting regression averages predictions from several regressors. The ensemble is useful when the members make different errors but measure the same continuous target.",
    "subtopics": [
      "VotingRegressor",
      "Prediction averaging",
      "Heterogeneous regressors"
    ],
    "advantages": [
      "Simple way to combine complementary classifiers or regressors.",
      "Soft voting can use useful confidence information instead of labels alone."
    ],
    "disadvantages": [
      "A weak or badly calibrated member can pull the ensemble down.",
      "Soft voting requires compatible probability outputs."
    ],
    "bestPractices": [
      "Scale or preprocess each member through its own pipeline.",
      "Use weights only after validating that a member consistently helps.",
      "Compare hard and soft voting with cross-validation."
    ],
    "code": "from sklearn.ensemble import VotingRegressor\nfrom sklearn.linear_model import LinearRegression\nfrom sklearn.tree import DecisionTreeRegressor\n\nmodel = VotingRegressor([('lr', LinearRegression()), ('tree', DecisionTreeRegressor(random_state=42))])\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "ŷ = Σ_t w_t ŷ_t",
      "Σ_t w_t = 1"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Voting Ensemble for Regression solve?",
        "answer": "Voting regression averages predictions from several regressors."
      },
      {
        "question": "What is the main idea to remember from VotingRegressor?",
        "answer": "The ensemble is useful when the members make different errors but measure the same continuous target."
      },
      {
        "question": "What is the main pitfall when using Voting Ensemble for Regression?",
        "answer": "A weak or badly calibrated member can pull the ensemble down."
      }
    ],
    "id": "voting-ensemble-regression",
    "name": "Voting Ensemble for Regression",
    "lectureNum": 104,
    "source": "source-backed manual completion"
  },
  "bagging": {
    "summary": "Bagging trains the same kind of base model on different bootstrap samples and aggregates the predictions. Because the models train independently, it mainly reduces variance and parallelizes well.",
    "subtopics": [
      "Bootstrap sampling with replacement",
      "Parallel base estimators",
      "Aggregation and variance reduction"
    ],
    "advantages": [
      "Parallel training reduces variance and is easy to distribute.",
      "Out-of-bag samples can provide an internal validation estimate."
    ],
    "disadvantages": [
      "It can be memory- and CPU-heavy with many estimators.",
      "Averaging does not remove systematic bias from weak base learners."
    ],
    "bestPractices": [
      "Use bootstrap for bagging and no replacement for pasting.",
      "Set random_state while comparing configurations.",
      "Inspect OOB score only when bootstrap sampling is enabled."
    ],
    "code": "from sklearn.ensemble import BaggingClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\nmodel = BaggingClassifier(DecisionTreeClassifier(), n_estimators=100, bootstrap=True, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "D_t ~ bootstrap(D)",
      "ŷ = aggregate(ŷ_1, ..., ŷ_T)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Bagging solve?",
        "answer": "Bagging trains the same kind of base model on different bootstrap samples and aggregates the predictions."
      },
      {
        "question": "What is the main idea to remember from Bootstrap sampling with replacement?",
        "answer": "Because the models train independently, it mainly reduces variance and parallelizes well."
      },
      {
        "question": "What is the main pitfall when using Bagging?",
        "answer": "It can be memory- and CPU-heavy with many estimators."
      }
    ],
    "id": "bagging",
    "name": "Bagging",
    "lectureNum": 105,
    "source": "source-backed manual completion"
  },
  "bagging-ensemble": {
    "summary": "Bagging uses bootstrap samples, pasting uses samples without replacement, random subspaces sample features, and random patches sample both rows and features. These choices control where ensemble diversity comes from.",
    "subtopics": [
      "Bagging vs pasting",
      "Random subspaces",
      "Random patches",
      "Out-of-bag samples"
    ],
    "advantages": [
      "Parallel training reduces variance and is easy to distribute.",
      "Out-of-bag samples can provide an internal validation estimate."
    ],
    "disadvantages": [
      "It can be memory- and CPU-heavy with many estimators.",
      "Averaging does not remove systematic bias from weak base learners."
    ],
    "bestPractices": [
      "Use bootstrap for bagging and no replacement for pasting.",
      "Set random_state while comparing configurations.",
      "Inspect OOB score only when bootstrap sampling is enabled."
    ],
    "code": "from sklearn.ensemble import BaggingClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\nmodel = BaggingClassifier(DecisionTreeClassifier(), n_estimators=100, max_samples=.8, max_features=.8, random_state=42)",
    "keyFormulas": [
      "bagging: sample rows with replacement",
      "pasting: sample rows without replacement"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Bagging & Pasting solve?",
        "answer": "Bagging uses bootstrap samples, pasting uses samples without replacement, random subspaces sample features, and random patches sample both rows and features."
      },
      {
        "question": "What is the main idea to remember from Bagging vs pasting?",
        "answer": "These choices control where ensemble diversity comes from."
      },
      {
        "question": "What is the main pitfall when using Bagging & Pasting?",
        "answer": "It can be memory- and CPU-heavy with many estimators."
      }
    ],
    "id": "bagging-ensemble",
    "name": "Bagging & Pasting",
    "lectureNum": 106,
    "source": "source-backed manual completion"
  },
  "bagging-ensemble-regression": {
    "summary": "Bagging regression fits independent regressors on resampled training sets and averages their outputs. The averaging smooths unstable individual predictions without changing the target definition.",
    "subtopics": [
      "Bootstrap regressors",
      "Mean prediction aggregation",
      "Variance reduction"
    ],
    "advantages": [
      "Parallel training reduces variance and is easy to distribute.",
      "Out-of-bag samples can provide an internal validation estimate."
    ],
    "disadvantages": [
      "It can be memory- and CPU-heavy with many estimators.",
      "Averaging does not remove systematic bias from weak base learners."
    ],
    "bestPractices": [
      "Use bootstrap for bagging and no replacement for pasting.",
      "Set random_state while comparing configurations.",
      "Inspect OOB score only when bootstrap sampling is enabled."
    ],
    "code": "from sklearn.ensemble import BaggingRegressor\nfrom sklearn.tree import DecisionTreeRegressor\n\nmodel = BaggingRegressor(DecisionTreeRegressor(), n_estimators=100, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "ŷ = (1/T) Σ_t ŷ_t"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Bagging Ensemble for Regression solve?",
        "answer": "Bagging regression fits independent regressors on resampled training sets and averages their outputs."
      },
      {
        "question": "What is the main idea to remember from Bootstrap regressors?",
        "answer": "The averaging smooths unstable individual predictions without changing the target definition."
      },
      {
        "question": "What is the main pitfall when using Bagging Ensemble for Regression?",
        "answer": "It can be memory- and CPU-heavy with many estimators."
      }
    ],
    "id": "bagging-ensemble-regression",
    "name": "Bagging Ensemble for Regression",
    "lectureNum": 107,
    "source": "source-backed manual completion"
  },
  "random-forest": {
    "summary": "Random Forest is bagged decision trees with feature randomness at each split. Randomizing both rows and candidate features decorrelates trees, so averaging them lowers variance.",
    "subtopics": [
      "Tree bagging",
      "Feature subsampling",
      "OOB evaluation",
      "Feature importance"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\n\nmodel = RandomForestClassifier(n_estimators=200, max_features='sqrt', oob_score=True, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "m_try ≈ sqrt(d) for classification",
      "ŷ = majority_vote(ŷ_1, ..., ŷ_T)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Random Forest solve?",
        "answer": "Random Forest is bagged decision trees with feature randomness at each split."
      },
      {
        "question": "What is the main idea to remember from Tree bagging?",
        "answer": "Randomizing both rows and candidate features decorrelates trees, so averaging them lowers variance."
      },
      {
        "question": "What is the main pitfall when using Random Forest?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "random-forest",
    "name": "Random Forest",
    "lectureNum": 108,
    "source": "source-backed manual completion"
  },
  "how-random-forest-performs-so-well-bias-variance-trade-off-in-random-forest": {
    "summary": "Random Forest improves the bias-variance trade-off by averaging many decorrelated high-variance trees. More trees usually stabilize the estimate, while depth and leaf constraints control overfitting.",
    "subtopics": [
      "Variance reduction",
      "Tree correlation",
      "Number of trees vs depth"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "",
    "keyFormulas": [
      "Var(average) decreases as useful independent trees are added"
    ],
    "recallQuestions": [
      {
        "question": "What problem does How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest solve?",
        "answer": "Random Forest improves the bias-variance trade-off by averaging many decorrelated high-variance trees."
      },
      {
        "question": "What is the main idea to remember from Variance reduction?",
        "answer": "More trees usually stabilize the estimate, while depth and leaf constraints control overfitting."
      },
      {
        "question": "What is the main pitfall when using How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "how-random-forest-performs-so-well-bias-variance-trade-off-in-random-forest",
    "name": "How Random Forest Performs So Well? Bias Variance Trade-Off in Random Forest",
    "lectureNum": 109,
    "source": "source-backed manual completion"
  },
  "bagging-vs-random-forest": {
    "summary": "Both methods aggregate many trees, but plain bagging randomizes training rows while Random Forest also randomizes candidate features at each split. Feature randomness usually makes the trees less correlated.",
    "subtopics": [
      "Bagging trees",
      "Random feature selection",
      "Correlation and variance"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "",
    "keyFormulas": [
      "Random Forest = bagging + feature subsampling"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Bagging Vs Random Forest solve?",
        "answer": "Both methods aggregate many trees, but plain bagging randomizes training rows while Random Forest also randomizes candidate features at each split."
      },
      {
        "question": "What is the main idea to remember from Bagging trees?",
        "answer": "Feature randomness usually makes the trees less correlated."
      },
      {
        "question": "What is the main pitfall when using Bagging Vs Random Forest?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "bagging-vs-random-forest",
    "name": "Bagging Vs Random Forest",
    "lectureNum": 110,
    "source": "source-backed manual completion"
  },
  "random-forest-hyper-parameters": {
    "summary": "Random Forest hyperparameters control tree strength, diversity, and cost. n_estimators stabilizes the ensemble, max_features controls correlation, and depth or leaf limits control complexity.",
    "subtopics": [
      "n_estimators",
      "max_features",
      "max_depth and min_samples_leaf",
      "class_weight"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\n\nmodel = RandomForestClassifier(n_estimators=300, max_depth=None, min_samples_leaf=2, max_features='sqrt', random_state=42)",
    "keyFormulas": [
      "larger n_estimators → more stable estimates, higher cost"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Random Forest Hyper-parameters solve?",
        "answer": "Random Forest hyperparameters control tree strength, diversity, and cost."
      },
      {
        "question": "What is the main idea to remember from n_estimators?",
        "answer": "n_estimators stabilizes the ensemble, max_features controls correlation, and depth or leaf limits control complexity."
      },
      {
        "question": "What is the main pitfall when using Random Forest Hyper-parameters?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "random-forest-hyper-parameters",
    "name": "Random Forest Hyper-parameters",
    "lectureNum": 111,
    "source": "source-backed manual completion"
  },
  "hyperparameter-tuning-random-forest-using-gridsearchcv-and-randomizedsearchcv": {
    "summary": "GridSearchCV checks a fixed Cartesian grid, while RandomizedSearchCV samples a fixed number of configurations. Random search is usually a better first pass when many parameters have useful ranges.",
    "subtopics": [
      "Search space design",
      "GridSearchCV",
      "RandomizedSearchCV",
      "Cross-validation"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "from sklearn.model_selection import RandomizedSearchCV\nfrom sklearn.ensemble import RandomForestClassifier\n\nsearch = RandomizedSearchCV(RandomForestClassifier(random_state=42), {'n_estimators': [100, 200], 'max_depth': [None, 10, 20]}, n_iter=4, cv=5, random_state=42)\nsearch.fit(X_train, y_train)",
    "keyFormulas": [
      "best_params_ = argmax_{θ in search_space} CV_score(θ)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV solve?",
        "answer": "GridSearchCV checks a fixed Cartesian grid, while RandomizedSearchCV samples a fixed number of configurations."
      },
      {
        "question": "What is the main idea to remember from Search space design?",
        "answer": "Random search is usually a better first pass when many parameters have useful ranges."
      },
      {
        "question": "What is the main pitfall when using Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "hyperparameter-tuning-random-forest-using-gridsearchcv-and-randomizedsearchcv",
    "name": "Hyperparameter Tuning Random Forest using GridSearchCV and RandomizedSearchCV",
    "lectureNum": 112,
    "source": "source-backed manual completion"
  },
  "oob-score": {
    "summary": "An out-of-bag score evaluates each bootstrap-trained tree on the rows that tree did not see. It gives a convenient internal estimate when bootstrap sampling is enabled.",
    "subtopics": [
      "Bootstrap leftovers",
      "Internal validation",
      "oob_score=True"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "from sklearn.ensemble import RandomForestClassifier\n\nmodel = RandomForestClassifier(n_estimators=300, bootstrap=True, oob_score=True, random_state=42)\nmodel.fit(X_train, y_train)\nprint(model.oob_score_)",
    "keyFormulas": [
      "OOB prediction for i = aggregate trees where i was not sampled"
    ],
    "recallQuestions": [
      {
        "question": "What problem does OOB Score solve?",
        "answer": "An out-of-bag score evaluates each bootstrap-trained tree on the rows that tree did not see."
      },
      {
        "question": "What is the main idea to remember from Bootstrap leftovers?",
        "answer": "It gives a convenient internal estimate when bootstrap sampling is enabled."
      },
      {
        "question": "What is the main pitfall when using OOB Score?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "oob-score",
    "name": "OOB Score",
    "lectureNum": 113,
    "source": "source-backed manual completion"
  },
  "feature-importance-using-random-forest-and-decision-trees": {
    "summary": "Tree impurity importance sums the split improvements attributable to a feature across the fitted trees. It is useful for screening, but correlated features can divide credit and importance is not causality.",
    "subtopics": [
      "Impurity importance",
      "feature_importances_",
      "Correlated-feature caveat",
      "Permutation importance"
    ],
    "advantages": [
      "Usually strong on tabular data with little feature scaling.",
      "Feature subsampling decorrelates trees and reduces variance."
    ],
    "disadvantages": [
      "The forest is harder to interpret than one tree.",
      "Large forests use more memory and can hide data leakage or noisy features."
    ],
    "bestPractices": [
      "Tune n_estimators, max_features, max_depth, and min_samples_leaf together.",
      "Use OOB validation or cross-validation, not training accuracy.",
      "Treat impurity feature importance as a screening tool, not causal evidence."
    ],
    "code": "from sklearn.inspection import permutation_importance\n\nresult = permutation_importance(model, X_test, y_test, n_repeats=10, random_state=42)\nimportance = result.importances_mean",
    "keyFormulas": [
      "importance(feature) = sum of weighted split improvements"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Feature Importance using Random Forest and Decision Trees solve?",
        "answer": "Tree impurity importance sums the split improvements attributable to a feature across the fitted trees."
      },
      {
        "question": "What is the main idea to remember from Impurity importance?",
        "answer": "It is useful for screening, but correlated features can divide credit and importance is not causality."
      },
      {
        "question": "What is the main pitfall when using Feature Importance using Random Forest and Decision Trees?",
        "answer": "The forest is harder to interpret than one tree."
      }
    ],
    "id": "feature-importance-using-random-forest-and-decision-trees",
    "name": "Feature Importance using Random Forest and Decision Trees",
    "lectureNum": 114,
    "source": "source-backed manual completion"
  },
  "adaboost": {
    "summary": "AdaBoost trains weak learners sequentially and increases the influence of samples misclassified by the current ensemble. The final prediction is a weighted vote, with better learners receiving larger weights.",
    "subtopics": [
      "Decision stumps",
      "Sample-weight updates",
      "Learner weights",
      "Learning rate"
    ],
    "advantages": [
      "Turns shallow weak learners into a strong sequential classifier or regressor.",
      "Focuses later learners on examples the current ensemble gets wrong."
    ],
    "disadvantages": [
      "Noise and mislabeled examples can receive too much weight.",
      "Sequential fitting is less parallel than bagging."
    ],
    "bestPractices": [
      "Use shallow base learners and tune learning_rate with n_estimators.",
      "Monitor validation performance for overfitting.",
      "Investigate persistent high-weight samples for labeling or data-quality issues."
    ],
    "code": "from sklearn.ensemble import AdaBoostClassifier\nfrom sklearn.tree import DecisionTreeClassifier\n\nmodel = AdaBoostClassifier(DecisionTreeClassifier(max_depth=1), n_estimators=100, learning_rate=.5, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "α_t = learning_rate · log((1-error_t) / error_t)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does AdaBoost (Adaptive Boosting) solve?",
        "answer": "AdaBoost trains weak learners sequentially and increases the influence of samples misclassified by the current ensemble."
      },
      {
        "question": "What is the main idea to remember from Decision stumps?",
        "answer": "The final prediction is a weighted vote, with better learners receiving larger weights."
      },
      {
        "question": "What is the main pitfall when using AdaBoost (Adaptive Boosting)?",
        "answer": "Noise and mislabeled examples can receive too much weight."
      }
    ],
    "id": "adaboost",
    "name": "AdaBoost (Adaptive Boosting)",
    "lectureNum": 115,
    "source": "source-backed manual completion"
  },
  "adaboost---a-step-by-step-explanation": {
    "summary": "AdaBoost starts with equal sample weights, fits a weak learner, raises weights for mistakes, and repeats. The weighted vote lets later learners concentrate on hard examples.",
    "subtopics": [
      "Initial uniform weights",
      "Weighted error",
      "Hard-example emphasis",
      "Weighted voting"
    ],
    "advantages": [
      "Turns shallow weak learners into a strong sequential classifier or regressor.",
      "Focuses later learners on examples the current ensemble gets wrong."
    ],
    "disadvantages": [
      "Noise and mislabeled examples can receive too much weight.",
      "Sequential fitting is less parallel than bagging."
    ],
    "bestPractices": [
      "Use shallow base learners and tune learning_rate with n_estimators.",
      "Monitor validation performance for overfitting.",
      "Investigate persistent high-weight samples for labeling or data-quality issues."
    ],
    "code": "",
    "keyFormulas": [
      "w_i^(t+1) ∝ w_i^t · exp(α_t · 1[error_i])"
    ],
    "recallQuestions": [
      {
        "question": "What problem does AdaBoost - A Step by Step Explanation solve?",
        "answer": "AdaBoost starts with equal sample weights, fits a weak learner, raises weights for mistakes, and repeats."
      },
      {
        "question": "What is the main idea to remember from Initial uniform weights?",
        "answer": "The weighted vote lets later learners concentrate on hard examples."
      },
      {
        "question": "What is the main pitfall when using AdaBoost - A Step by Step Explanation?",
        "answer": "Noise and mislabeled examples can receive too much weight."
      }
    ],
    "id": "adaboost---a-step-by-step-explanation",
    "name": "AdaBoost - A Step by Step Explanation",
    "lectureNum": 116,
    "source": "source-backed manual completion"
  },
  "adaboost-algorithm": {
    "summary": "The AdaBoost algorithm alternates between fitting a weak learner and updating the training distribution. It works best when weak learners are slightly better than random and labels are reasonably clean.",
    "subtopics": [
      "Weak learner",
      "Weighted error",
      "Weight normalization",
      "Final weighted vote"
    ],
    "advantages": [
      "Turns shallow weak learners into a strong sequential classifier or regressor.",
      "Focuses later learners on examples the current ensemble gets wrong."
    ],
    "disadvantages": [
      "Noise and mislabeled examples can receive too much weight.",
      "Sequential fitting is less parallel than bagging."
    ],
    "bestPractices": [
      "Use shallow base learners and tune learning_rate with n_estimators.",
      "Monitor validation performance for overfitting.",
      "Investigate persistent high-weight samples for labeling or data-quality issues."
    ],
    "code": "",
    "keyFormulas": [
      "F(x) = sign(Σ_t α_t h_t(x))"
    ],
    "recallQuestions": [
      {
        "question": "What problem does AdaBoost Algorithm solve?",
        "answer": "The AdaBoost algorithm alternates between fitting a weak learner and updating the training distribution."
      },
      {
        "question": "What is the main idea to remember from Weak learner?",
        "answer": "It works best when weak learners are slightly better than random and labels are reasonably clean."
      },
      {
        "question": "What is the main pitfall when using AdaBoost Algorithm?",
        "answer": "Noise and mislabeled examples can receive too much weight."
      }
    ],
    "id": "adaboost-algorithm",
    "name": "AdaBoost Algorithm",
    "lectureNum": 117,
    "source": "source-backed manual completion"
  },
  "adaboost-hyperparameters": {
    "summary": "AdaBoost hyperparameters balance the number and strength of weak learners. More estimators with a smaller learning rate can improve generalization, but validation is needed because noisy points can dominate.",
    "subtopics": [
      "n_estimators",
      "learning_rate",
      "Base estimator depth",
      "Validation monitoring"
    ],
    "advantages": [
      "Turns shallow weak learners into a strong sequential classifier or regressor.",
      "Focuses later learners on examples the current ensemble gets wrong."
    ],
    "disadvantages": [
      "Noise and mislabeled examples can receive too much weight.",
      "Sequential fitting is less parallel than bagging."
    ],
    "bestPractices": [
      "Use shallow base learners and tune learning_rate with n_estimators.",
      "Monitor validation performance for overfitting.",
      "Investigate persistent high-weight samples for labeling or data-quality issues."
    ],
    "code": "from sklearn.ensemble import AdaBoostClassifier\n\nmodel = AdaBoostClassifier(n_estimators=200, learning_rate=.05, random_state=42)",
    "keyFormulas": [
      "smaller learning_rate usually needs more estimators"
    ],
    "recallQuestions": [
      {
        "question": "What problem does AdaBoost Hyperparameters solve?",
        "answer": "AdaBoost hyperparameters balance the number and strength of weak learners."
      },
      {
        "question": "What is the main idea to remember from n_estimators?",
        "answer": "More estimators with a smaller learning rate can improve generalization, but validation is needed because noisy points can dominate."
      },
      {
        "question": "What is the main pitfall when using AdaBoost Hyperparameters?",
        "answer": "Noise and mislabeled examples can receive too much weight."
      }
    ],
    "id": "adaboost-hyperparameters",
    "name": "AdaBoost Hyperparameters",
    "lectureNum": 118,
    "source": "source-backed manual completion"
  },
  "bagging-vs-boosting": {
    "summary": "Bagging trains independent models in parallel and mainly reduces variance. Boosting trains models sequentially to correct previous errors and mainly reduces bias, so it is more sensitive to noise and ordering.",
    "subtopics": [
      "Parallel vs sequential training",
      "Variance vs bias",
      "Bootstrap vs residual focus"
    ],
    "advantages": [
      "Can reduce bias by fitting new learners to the current residual signal.",
      "Learning-rate shrinkage gives a useful accuracy/complexity trade-off."
    ],
    "disadvantages": [
      "Sequential training is slower and sensitive to hyperparameters.",
      "Too many deep trees can overfit noisy residuals."
    ],
    "bestPractices": [
      "Tune learning_rate and n_estimators together.",
      "Keep individual trees shallow before increasing depth.",
      "Use a validation set and early stopping where supported."
    ],
    "code": "",
    "keyFormulas": [
      "bagging → variance reduction",
      "boosting → bias reduction"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Bagging Vs Boosting solve?",
        "answer": "Bagging trains independent models in parallel and mainly reduces variance."
      },
      {
        "question": "What is the main idea to remember from Parallel vs sequential training?",
        "answer": "Boosting trains models sequentially to correct previous errors and mainly reduces bias, so it is more sensitive to noise and ordering."
      },
      {
        "question": "What is the main pitfall when using Bagging Vs Boosting?",
        "answer": "Sequential training is slower and sensitive to hyperparameters."
      }
    ],
    "id": "bagging-vs-boosting",
    "name": "Bagging Vs Boosting",
    "lectureNum": 119,
    "source": "source-backed manual completion"
  },
  "gradient-boosting": {
    "summary": "Gradient Boosting adds shallow trees that approximate the negative gradient of the chosen loss. Each new tree corrects the current ensemble in small steps controlled by the learning rate.",
    "subtopics": [
      "Pseudo-residuals",
      "Loss minimization",
      "Shrinkage",
      "Tree depth"
    ],
    "advantages": [
      "Can reduce bias by fitting new learners to the current residual signal.",
      "Learning-rate shrinkage gives a useful accuracy/complexity trade-off."
    ],
    "disadvantages": [
      "Sequential training is slower and sensitive to hyperparameters.",
      "Too many deep trees can overfit noisy residuals."
    ],
    "bestPractices": [
      "Tune learning_rate and n_estimators together.",
      "Keep individual trees shallow before increasing depth.",
      "Use a validation set and early stopping where supported."
    ],
    "code": "from sklearn.ensemble import GradientBoostingClassifier\n\nmodel = GradientBoostingClassifier(n_estimators=200, learning_rate=.05, max_depth=2, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "F_t(x) = F_(t-1)(x) + η h_t(x)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Gradient Boosting (GBM) solve?",
        "answer": "Gradient Boosting adds shallow trees that approximate the negative gradient of the chosen loss."
      },
      {
        "question": "What is the main idea to remember from Pseudo-residuals?",
        "answer": "Each new tree corrects the current ensemble in small steps controlled by the learning rate."
      },
      {
        "question": "What is the main pitfall when using Gradient Boosting (GBM)?",
        "answer": "Sequential training is slower and sensitive to hyperparameters."
      }
    ],
    "id": "gradient-boosting",
    "name": "Gradient Boosting (GBM)",
    "lectureNum": 120,
    "source": "source-backed manual completion"
  },
  "gradient-boosting-regression-part-2": {
    "summary": "Gradient Boosting regression begins with a baseline prediction, fits trees to residuals, and adds their scaled outputs. The learning rate and tree count jointly control how finely the model corrects errors.",
    "subtopics": [
      "Initial mean prediction",
      "Residual fitting",
      "Learning rate",
      "Regression loss"
    ],
    "advantages": [
      "Can reduce bias by fitting new learners to the current residual signal.",
      "Learning-rate shrinkage gives a useful accuracy/complexity trade-off."
    ],
    "disadvantages": [
      "Sequential training is slower and sensitive to hyperparameters.",
      "Too many deep trees can overfit noisy residuals."
    ],
    "bestPractices": [
      "Tune learning_rate and n_estimators together.",
      "Keep individual trees shallow before increasing depth.",
      "Use a validation set and early stopping where supported."
    ],
    "code": "from sklearn.ensemble import GradientBoostingRegressor\n\nmodel = GradientBoostingRegressor(n_estimators=200, learning_rate=.05, max_depth=2, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "r_i = y_i - F_(t-1)(x_i)",
      "F_t(x) = F_(t-1)(x) + η h_t(x)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Gradient Boosting Regression Part 2 solve?",
        "answer": "Gradient Boosting regression begins with a baseline prediction, fits trees to residuals, and adds their scaled outputs."
      },
      {
        "question": "What is the main idea to remember from Initial mean prediction?",
        "answer": "The learning rate and tree count jointly control how finely the model corrects errors."
      },
      {
        "question": "What is the main pitfall when using Gradient Boosting Regression Part 2?",
        "answer": "Sequential training is slower and sensitive to hyperparameters."
      }
    ],
    "id": "gradient-boosting-regression-part-2",
    "name": "Gradient Boosting Regression Part 2",
    "lectureNum": 121,
    "source": "source-backed manual completion"
  },
  "gradient-boosting-for-classification": {
    "summary": "For classification, Gradient Boosting adds trees that improve the chosen classification loss rather than directly fitting class labels as independent models. Shallow trees and shrinkage help control overfitting.",
    "subtopics": [
      "Log-loss gradients",
      "Stage-wise trees",
      "Probability predictions",
      "Shrinkage"
    ],
    "advantages": [
      "Can reduce bias by fitting new learners to the current residual signal.",
      "Learning-rate shrinkage gives a useful accuracy/complexity trade-off."
    ],
    "disadvantages": [
      "Sequential training is slower and sensitive to hyperparameters.",
      "Too many deep trees can overfit noisy residuals."
    ],
    "bestPractices": [
      "Tune learning_rate and n_estimators together.",
      "Keep individual trees shallow before increasing depth.",
      "Use a validation set and early stopping where supported."
    ],
    "code": "from sklearn.ensemble import GradientBoostingClassifier\n\nmodel = GradientBoostingClassifier(n_estimators=150, learning_rate=.05, max_depth=2, random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "F_t(x) = F_(t-1)(x) + η h_t(x)",
      "p(y=1|x) = sigmoid(F(x))"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Gradient Boosting for Classification solve?",
        "answer": "For classification, Gradient Boosting adds trees that improve the chosen classification loss rather than directly fitting class labels as independent models."
      },
      {
        "question": "What is the main idea to remember from Log-loss gradients?",
        "answer": "Shallow trees and shrinkage help control overfitting."
      },
      {
        "question": "What is the main pitfall when using Gradient Boosting for Classification?",
        "answer": "Sequential training is slower and sensitive to hyperparameters."
      }
    ],
    "id": "gradient-boosting-for-classification",
    "name": "Gradient Boosting for Classification",
    "lectureNum": 122,
    "source": "source-backed manual completion"
  },
  "xgboost": {
    "summary": "XGBoost is a regularized, engineered gradient-boosting implementation for structured data. It adds trees sequentially while using gradient and curvature information, shrinkage, subsampling, and L1/L2 penalties.",
    "subtopics": [
      "Second-order boosting",
      "Leaf regularization",
      "Shrinkage and subsampling",
      "Sparsity-aware splits"
    ],
    "advantages": [
      "Combines sequential boosting with explicit regularization and efficient tree construction.",
      "Often performs strongly on structured tabular data."
    ],
    "disadvantages": [
      "Many interacting parameters make careless tuning easy to overfit.",
      "Training and explanations are more complex than a single tree."
    ],
    "bestPractices": [
      "Use XGBClassifier for classification and XGBRegressor for regression.",
      "Tune learning_rate with n_estimators and use validation-based early stopping.",
      "Keep preprocessing and evaluation splits leakage-free."
    ],
    "code": "from xgboost import XGBClassifier\n\nmodel = XGBClassifier(n_estimators=300, learning_rate=.05, max_depth=4, subsample=.8, colsample_bytree=.8, eval_metric='logloss', random_state=42)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "Obj_t ≈ Σ_i[g_i f_t(x_i) + 1/2 h_i f_t(x_i)^2] + Ω(f_t)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does XGBoost (Extreme Gradient Boosting) solve?",
        "answer": "XGBoost is a regularized, engineered gradient-boosting implementation for structured data."
      },
      {
        "question": "What is the main idea to remember from Second-order boosting?",
        "answer": "It adds trees sequentially while using gradient and curvature information, shrinkage, subsampling, and L1/L2 penalties."
      },
      {
        "question": "What is the main pitfall when using XGBoost (Extreme Gradient Boosting)?",
        "answer": "Many interacting parameters make careless tuning easy to overfit."
      }
    ],
    "id": "xgboost",
    "name": "XGBoost (Extreme Gradient Boosting)",
    "lectureNum": 123,
    "source": "source-backed manual completion"
  },
  "xgboost-for-classification": {
    "summary": "XGBoost classification builds a sequence of trees that improves a classification loss and outputs class probabilities or labels. Regularization and early stopping are important because a powerful booster can fit noise quickly.",
    "subtopics": [
      "XGBClassifier",
      "Log-loss and probabilities",
      "Regularization",
      "Early stopping"
    ],
    "advantages": [
      "Combines sequential boosting with explicit regularization and efficient tree construction.",
      "Often performs strongly on structured tabular data."
    ],
    "disadvantages": [
      "Many interacting parameters make careless tuning easy to overfit.",
      "Training and explanations are more complex than a single tree."
    ],
    "bestPractices": [
      "Use XGBClassifier for classification and XGBRegressor for regression.",
      "Tune learning_rate with n_estimators and use validation-based early stopping.",
      "Keep preprocessing and evaluation splits leakage-free."
    ],
    "code": "from xgboost import XGBClassifier\n\nmodel = XGBClassifier(n_estimators=500, learning_rate=.05, max_depth=4, eval_metric='logloss', random_state=42)\nmodel.fit(X_train, y_train, eval_set=[(X_valid, y_valid)], verbose=False)",
    "keyFormulas": [
      "p(y=1|x) = sigmoid(Σ_t η f_t(x))"
    ],
    "recallQuestions": [
      {
        "question": "What problem does XGBoost For Classification solve?",
        "answer": "XGBoost classification builds a sequence of trees that improves a classification loss and outputs class probabilities or labels."
      },
      {
        "question": "What is the main idea to remember from XGBClassifier?",
        "answer": "Regularization and early stopping are important because a powerful booster can fit noise quickly."
      },
      {
        "question": "What is the main pitfall when using XGBoost For Classification?",
        "answer": "Many interacting parameters make careless tuning easy to overfit."
      }
    ],
    "id": "xgboost-for-classification",
    "name": "XGBoost For Classification",
    "lectureNum": 125,
    "source": "source-backed manual completion"
  },
  "the-maths-behind-xgboost": {
    "summary": "XGBoost uses a second-order Taylor approximation of the objective to choose leaf weights and split gains. Gradients describe the direction of error and Hessians describe local curvature, while regularization penalizes complex trees.",
    "subtopics": [
      "Gradients and Hessians",
      "Similarity score",
      "Optimal leaf weight",
      "Split gain"
    ],
    "advantages": [
      "Combines sequential boosting with explicit regularization and efficient tree construction.",
      "Often performs strongly on structured tabular data."
    ],
    "disadvantages": [
      "Many interacting parameters make careless tuning easy to overfit.",
      "Training and explanations are more complex than a single tree."
    ],
    "bestPractices": [
      "Use XGBClassifier for classification and XGBRegressor for regression.",
      "Tune learning_rate with n_estimators and use validation-based early stopping.",
      "Keep preprocessing and evaluation splits leakage-free."
    ],
    "code": "",
    "keyFormulas": [
      "w* = -Σg / (Σh + λ)",
      "Gain = 1/2[(Σg_L)^2/(Σh_L+λ) + (Σg_R)^2/(Σh_R+λ) - (Σg_P)^2/(Σh_P+λ)] - γ"
    ],
    "recallQuestions": [
      {
        "question": "What problem does The Maths Behind XGBoost solve?",
        "answer": "XGBoost uses a second-order Taylor approximation of the objective to choose leaf weights and split gains."
      },
      {
        "question": "What is the main idea to remember from Gradients and Hessians?",
        "answer": "Gradients describe the direction of error and Hessians describe local curvature, while regularization penalizes complex trees."
      },
      {
        "question": "What is the main pitfall when using The Maths Behind XGBoost?",
        "answer": "Many interacting parameters make careless tuning easy to overfit."
      }
    ],
    "id": "the-maths-behind-xgboost",
    "name": "The Maths Behind XGBoost",
    "lectureNum": 126,
    "source": "source-backed manual completion"
  },
  "stacking": {
    "summary": "Stacking trains several base models and feeds their out-of-fold predictions to a final meta-model. The meta-model learns which base prediction is useful instead of assigning fixed voting weights.",
    "subtopics": [
      "Heterogeneous base models",
      "Out-of-fold predictions",
      "Meta-model",
      "Leakage prevention"
    ],
    "advantages": [
      "Learns how to weight different model families instead of using a fixed average.",
      "Can exploit complementary errors across heterogeneous estimators."
    ],
    "disadvantages": [
      "The meta-model can overfit if it sees in-sample base predictions.",
      "Training and debugging are more involved than voting."
    ],
    "bestPractices": [
      "Use out-of-fold predictions for the meta-model.",
      "Keep a final untouched test set.",
      "Start with a simple meta-model such as logistic or linear regression."
    ],
    "code": "from sklearn.ensemble import StackingClassifier\nfrom sklearn.linear_model import LogisticRegression\n\nmodel = StackingClassifier(estimators=[('lr', LogisticRegression()), ('tree', DecisionTreeClassifier())], final_estimator=LogisticRegression(), cv=5)\nmodel.fit(X_train, y_train)",
    "keyFormulas": [
      "meta_input_i = [f_1(x_i), ..., f_T(x_i)]"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Stacking & Blending solve?",
        "answer": "Stacking trains several base models and feeds their out-of-fold predictions to a final meta-model."
      },
      {
        "question": "What is the main idea to remember from Heterogeneous base models?",
        "answer": "The meta-model learns which base prediction is useful instead of assigning fixed voting weights."
      },
      {
        "question": "What is the main pitfall when using Stacking & Blending?",
        "answer": "The meta-model can overfit if it sees in-sample base predictions."
      }
    ],
    "id": "stacking",
    "name": "Stacking & Blending",
    "lectureNum": 127,
    "source": "source-backed manual completion"
  },
  "kmeans": {
    "summary": "K-Means alternates between assigning each point to its nearest centroid and recomputing each centroid as the cluster mean. It minimizes within-cluster squared distance for a chosen k.",
    "subtopics": [
      "Centroid assignment",
      "Centroid update",
      "Elbow method",
      "Silhouette score"
    ],
    "advantages": [
      "Fast and easy to explain for compact, roughly spherical clusters.",
      "Produces useful centroids for segmentation and summarization."
    ],
    "disadvantages": [
      "Requires k in advance and is sensitive to scale and initialization.",
      "Poor fit for elongated clusters, varying density, or strong outliers."
    ],
    "bestPractices": [
      "Scale numeric features before distance-based clustering.",
      "Try several k values with inertia and silhouette score.",
      "Use multiple initializations and inspect the clusters, not just one score."
    ],
    "code": "from sklearn.cluster import KMeans\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nmodel = make_pipeline(StandardScaler(), KMeans(n_clusters=3, n_init='auto', random_state=42))\nlabels = model.fit_predict(X)",
    "keyFormulas": [
      "J = Σ_i ||x_i - μ_(c_i)||²"
    ],
    "recallQuestions": [
      {
        "question": "What problem does K-Means Clustering solve?",
        "answer": "K-Means alternates between assigning each point to its nearest centroid and recomputing each centroid as the cluster mean."
      },
      {
        "question": "What is the main idea to remember from Centroid assignment?",
        "answer": "It minimizes within-cluster squared distance for a chosen k."
      },
      {
        "question": "What is the main pitfall when using K-Means Clustering?",
        "answer": "Requires k in advance and is sensitive to scale and initialization."
      }
    ],
    "id": "kmeans",
    "name": "K-Means Clustering",
    "lectureNum": 128,
    "source": "source-backed manual completion"
  },
  "k-means-clustering-algorithm-in-python": {
    "summary": "A practical K-Means workflow scales features, tries plausible cluster counts, and checks whether the resulting groups are useful. The algorithm itself does not know the business meaning of a cluster.",
    "subtopics": [
      "Scaling",
      "Choosing k",
      "fit_predict",
      "Cluster inspection"
    ],
    "advantages": [
      "Fast and easy to explain for compact, roughly spherical clusters.",
      "Produces useful centroids for segmentation and summarization."
    ],
    "disadvantages": [
      "Requires k in advance and is sensitive to scale and initialization.",
      "Poor fit for elongated clusters, varying density, or strong outliers."
    ],
    "bestPractices": [
      "Scale numeric features before distance-based clustering.",
      "Try several k values with inertia and silhouette score.",
      "Use multiple initializations and inspect the clusters, not just one score."
    ],
    "code": "from sklearn.cluster import KMeans\nfrom sklearn.preprocessing import StandardScaler\n\nX_scaled = StandardScaler().fit_transform(X)\nmodel = KMeans(n_clusters=3, n_init='auto', random_state=42)\nlabels = model.fit_predict(X_scaled)",
    "keyFormulas": [
      "inertia(k) = Σ_i ||x_i - μ_(c_i)||²"
    ],
    "recallQuestions": [
      {
        "question": "What problem does K-Means Clustering Algorithm in Python solve?",
        "answer": "A practical K-Means workflow scales features, tries plausible cluster counts, and checks whether the resulting groups are useful."
      },
      {
        "question": "What is the main idea to remember from Scaling?",
        "answer": "The algorithm itself does not know the business meaning of a cluster."
      },
      {
        "question": "What is the main pitfall when using K-Means Clustering Algorithm in Python?",
        "answer": "Requires k in advance and is sensitive to scale and initialization."
      }
    ],
    "id": "k-means-clustering-algorithm-in-python",
    "name": "K-Means Clustering Algorithm in Python",
    "lectureNum": 129,
    "source": "source-backed manual completion"
  },
  "k-means-clustering-algorithm-from-scratch-in-python": {
    "summary": "A from-scratch K-Means implementation makes the loop explicit: initialize centroids, assign labels, recompute means, and stop when assignments or centroids stop changing. It is useful for understanding, not for production performance.",
    "subtopics": [
      "Random centroid initialization",
      "Nearest-centroid assignment",
      "Mean update",
      "Convergence"
    ],
    "advantages": [
      "Fast and easy to explain for compact, roughly spherical clusters.",
      "Produces useful centroids for segmentation and summarization."
    ],
    "disadvantages": [
      "Requires k in advance and is sensitive to scale and initialization.",
      "Poor fit for elongated clusters, varying density, or strong outliers."
    ],
    "bestPractices": [
      "Scale numeric features before distance-based clustering.",
      "Try several k values with inertia and silhouette score.",
      "Use multiple initializations and inspect the clusters, not just one score."
    ],
    "code": "import numpy as np\n\ndef kmeans(X, k, steps=100):\n    centers = X[np.random.choice(len(X), k, replace=False)]\n    for _ in range(steps):\n        labels = np.argmin(((X[:, None] - centers) ** 2).sum(axis=2), axis=1)\n        new_centers = np.array([X[labels == j].mean(axis=0) for j in range(k)])\n        if np.allclose(centers, new_centers): break\n        centers = new_centers\n    return labels, centers",
    "keyFormulas": [
      "μ_j = mean({x_i : c_i = j})"
    ],
    "recallQuestions": [
      {
        "question": "What problem does K-Means Clustering Algorithm From Scratch In Python solve?",
        "answer": "A from-scratch K-Means implementation makes the loop explicit: initialize centroids, assign labels, recompute means, and stop when assignments or centroids stop changing."
      },
      {
        "question": "What is the main idea to remember from Random centroid initialization?",
        "answer": "It is useful for understanding, not for production performance."
      },
      {
        "question": "What is the main pitfall when using K-Means Clustering Algorithm From Scratch In Python?",
        "answer": "Requires k in advance and is sensitive to scale and initialization."
      }
    ],
    "id": "k-means-clustering-algorithm-from-scratch-in-python",
    "name": "K-Means Clustering Algorithm From Scratch In Python",
    "lectureNum": 130,
    "source": "source-backed manual completion"
  },
  "agglomerative-hierarchical-clustering": {
    "summary": "Agglomerative clustering starts with one cluster per point and repeatedly merges the closest pair according to a linkage rule. The merge tree is a dendrogram that can be cut at a chosen distance or number of clusters.",
    "subtopics": [
      "Bottom-up merging",
      "Linkage choices",
      "Dendrogram",
      "Distance threshold"
    ],
    "advantages": [
      "Builds a hierarchy that can be inspected at several cluster counts.",
      "Does not require choosing k before constructing the dendrogram."
    ],
    "disadvantages": [
      "The pairwise distance structure can be expensive for large datasets.",
      "Results depend strongly on linkage and distance choices."
    ],
    "bestPractices": [
      "Scale features and choose linkage to match the distance meaning.",
      "Use the dendrogram to select a cut, then validate the resulting clusters.",
      "Avoid reading hierarchy as proof of a real-world relationship."
    ],
    "code": "from sklearn.cluster import AgglomerativeClustering\nfrom sklearn.preprocessing import StandardScaler\n\nX_scaled = StandardScaler().fit_transform(X)\nlabels = AgglomerativeClustering(n_clusters=3, linkage='ward').fit_predict(X_scaled)",
    "keyFormulas": [
      "distance(A,B) depends on linkage: single, complete, average, or Ward"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Agglomerative Hierarchical Clustering solve?",
        "answer": "Agglomerative clustering starts with one cluster per point and repeatedly merges the closest pair according to a linkage rule."
      },
      {
        "question": "What is the main idea to remember from Bottom-up merging?",
        "answer": "The merge tree is a dendrogram that can be cut at a chosen distance or number of clusters."
      },
      {
        "question": "What is the main pitfall when using Agglomerative Hierarchical Clustering?",
        "answer": "The pairwise distance structure can be expensive for large datasets."
      }
    ],
    "id": "agglomerative-hierarchical-clustering",
    "name": "Agglomerative Hierarchical Clustering",
    "lectureNum": 131,
    "source": "source-backed manual completion"
  },
  "dbscan": {
    "summary": "DBSCAN grows clusters from dense neighborhoods defined by eps and min_samples. It identifies core, border, and noise points, so it can find irregular shapes without choosing the number of clusters first.",
    "subtopics": [
      "eps neighborhood",
      "min_samples",
      "Core and border points",
      "Noise label -1"
    ],
    "advantages": [
      "Finds arbitrary-shaped dense clusters and labels isolated points as noise.",
      "Discovers the number of clusters without specifying k."
    ],
    "disadvantages": [
      "A single eps can struggle when cluster densities differ.",
      "Distance quality degrades in high dimensions and parameter choice matters."
    ],
    "bestPractices": [
      "Scale features before choosing eps.",
      "Use a k-distance plot to choose a starting eps.",
      "Treat label -1 as noise and check whether it represents errors or meaningful rare cases."
    ],
    "code": "from sklearn.cluster import DBSCAN\nfrom sklearn.pipeline import make_pipeline\nfrom sklearn.preprocessing import StandardScaler\n\nmodel = make_pipeline(StandardScaler(), DBSCAN(eps=.5, min_samples=5))\nlabels = model.fit_predict(X)",
    "keyFormulas": [
      "core(p) iff |N_eps(p)| >= min_samples"
    ],
    "recallQuestions": [
      {
        "question": "What problem does DBSCAN Clustering solve?",
        "answer": "DBSCAN grows clusters from dense neighborhoods defined by eps and min_samples."
      },
      {
        "question": "What is the main idea to remember from eps neighborhood?",
        "answer": "It identifies core, border, and noise points, so it can find irregular shapes without choosing the number of clusters first."
      },
      {
        "question": "What is the main pitfall when using DBSCAN Clustering?",
        "answer": "A single eps can struggle when cluster densities differ."
      }
    ],
    "id": "dbscan",
    "name": "DBSCAN Clustering",
    "lectureNum": 132,
    "source": "source-backed manual completion"
  },
  "optuna": {
    "summary": "Optuna performs sequential hyperparameter optimization: each trial proposes values, evaluates an objective, and updates the search strategy. Its pruning feature can stop trials that are already unlikely to win.",
    "subtopics": [
      "Objective function",
      "TPE/Bayesian search",
      "Trial suggestions",
      "Pruning"
    ],
    "advantages": [
      "Uses previous trials to spend search budget in promising regions.",
      "Supports pruning of unpromising trials and flexible search spaces."
    ],
    "disadvantages": [
      "The result is only as trustworthy as the validation objective.",
      "Searches can overfit a reused validation set and remain compute-heavy."
    ],
    "bestPractices": [
      "Keep a final untouched test set.",
      "Make the objective deterministic where possible and persist the study.",
      "Use pruning only when intermediate metrics are meaningful."
    ],
    "code": "import optuna\nfrom sklearn.ensemble import RandomForestClassifier\n\ndef objective(trial):\n    model = RandomForestClassifier(n_estimators=trial.suggest_int('n_estimators', 100, 400), max_depth=trial.suggest_int('max_depth', 3, 20), random_state=42)\n    return cross_val_score(model, X_train, y_train, cv=5, scoring='accuracy').mean()\n\nstudy = optuna.create_study(direction='maximize')\nstudy.optimize(objective, n_trials=30)",
    "keyFormulas": [
      "θ_next = argmax_θ acquisition(θ | previous trials)"
    ],
    "recallQuestions": [
      {
        "question": "What problem does Bayesian Optimization (Optuna) solve?",
        "answer": "Optuna performs sequential hyperparameter optimization: each trial proposes values, evaluates an objective, and updates the search strategy."
      },
      {
        "question": "What is the main idea to remember from Objective function?",
        "answer": "Its pruning feature can stop trials that are already unlikely to win."
      },
      {
        "question": "What is the main pitfall when using Bayesian Optimization (Optuna)?",
        "answer": "The result is only as trustworthy as the validation objective."
      }
    ],
    "id": "optuna",
    "name": "Bayesian Optimization (Optuna)",
    "lectureNum": 134,
    "source": "source-backed manual completion"
  },
  "what-is-machine-learning": {
    "summary": "Machine learning learns a useful relationship from labeled examples and applies it to new, unseen cases. The core idea is to derive a function from training data that generalizes beyond the training set, guided by a feedback signal. Practical success depends on carefully defining the input, output, and evaluation strategy before choosing an algorithm.",
    "subtopics": [
      "Patterns and predictions",
      "Training examples",
      "Generalization",
      "Feedback signal",
      "Evaluation set"
    ],
    "advantages": [
      "Enables predictions on new data without explicit programming",
      "Can capture complex patterns from large datasets",
      "Supports repeatable predictions once a useful relationship has been learned"
    ],
    "disadvantages": [
      "Requires sufficient, representative training data",
      "Risk of overfitting if generalization is not properly managed",
      "Introductory examples may not reflect production constraints"
    ],
    "bestPractices": [
      "State the input, output, and feedback signal before choosing an algorithm",
      "Keep a separate evaluation set to test generalization",
      "Explain each assumption and validate on real data",
      "When resampling, only modify the training partition to avoid data leakage"
    ],
    "code": "from sklearn.svm import SVC\nmodel = SVC()\nmodel.fit(X_train, y_train)\npredictions = model.predict(X_test)",
    "keyFormulas": [
      "y = f_θ(x)"
    ],
    "recallQuestions": [
      {
        "question": "What is the goal of machine learning?",
        "answer": "To learn a useful relationship from examples and apply it to new cases."
      },
      {
        "question": "What should you define before choosing an algorithm?",
        "answer": "State the input, output, and feedback signal."
      },
      {
        "question": "Why is it important to keep a separate evaluation set?",
        "answer": "To test generalization to new data and avoid overfitting."
      }
    ],
    "id": "what-is-machine-learning",
    "name": "What is Machine Learning?",
    "lectureNum": 1,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "ai-vs-ml-vs-dl-for-beginners-in-hindi": {
    "summary": "This lecture introduces the conceptual hierarchy of Artificial Intelligence (AI), Machine Learning (ML), and Deep Learning (DL). AI is the broad field aiming to create intelligent machines. ML is a subset that learns patterns from data without explicit programming, while DL, a further subset, uses multi-layered neural networks to automatically learn features from raw data, often requiring large amounts of data. The lecture traces the evolution from expert systems to ML and DL, highlighting why DL is needed when feature engineering is difficult and how it excels in tasks like image and voice recognition. It also emphasizes that ML is preferred in many industry settings, especially when data is limited, while DL shines with abundant data, though it is not always the best choice.",
    "subtopics": [
      "AI as the broad field of intelligence",
      "ML as learning patterns from data",
      "DL as a subset using neural networks",
      "Expert systems as early AI, limitations with complex problems",
      "Feature engineering vs. automatic feature extraction"
    ],
    "advantages": [
      "ML avoids explicit programming and automatically derives rules from data",
      "DL automatically learns features, eliminating manual feature engineering",
      "DL improves performance with more data, learning hidden patterns",
      "ML is effective even with smaller datasets commonly found in industry"
    ],
    "disadvantages": [
      "Expert systems fail for complex, dynamic problems like image recognition",
      "ML requires manually crafted features, which is difficult when features are unknown",
      "DL requires very large amounts of data and computational power, not always available",
      "ML performance plateaus with more data, while DL continues improving but only with extensive data"
    ],
    "bestPractices": [
      "Choose ML when you have limited data or can engineer meaningful features",
      "Choose DL for tasks like image/voice recognition where features are hard to define",
      "Have sufficient data before applying DL; performance improves with data volume",
      "Consider deployment challenges; not all problems need DL even if it is popular"
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "Why did expert systems fail for tasks like image and voice recognition?",
        "answer": "Because those tasks involve complex, variable patterns that cannot be captured by a set of fixed rules or logical deductions."
      },
      {
        "question": "What is the key difference in how ML and DL handle features?",
        "answer": "In ML, features must be manually defined by the user, while in DL, the algorithm automatically learns features from raw data."
      },
      {
        "question": "When is it better to choose machine learning over deep learning according to the lecture?",
        "answer": "When you do not have a lot of data, as in many banking and insurance industries, ML is often more practical."
      },
      {
        "question": "What does the lecture say about how DL model performance scales with data?",
        "answer": "DL performance keeps improving as you provide more data, whereas ML performance tends to plateau after enough data."
      }
    ],
    "id": "ai-vs-ml-vs-dl-for-beginners-in-hindi",
    "name": "AI Vs ML Vs DL for Beginners in Hindi",
    "lectureNum": 2,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "types-of-machine-learning-for-beginners": {
    "summary": "This lecture categorizes machine learning by the amount of supervision needed: supervised learning (with labeled outputs, split into regression for numerical targets and classification for categorical targets), unsupervised learning (finding structure in unlabeled data via clustering, dimensionality reduction, anomaly detection, and association rules), semi-supervised learning (using a few labeled examples to label many unlabeled ones), and reinforcement learning (learning from rewards and punishments in an environment). The key takeaway is to assess the data and feedback signal before choosing an algorithm.",
    "subtopics": [
      "Supervised learning: regression vs. classification",
      "Unsupervised learning: clustering, dimensionality reduction, anomaly detection, association rules",
      "Semi-supervised learning and its cost-saving motivation",
      "Reinforcement learning: agent, environment, policy, rewards",
      "Choosing the ML approach based on supervision needed"
    ],
    "advantages": [
      "Supervised learning can make accurate predictions when labeled data is available.",
      "Unsupervised learning finds hidden patterns in unlabeled data, useful for customer segmentation and visualization.",
      "Semi-supervised learning reduces labeling cost by using a few labels to classify many unlabeled samples.",
      "Reinforcement learning enables agents to improve through trial and error without pre-labeled data."
    ],
    "disadvantages": [
      "Supervised learning requires expensive labeled data.",
      "Unsupervised learning lacks clear evaluation metrics and cannot directly predict outcomes.",
      "Reinforcement learning is complex and may require many interactions to converge.",
      "Semi-supervised learning can propagate errors if initial labels are wrong."
    ],
    "bestPractices": [
      "Identify whether you have labeled outputs before choosing supervised learning.",
      "For unsupervised learning, decide if you need clustering, dimensionality reduction, anomaly detection, or association rules.",
      "Semi-supervised learning is best when labeled data is scarce and expensive.",
      "Use reinforcement learning for sequential decision-making problems.",
      "Always validate your model on separate data and avoid assumptions about real-world constraints."
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What determines whether a supervised learning problem is regression or classification?",
        "answer": "The type of the output column: numerical output indicates regression, categorical output indicates classification."
      },
      {
        "question": "Name the four subcategories of unsupervised learning discussed in the lecture.",
        "answer": "Clustering, dimensionality reduction, anomaly detection, and association rule learning."
      },
      {
        "question": "How does semi-supervised learning save labeling cost?",
        "answer": "It uses a few labeled examples to automatically label many unlabeled examples, as in Google Photos tagging."
      },
      {
        "question": "In reinforcement learning, what is the 'policy'?",
        "answer": "It is the rule book that the agent follows to decide which action to take in an environment."
      }
    ],
    "id": "types-of-machine-learning-for-beginners",
    "name": "Types of Machine Learning for Beginners",
    "lectureNum": 3,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "batch-machine-learning": {
    "summary": "Batch machine learning trains a model on the entire dataset at once in an offline environment, then deploys it to production where it remains static until retrained. It is suitable when data is manageable and does not require immediate updates, but it struggles with very large datasets and dynamic environments.",
    "subtopics": [
      "Batch training vs online learning",
      "Offline training and deployment",
      "Periodic retraining cycles",
      "Static model limitation",
      "Very large data impracticality",
      "Slow adaptivity to new trends"
    ],
    "advantages": [
      "Simple and conventional approach",
      "Can be trained offline without server resources",
      "Good when data size is manageable",
      "Model is stable and predictable once deployed"
    ],
    "disadvantages": [
      "Requires retraining on combined old and new data, which is time-consuming",
      "Very large data may not fit in memory or be processed in one go",
      "No immediate adaptation to new trends (e.g., sudden news events)",
      "Not suitable for environments without internet connectivity for updates"
    ],
    "bestPractices": [
      "Use batch learning when data size is moderate and updates are infrequent",
      "Plan periodic retraining (e.g., weekly or daily) based on data volume",
      "Combine old and new data during retraining to maintain consistency",
      "Test model thoroughly before redeployment"
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the main difference between batch learning and online learning?",
        "answer": "Batch learning trains on the entire dataset at once and requires retraining for updates, while online learning updates incrementally with new data."
      },
      {
        "question": "Why is batch learning impractical for very large datasets?",
        "answer": "Because it requires processing the entire dataset at once, which may exceed hardware limits and be time-consuming."
      },
      {
        "question": "What problem arises with a static model in a dynamic environment like social media?",
        "answer": "The model cannot adapt quickly to sudden trends or new data, leading to outdated recommendations until the next retraining cycle."
      }
    ],
    "id": "batch-machine-learning",
    "name": "Batch Machine Learning",
    "lectureNum": 4,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "online-machine-learning": {
    "summary": "Online machine learning updates a model incrementally with small sequential data batches, enabling continuous improvement and adaptation to changing patterns. It contrasts with batch learning, which retrains on the full dataset, and is key for streaming or large-scale scenarios. Implementations include partial_fit, dedicated libraries, and careful monitoring to mitigate risks.",
    "subtopics": [
      "Incremental updates with partial_fit",
      "Learning rate and forgetting/adaptation trade-off",
      "Out-of-core learning for large datasets",
      "Online vs batch learning comparison",
      "Deployment, monitoring, and risk management",
      "Libraries for online learning (e.g., River, scikit-learn)"
    ],
    "advantages": [
      "Adapts to rapidly changing data or concept drift",
      "Cost-efficient for large datasets by avoiding full retraining",
      "Enables real-time model improvements in production",
      "Handles data too large for memory via incremental processing"
    ],
    "disadvantages": [
      "Sensitive to learning rate; wrong setting causes forgetting or slow adaptation",
      "Dependent on incoming data quality; bad data can bias the model",
      "Requires robust monitoring and rollback mechanisms",
      "Tools are less mature, lacking enterprise-grade assurance"
    ],
    "bestPractices": [
      "Set a balanced learning rate to retain old knowledge while learning new patterns",
      "Implement active monitoring and anomaly detection to catch bad data",
      "Establish a rollback plan to revert to a safe model state",
      "Use incremental training for very large datasets that don't fit in memory",
      "Choose online learning when data changes over time; use batch for static problems"
    ],
    "code": "from sklearn.linear_model import SGDClassifier\nmodel = SGDClassifier()\nfor X_batch, y_batch in data_stream:\n    model.partial_fit(X_batch, y_batch, classes=[0, 1])",
    "keyFormulas": [
      "θ_{t+1} = θ_t - η ∇L_t(θ_t)"
    ],
    "recallQuestions": [
      {
        "question": "What is the key difference between online and batch learning?",
        "answer": "Online learning updates the model incrementally with small data batches, while batch learning trains on the full dataset at once."
      },
      {
        "question": "Why is the learning rate crucial in online learning?",
        "answer": "It controls how quickly the model adapts to new data, balancing between forgetting old patterns and learning new ones."
      },
      {
        "question": "How can online learning handle datasets larger than memory?",
        "answer": "By processing data in small sequential batches using incremental training methods like partial_fit."
      },
      {
        "question": "What risks arise from bad incoming data in online learning?",
        "answer": "The model can become biased towards wrong patterns, so monitoring and rollback are essential."
      }
    ],
    "id": "online-machine-learning",
    "name": "Online Machine Learning",
    "lectureNum": 5,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "instance-based-vs-model-based-learning": {
    "summary": "Instance-based learning stores training examples and makes predictions by comparing new points to them, while model-based learning builds a mathematical function or decision boundary that generalizes from the data. The lecture uses a placement classification example to illustrate how instance-based methods (like k-NN) rely on stored data, whereas model-based methods (like logistic regression) learn parameters and can discard training data. Distinguishing these approaches helps identify the nature of any ML algorithm.",
    "subtopics": [
      "Instance-based learning definition",
      "Model-based learning definition",
      "k-Nearest Neighbors as instance-based",
      "Linear/logistic regression as model-based",
      "Generalization vs memorization",
      "Storage and computation trade-offs"
    ],
    "advantages": [
      "Instance-based: simple, no training phase, adapts to new data easily",
      "Instance-based: effective for complex decision boundaries with enough data",
      "Model-based: compact model, fast predictions, low storage",
      "Model-based: generalizes well if underlying relationship is captured"
    ],
    "disadvantages": [
      "Instance-based: requires storing all training data, high memory",
      "Instance-based: prediction time grows with dataset size",
      "Model-based: cannot capture complex patterns if model is too simple",
      "Model-based: training phase can be computationally expensive"
    ],
    "bestPractices": [
      "Resample only the training partition to avoid data leakage",
      "Keep preprocessing consistent between stored examples and new queries",
      "Normalize features for distance-based instance methods",
      "Validate model-based assumptions (e.g., linearity) before applying",
      "Preprocess data identically for both paradigms"
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "Which learning approach requires storing the training data for making predictions?",
        "answer": "Instance-based learning, because predictions are made by comparing new points to stored examples."
      },
      {
        "question": "In the placement example, what does the decision boundary represent in model-based learning?",
        "answer": "The decision boundary separates students who get placed from those who don't based on CGPA and IQ."
      },
      {
        "question": "Which algorithms are examples of model-based learning mentioned in the lecture?",
        "answer": "Linear regression and logistic regression."
      },
      {
        "question": "What is the main trade-off between instance-based and model-based learning regarding storage?",
        "answer": "Instance-based requires storing all training data, while model-based learns a compact model that can discard data."
      }
    ],
    "id": "instance-based-vs-model-based-learning",
    "name": "Instance-Based Vs Model-Based Learning",
    "lectureNum": 6,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "challenges-in-machine-learning": {
    "summary": "This lecture identifies key challenges in machine learning, including data collection, data quality, representativeness, feature selection, overfitting, underfitting, software integration, offline learning, and deployment costs. It emphasizes that real-world ML requires not only model building but also data preparation and production deployment.",
    "subtopics": [
      "Data collection and availability",
      "Data quality and missing values",
      "Sampling bias and representative data",
      "Feature selection and engineering",
      "Overfitting and underfitting",
      "Software integration and deployment"
    ],
    "advantages": [
      "Awareness of these challenges helps avoid common pitfalls in ML projects.",
      "Understanding data collection and quality issues leads to more reliable models.",
      "Recognizing overfitting and underfitting guides better model selection and tuning.",
      "Thinking about deployment early ensures the model can be integrated into real products."
    ],
    "disadvantages": [
      "Data collection can be difficult and time-consuming, especially for niche domains.",
      "Poor data quality or non-representative samples lead to biased models.",
      "Feature selection requires experience and can be subjective.",
      "Integration and deployment add complexity beyond model training."
    ],
    "bestPractices": [
      "Ensure the data is representative of the target population to avoid sampling bias.",
      "Invest time in data cleaning and preprocessing to handle missing values and inconsistencies.",
      "Perform feature engineering to create informative features and remove irrelevant ones.",
      "Monitor for overfitting and underfitting using validation techniques.",
      "Plan for deployment from the start, including platform compatibility and model updating."
    ],
    "code": "from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(X, y, random_state=42)",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the 'unreasonable effectiveness of data' and when does it hold?",
        "answer": "When you have very large amounts of data, the choice of algorithm matters less. This holds only when you have massive data."
      },
      {
        "question": "What is sampling bias and how can it affect a model?",
        "answer": "Sampling bias occurs when the training data does not represent the true population, leading to biased predictions. For example, surveying only Indians for a World Cup prediction."
      },
      {
        "question": "Why is data cleaning often the most time-consuming part of a project?",
        "answer": "Data cleaning (handling missing values, inconsistencies, formats) can take up to 60-80% of project time, but it's essential because garbage in leads to garbage out."
      },
      {
        "question": "How does overfitting differ from underfitting?",
        "answer": "Overfitting means the model learns noise in the training data and performs poorly on new data. Underfitting means the model is too simple and fails to capture the underlying pattern."
      },
      {
        "question": "What is the main challenge of software integration for machine learning?",
        "answer": "ML models need to be integrated into various platforms (web, mobile, embedded) which may have incompatible libraries, making it difficult to deploy the model everywhere."
      }
    ],
    "id": "challenges-in-machine-learning",
    "name": "Challenges in Machine Learning",
    "lectureNum": 7,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "application-of-machine-learning": {
    "summary": "Machine learning is already embedded in everyday products and many B2B applications. This lecture covers five sectors—retail, banking, transportation, manufacturing, and consumer internet—showing how ML drives decisions like inventory stocking, loan approval, dynamic pricing, predictive maintenance, and sentiment analysis for strategic advantage.",
    "subtopics": [
      "Retail: inventory planning and targeted marketing",
      "Banking: loan approval and fraud detection",
      "Transportation: demand forecasting and dynamic pricing",
      "Manufacturing: predictive maintenance on robotic arms",
      "Consumer internet: sentiment analysis for business insights"
    ],
    "advantages": [
      "Automates decisions from historic data (e.g., stock planning, loan sanctioning)",
      "Enables revenue optimization through dynamic pricing and targeted ads",
      "Reduces downtime with predictive maintenance in factories"
    ],
    "disadvantages": [
      "Needs large amounts of quality data",
      "Model errors can lead to financial loss or customer dissatisfaction",
      "Privacy concerns when using personal data for targeted marketing"
    ],
    "bestPractices": [
      "Ensure data is representative and clean",
      "Validate models on separate test sets",
      "Monitor models for drift over time",
      "Remove or protect data that is identifiable",
      "Define clear business metrics before building"
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "Why is data science critical during eco sales like Amazon's Great Indian Festival?",
        "answer": "To identify which products to stock for maximum sales and avoid costly overstocking."
      },
      {
        "question": "What is the role of ML in loan approval?",
        "answer": "ML compares applicant profiles with past defaults to predict repayment probability."
      },
      {
        "question": "How does demand forecasting support dynamic pricing in transportation?",
        "answer": "It predicts high-demand areas/times so companies can lure drivers with surge pricing, balancing supply and demand."
      },
      {
        "question": "How does predictive maintenance work in manufacturing?",
        "answer": "Sensors monitor metrics like temperature/RPM; ML detects gradual anomalies to alert engineers before breakdown."
      },
      {
        "question": "How can sentiment analysis be monetized by social platforms like Twitter?",
        "answer": "Aggregate sentiment on trending topics (e.g., elections) and sell insights to investors before public polls."
      }
    ],
    "id": "application-of-machine-learning",
    "name": "Application of Machine Learning",
    "lectureNum": 8,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "machine-learning-development-life-cycle": {
    "summary": "The Machine Learning Development Life Cycle (MLDLC) is a structured guideline similar to SDLC, covering nine steps from problem framing to deployment and monitoring. It emphasizes that training a model is only a small part; real-world ML products require continuous iteration, evaluation, and maintenance. The lecture outlines steps from data collection, preprocessing, EDA, feature engineering, model training, evaluation, selection, deployment, and beta testing, ending with monitoring and retraining to handle data drift.",
    "subtopics": [
      "Problem framing",
      "Data collection and acquisition",
      "Data preprocessing and cleaning",
      "Exploratory Data Analysis (EDA)",
      "Feature engineering and selection",
      "Model training, evaluation, and selection",
      "Deployment and monitoring"
    ],
    "advantages": [
      "Provides a clear step-by-step roadmap for building ML products, reducing missed important stages.",
      "Emphasizes EDA and feature engineering to improve model performance and reduce downstream effort.",
      "Includes deployment and monitoring, ensuring models stay relevant in production.",
      "Highlights feedback loops for continuous improvement."
    ],
    "disadvantages": [
      "The process is not standardized; number of steps can vary across sources, causing confusion.",
      "Often portrayed as linear but in practice requires frequent iteration and backtracking.",
      "Overemphasis on initial steps like EDA might delay model prototyping.",
      "Deployment and monitoring add complexity and cost, especially for small projects."
    ],
    "bestPractices": [
      "Invest ample time in EDA to understand your data before model building.",
      "Clean data thoroughly: remove duplicates, handle missing values, and scale features.",
      "Engineer meaningful features and perform feature selection to reduce training time and improve performance.",
      "Train multiple algorithms and evaluate them on appropriate metrics before choosing the final model.",
      "Continuously monitor model performance and retrain periodically to avoid data drift."
    ],
    "code": "import pandas as pd\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.metrics import accuracy_score\n\ndf = pd.read_csv('data.csv')\nX = df.drop('target', axis=1)\ny = df['target']\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\nmodel = RandomForestClassifier(n_estimators=100)\nmodel.fit(X_train, y_train)\ny_pred = model.predict(X_test)\nprint(accuracy_score(y_test, y_pred))",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the primary purpose of the MLDLC, and why is it compared to SDLC?",
        "answer": "MLDLC provides a set of guidelines to follow when creating a machine learning-based software product, similar to SDLC for software. It helps from idea to product, ensuring a comprehensive process."
      },
      {
        "question": "Why is Exploratory Data Analysis (EDA) considered a crucial step in the MLDLC?",
        "answer": "EDA helps you understand your data by studying relationships between input and output, uncovering hidden patterns, and informing feature engineering and model choices. Spending time here makes later decisions easier."
      },
      {
        "question": "What is the role of feature engineering and feature selection in the MLDLC?",
        "answer": "Feature engineering creates new, more informative features to improve model performance, while feature selection removes irrelevant or redundant features to reduce training time and avoid overfitting."
      },
      {
        "question": "What is the significance of beta testing in the deployment phase?",
        "answer": "Beta testing involves sharing the model with a select group of trusted customers to gather feedback before full launch, allowing you to identify and fix issues before exposing to all users."
      },
      {
        "question": "What is data drift and why is continuous monitoring important?",
        "answer": "Data drift is the deterioration of model performance over time as the data distribution changes. Continuous monitoring and retraining are necessary to maintain model accuracy in production."
      }
    ],
    "id": "machine-learning-development-life-cycle",
    "name": "Machine Learning Development Life Cycle",
    "lectureNum": 9,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "data-engineer-vs-data-analyst-vs-data-scientist-vs-ml-engineer": {
    "summary": "This lecture distinguishes four key data job profiles—data engineer, data analyst, data scientist, and ML engineer—by mapping them to stages of the machine learning development lifecycle. Data engineers build and maintain data pipelines and warehouses; analysts explore and visualize data to tell stories; data scientists model data to predict the future; ML engineers deploy and maintain models in production. Each role has distinct responsibilities, required skills, and salary expectations.",
    "subtopics": [
      "Data engineer: pipelines, warehouses, OLTP vs OLAP",
      "Data analyst: cleaning, reporting, visualization, storytelling",
      "Data scientist: modeling, prediction, experimentation, full-stack ML",
      "ML engineer: deploying models, scaling, monitoring, production systems"
    ],
    "advantages": [
      "Clear separation of concerns: each role focuses on a specific part of the ML lifecycle, increasing efficiency.",
      "Allows specialists to master deep skills (e.g., data engineers in databases, ML engineers in production).",
      "Enables large teams to build robust, scalable ML systems by avoiding overloading one person.",
      "Career clarity: learners can pick a role aligned with their interests and strengths."
    ],
    "disadvantages": [
      "Requires strong coordination and communication between roles to avoid handoff issues.",
      "Data engineers may feel detached from data science; analysts lack modeling depth.",
      "ML engineers may not deeply understand model internals, and data scientists may lack software engineering.",
      "In small companies, one person may need to cover multiple roles, making specialization impractical."
    ],
    "bestPractices": [
      "Start as a data scientist if uncertain—it covers all stages and offers flexibility.",
      "Develop strong communication skills for analyst and data scientist roles.",
      "For data engineering, learn SQL, NoSQL, big data tools (Spark, Hive), and cloud platforms.",
      "For ML engineering, master production deployment, MLops, and system design.",
      "Regularly check job posts on job boards to understand current requirements."
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the primary responsibility of a data engineer?",
        "answer": "Building data pipelines and warehouses to make data available for others (e.g., from OLTP databases to OLAP warehouses)."
      },
      {
        "question": "What is the key difference between a data analyst and a data scientist?",
        "answer": "A data analyst explains the past and present, while a data scientist builds models to predict the future."
      },
      {
        "question": "What does an ML engineer do after a model is created?",
        "answer": "They deploy and integrate the model into production, scale it, and monitor/maintain it."
      }
    ],
    "id": "data-engineer-vs-data-analyst-vs-data-scientist-vs-ml-engineer",
    "name": "Data Engineer Vs Data Analyst Vs Data Scientist Vs ML Engineer",
    "lectureNum": 10,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "what-are-tensors": {
    "summary": "A tensor is an n-dimensional container for numerical data, where its shape describes the organization of values. It serves as the foundational data structure for all machine learning and deep learning frameworks, with dimensions increasing as you add collections: scalars, vectors, matrices, and higher-order tensors. The lecture illustrates practical examples from ML scenarios like tabular data, text, time series, images, and videos, emphasizing the importance of understanding shape, rank, and size.",
    "subtopics": [
      "Tensor definition and role in ML",
      "Hierarchy: scalar, vector, matrix, tensor",
      "Shape, rank, axis, and size",
      "Tensor examples: tabular data, text, time series, images, videos"
    ],
    "advantages": [
      "Universal data structure across ML libraries (e.g., TensorFlow, PyTorch)",
      "Enables handling of high-dimensional data like images and videos",
      "Facilitates efficient computation on GPUs and TPUs"
    ],
    "disadvantages": [
      "High-dimensional tensors can have enormous memory requirements",
      "Beginners often confuse tensor dimensionality with feature space dimensionality in ML problems",
      "Rank and axis terminology can vary across resources, causing confusion"
    ],
    "bestPractices": [
      "Always verify the tensor's shape and size using methods like .shape",
      "Understand that tensors store numerical values; perform encoding for text data",
      "Be mindful of memory consumption when working with high-dimensional data"
    ],
    "code": "import torch\n\ntensor_1d = torch.tensor([1, 2, 3])  # vector\ntensor_2d = torch.tensor([[1, 2], [3, 4]])  # matrix\nprint(tensor_1d.shape)\nprint(tensor_2d.shape)",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "How is a 3D tensor constructed from simpler tensors?",
        "answer": "A 3D tensor is a collection of matrices (2D tensors) stacked together, usually along a new axis."
      },
      {
        "question": "What is the relationship between rank and axis?",
        "answer": "Rank (dimension) is equal to the number of axes. A vector has rank 1 with one axis, a matrix has rank 2 with two axes, etc."
      },
      {
        "question": "Why is the input to a model considered 1D despite having multiple features?",
        "answer": "Because a single sample's features are represented as a vector (1D tensor), regardless of the number of dimensions in the feature space."
      },
      {
        "question": "What is a 5D tensor and why would it be used?",
        "answer": "A 5D tensor extends beyond 4D by adding another batch dimension; for example, a collection of videos could be 5D."
      }
    ],
    "id": "what-are-tensors",
    "name": "What are Tensors",
    "lectureNum": 11,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "installing-anaconda-for-data-science": {
    "summary": "This lecture covers setting up a machine learning environment using Anaconda, which bundles essential data science libraries, and introduces Jupyter Notebook for interactive coding. It emphasizes creating isolated conda environments to manage project-specific dependencies, and explores cloud alternatives like Kaggle and Google Colab for convenience and GPU access.",
    "subtopics": [
      "Anaconda installation and Navigator",
      "Jupyter Notebook interface and Markdown cells",
      "Conda environments creation and management",
      "Installing packages with conda install",
      "Using Kaggle and Google Colab",
      "Downloading datasets from Kaggle to Colab"
    ],
    "advantages": [
      "Anaconda simplifies library management by pre-installing popular data science packages",
      "Jupyter Notebook supports interactive code execution with Markdown for documentation",
      "Conda environments isolate project dependencies, avoiding version conflicts",
      "Cloud platforms like Google Colab provide free GPU access and auto-save to Drive"
    ],
    "disadvantages": [
      "Anaconda distribution is large (~500MB) and may include unnecessary packages",
      "Base environment can become cluttered, leading to deployment size issues",
      "Kaggle free tier lacks GPU, limiting heavy computations",
      "Using cloud platforms requires internet and data upload/download overhead"
    ],
    "bestPractices": [
      "Create a new conda environment for each project to keep dependencies minimal",
      "Install only required libraries in the environment using conda install",
      "Use Jupyter Notebook for interactive exploration and documentation",
      "For large datasets, use Kaggle API in Colab to download directly into the workspace",
      "Activate the environment before running Jupyter to use the correct libraries"
    ],
    "code": "import pandas as pd\n# Load dataset (example)\ndf = pd.read_csv('data.csv')\nprint(df.head())",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What command creates a new conda environment named 'ml' with Python 3.11?",
        "answer": "conda create -n ml python=3.11"
      },
      {
        "question": "What is the benefit of creating a new conda environment for a project?",
        "answer": "It isolates project-specific dependencies, preventing version conflicts and reducing deployment size."
      },
      {
        "question": "How can you upload a local dataset to a Google Colab notebook?",
        "answer": "Use the upload button in the file browser or use pandas with uploaded file."
      },
      {
        "question": "Name two cloud-based alternatives to local Jupyter Notebook mentioned in the lecture.",
        "answer": "Kaggle and Google Colab."
      }
    ],
    "id": "installing-anaconda-for-data-science",
    "name": "Installing Anaconda For Data Science",
    "lectureNum": 12,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "end-to-end-toy-project": {
    "summary": "This lecture demonstrates an end-to-end toy project: predicting student placement from CGPA and IQ using logistic regression. It covers the full pipeline from data loading, preprocessing (removing redundant columns), EDA, feature scaling, train-test split, model training, evaluation, and deployment to a website. Key emphasis is on honest evaluation via a proper train-test split and avoiding data leakage.",
    "subtopics": [
      "End-to-end machine learning pipeline",
      "Data preprocessing (removing redundant columns, handling missing values)",
      "Exploratory data analysis with scatter plots",
      "Feature scaling with StandardScaler",
      "Train-test split for honest evaluation",
      "Logistic regression for classification",
      "Model evaluation with accuracy",
      "Model serialization with pickle and deployment"
    ],
    "advantages": [
      "Provides a clear, step-by-step blueprint from raw data to a deployed web app",
      "Emphasizes honest evaluation by holding out a test set",
      "Uses a simple model (logistic regression) that is interpretable and easy to train on small data",
      "Scaling features improves distance-based algorithms"
    ],
    "disadvantages": [
      "Toy dataset is small, so results may not generalize",
      "No feature engineering or model selection is performed",
      "Simple threshold-like behavior (CGPA > 7) may be learned, which may not capture complex relationships",
      "Accuracy as the only metric may be misleading if classes are imbalanced"
    ],
    "bestPractices": [
      "Always split data into train and test before any preprocessing to avoid data leakage",
      "Fit scalers only on training data, then transform test data",
      "Use a simple baseline model first to establish a performance floor",
      "Evaluate the model on unseen test data to gauge real-world performance",
      "Serialize the trained model to a file (pickle) for deployment"
    ],
    "code": "from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.metrics import accuracy_score\nimport pandas as pd\n\ndf = pd.read_csv('placement.csv')\ndf = df.drop(columns=['StudentID'])  # remove redundant column\nX = df[['CGPA', 'IQ']]\ny = df['Placed']\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.1, random_state=42)\n\nscaler = StandardScaler()\nX_train_scaled = scaler.fit_transform(X_train)\nX_test_scaled = scaler.transform(X_test)\n\nmodel = LogisticRegression()\nmodel.fit(X_train_scaled, y_train)\ny_pred = model.predict(X_test_scaled)\naccuracy = accuracy_score(y_test, y_pred)\n\nimport pickle\nwith open('model.pkl', 'wb') as f:\n    pickle.dump(model, f)",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "Why must we split the data into train and test sets before scaling?",
        "answer": "To avoid data leakage: the scaler should learn the scaling parameters only from the training set, not from the test set, so that the test set remains truly unseen."
      },
      {
        "question": "What is the purpose of using pickle in the lecture?",
        "answer": "To serialize the trained logistic regression model into a file (model.pkl) so that it can be loaded later in the web application for making predictions."
      },
      {
        "question": "What simple pattern did the model appear to learn in the toy dataset?",
        "answer": "The model seemed to predict placement based on a CGPA threshold around 7, as demonstrated in the website demo."
      }
    ],
    "id": "end-to-end-toy-project",
    "name": "End to End Toy Project",
    "lectureNum": 13,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "how-to-frame-a-machine-learning-problem": {
    "summary": "This lecture focuses on the initial, critical step of framing a business problem as a machine learning problem before any coding begins. Using the Netflix churn example, it demonstrates how to translate a business goal (reduce churn rate) into a mathematical problem, decide between classification and regression, consider data requirements, success metrics, and retraining strategies. The key lesson is to think thoroughly about the problem setup to avoid costly mistakes later.",
    "subtopics": [
      "Business goal to mathematical problem",
      "Classification vs. regression framing",
      "Data availability and feature engineering",
      "Success metrics and evaluation",
      "Online vs. batch retraining",
      "Model applicability across geographies"
    ],
    "advantages": [
      "Ensures the ML solution actually addresses the business objective",
      "Helps decide the right problem type (classification vs. regression) early",
      "Forces early consideration of data requirements and feasibility",
      "Prevents wasted effort by identifying pitfalls before model building"
    ],
    "disadvantages": [
      "Requires significant upfront thinking and domain discussions",
      "Iterating later due to framing mistakes is expensive and time-consuming",
      "Depends on accurate business understanding to define the right metric",
      "May slow down initial development while planning"
    ],
    "bestPractices": [
      "Clearly define the target, success metric, and constraints before coding",
      "Identify whether the problem is classification or regression based on the end product",
      "Consult existing solutions and domain experts for insights",
      "Collaborate with data engineering early to verify data availability",
      "Decide on retraining strategy (online vs. offline) upfront"
    ],
    "code": "",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "In the Netflix example, why did the problem change from classification to regression?",
        "answer": "Because treating every potential leaver equally would be inefficient; instead, predicting a churn probability allows targeted incentives."
      },
      {
        "question": "What is the first step when given a business problem?",
        "answer": "Convert it into a mathematical problem, e.g., reduce churn rate from 4% to 3.75%."
      },
      {
        "question": "What considerations about data and model feasibility should be checked early?",
        "answer": "Data availability of features, model applicability across geographies, and whether retraining should be online or batch."
      }
    ],
    "id": "how-to-frame-a-machine-learning-problem",
    "name": "How to Frame a Machine Learning Problem",
    "lectureNum": 14,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "working-with-csv-files": {
    "summary": "This lecture focuses on loading CSV files using pandas, covering key parameters of pd.read_csv such as sep, names, header, usecols, dtype, parse_dates, converters, na_values, and chunksize. It emphasizes handling non-comma separators, missing column names, encoding issues, malformed rows, and large datasets efficiently.",
    "subtopics": [
      "pd.read_csv essentials: loading local files and URLs",
      "Handling separators with sep (e.g., tab-separated files)",
      "Managing headers with names and header parameters",
      "Subsetting data with usecols and selecting series with squeeze",
      "Handling encodings and errors with encoding and error_bad_lines*",
      "Parsing dates with parse_dates and applying transformations with converters"
    ],
    "advantages": [
      "Loads CSV files from local paths or URLs in one line.",
      "Parameter-rich read_csv handles many data quirks without post-processing.",
      "parse_dates and converters allow type conversion and column transformations during load.",
      "Chunksize enables processing large datasets that do not fit in memory."
    ],
    "disadvantages": [
      "Many parameters can be overwhelming; need familiarity with common quirks.",
      "Incorrect separator or encoding can silently corrupt data.",
      "Chunksize requires manual loop handling, not a full DataFrame.",
      "Converting types at load may be premature if downstream cleaning is needed."
    ],
    "bestPractices": [
      "Always inspect df.shape, df.dtypes, and df.head() after loading.",
      "Specify sep explicitly for non-comma files (e.g., sep='\\t').",
      "Use names when the file lacks a header; use header=None as fallback.",
      "Pass dtype for low-cardinality columns to save memory.",
      "For huge files, use chunksize to process iteratively."
    ],
    "code": "import pandas as pd\n\n# Load CSV with tab separator, custom column names, and date parsing\ndf = pd.read_csv('data.tsv', sep='\\t', names=['col1', 'col2'], parse_dates=['col2'])\n\n# Read in chunks for large files\nchunk_iter = pd.read_csv('large.csv', chunksize=50000)\nfor chunk in chunk_iter:\n    process(chunk)",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What parameter of pd.read_csv is used to specify a tab separator, and what is the common value?",
        "answer": "The `sep` parameter; set `sep='\\t'` for tab-separated files."
      },
      {
        "question": "How do you assign column names when the CSV file has no header row?",
        "answer": "Pass the `names` parameter with a list of column names (e.g., `names=['a', 'b', 'c']`) and set `header=None` if needed."
      },
      {
        "question": "Which parameter of pd.read_csv is used to specify custom NA values, and give an example?",
        "answer": "The `na_values` parameter; e.g., `na_values=['NA', '?', 'N/A']` to treat those strings as missing."
      }
    ],
    "id": "working-with-csv-files",
    "name": "Working with CSV files",
    "lectureNum": 15,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "working-with-json-sql": {
    "summary": "This lecture explains how to load structured data from JSON files and SQL databases into pandas DataFrames. JSON is a universal format readable by many languages, and pandas provides read_json for direct loading. For SQL, the lecture demonstrates setting up a MySQL database with XAMPP, creating a connection using mysql.connector, and using pd.read_sql with SQL queries to filter and load data.",
    "subtopics": [
      "JSON as a universal data format",
      "Reading JSON with pd.read_json",
      "Loading JSON from URLs",
      "Setting up MySQL with XAMPP",
      "Connecting Python to MySQL using mysql.connector",
      "Reading SQL tables with pd.read_sql and SQL queries"
    ],
    "advantages": [
      "JSON is universally supported by many programming languages, making data exchange easy.",
      "pd.read_json simplifies reading JSON files into DataFrames without manual parsing.",
      "Using SQL queries allows flexible data filtering and aggregation directly at the database level.",
      "pd.read_sql integrates database access with pandas, simplifying the workflow."
    ],
    "disadvantages": [
      "JSON files can become large and may require significant RAM to load entirely.",
      "Reading JSON from URLs can fail if the URL is incorrect or the site changes.",
      "Setting up a MySQL database requires additional software installation and configuration.",
      "SQL queries require knowledge of SQL syntax to filter and manipulate data effectively."
    ],
    "bestPractices": [
      "Inspect the data immediately after loading: shape, types, missingness, and duplicates.",
      "For large JSON files, consider using options like nrows to limit loading if needed.",
      "Ensure the MySQL server is running and credentials are correct for the connection.",
      "Use SQL WHERE clauses to filter data before loading into pandas to reduce memory usage.",
      "Keep raw data separate from cleaned data."
    ],
    "code": "import pandas as pd\nimport mysql.connector\n\n# Read JSON from file or URL\ndf_json = pd.read_json('data.json')\n# df_json = pd.read_json('https://api.example.com/data.json')\n\n# For SQL, establish a connection\nconnection = mysql.connector.connect(\n    host='localhost',\n    user='root',\n    password='',\n    database='world'\n)\n\n# Read SQL table or custom query\ndf_sql = pd.read_sql('SELECT * FROM city', connection)\n# df_sql = pd.read_sql('SELECT * FROM city WHERE CountryCode = \"IND\"', connection)\n\n# Always close the connection\nconnection.close()",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is JSON and why is it considered a universal format?",
        "answer": "JSON (JavaScript Object Notation) is a universal format because almost all programming languages can understand and parse it, making it widely used for data exchange, especially with APIs."
      },
      {
        "question": "How do you load a JSON file into a pandas DataFrame?",
        "answer": "Use pd.read_json('filename.json') to directly load the JSON file into a DataFrame, similar to pd.read_csv."
      },
      {
        "question": "What are the steps to connect Python to a MySQL database and load a table into a DataFrame?",
        "answer": "First, set up a MySQL server (e.g., via XAMPP) and import the database. Then install mysql-connector-python, create a connection using mysql.connector.connect with host, user, password, and database. Finally, use pd.read_sql('SELECT * FROM table', connection) to load the data."
      },
      {
        "question": "How can you filter data directly from the database before loading it into pandas?",
        "answer": "Use a SQL query with a WHERE clause, for example: pd.read_sql('SELECT * FROM city WHERE CountryCode = \"IND\"', connection), which loads only the filtered rows into the DataFrame."
      }
    ],
    "id": "working-with-json-sql",
    "name": "Working with JSON/SQL",
    "lectureNum": 16,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "fetching-data-from-an-api": {
    "summary": "This lecture introduces APIs and demonstrates how to fetch data from a web API to create a Pandas DataFrame. It covers making HTTP requests, parsing JSON responses, and iterating over paginated API endpoints to build a complete dataset, which can then be saved as a CSV.",
    "subtopics": [
      "HTTP requests",
      "JSON response parsing",
      "Pagination handling",
      "DataFrame creation from JSON",
      "Data extraction and CSV export",
      "API key usage"
    ],
    "advantages": [
      "Enables programmatic access to up-to-date external data",
      "Automates data collection from APIs, saving manual effort",
      "Allows creation of custom datasets for analysis or portfolio",
      "Demonstrates practical application of APIs for data science"
    ],
    "disadvantages": [
      "Requires handling API errors and failed requests",
      "APIs can change, breaking code",
      "Pagination loops can be slow for large datasets",
      "API rate limits may restrict data volume"
    ],
    "bestPractices": [
      "Validate API responses using status codes and error handling",
      "Inspect the JSON structure before parsing",
      "Use pagination with 'ignore_index=True' when concatenating DataFrames",
      "Store raw data separately from cleaned data",
      "Use timeout parameters in requests to avoid hanging"
    ],
    "code": "import requests\nimport pandas as pd\n\nurl = \"https://api.themoviedb.org/3/movie/top_rated?api_key=YOUR_API_KEY&page={}\"\ndf = pd.DataFrame()\nfor page in range(1, 429):\n    response = requests.get(url.format(page), timeout=10)\n    if response.status_code != 200:\n        print(f\"Failed to fetch page {page}\")\n        continue\n    data = response.json()\n    page_df = pd.DataFrame(data['results'])\n    df = pd.concat([df, page_df], ignore_index=True)\ndf.to_csv('movies.csv', index=False)",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the primary role of an API?",
        "answer": "It allows two software applications to communicate and share data."
      },
      {
        "question": "How do you handle pagination when fetching data from an API?",
        "answer": "Use a loop that increments the page number in the URL, fetch each page, and concatenate the results into a single DataFrame with ignore_index=True."
      },
      {
        "question": "What method is used to convert the response content to a Python dictionary?",
        "answer": "response.json()"
      },
      {
        "question": "Why is it important to ignore the index when concatenating DataFrames from different pages?",
        "answer": "To avoid duplicate indices and ensure a clean sequential index in the final DataFrame."
      }
    ],
    "id": "fetching-data-from-an-api",
    "name": "Fetching Data From an API",
    "lectureNum": 17,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "fetching-data-using-web-scraping": {
    "summary": "Web scraping extracts structured data from HTML when no API or dataset is available. The lecture demonstrates scraping company details (name, rating, reviews, type, headquarters, CEO, description) from Ambition Box using requests and BeautifulSoup, handling anti-scraping by spoofing user-agent, and iterating over pages to build a pandas DataFrame.",
    "subtopics": [
      "HTML structure and selectors",
      "Requests and user-agent spoofing",
      "BeautifulSoup parsing with find/find_all",
      "Extracting data from repeating containers",
      "Building a dataset from scraped pages"
    ],
    "advantages": [
      "Enables data collection when no API exists",
      "Can automate extraction of structured data from HTML",
      "Useful for building datasets for analysis or ML"
    ],
    "disadvantages": [
      "Fragile: schema changes break the scraper",
      "May be blocked by anti-scraping measures (robots.txt, user-agent checks)",
      "Potential legal/ethical concerns if scraping without permission"
    ],
    "bestPractices": [
      "Check robots.txt and respect website terms",
      "Use a realistic user-agent header to avoid blocks",
      "Always inspect HTML structure first (view-source, DevTools)",
      "Extract repeating containers first, then individual fields",
      "Keep raw and cleaned data separate for reproducibility"
    ],
    "code": "import requests\nfrom bs4 import BeautifulSoup\n\nheaders = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'}\nurl = 'https://www.ambitionbox.com/list-of-companies?page=1'\nresponse = requests.get(url, headers=headers, timeout=20)\nsoup = BeautifulSoup(response.text, 'html.parser')\n\n# Assuming each company block has a specific CSS class\ncompany_blocks = soup.find_all('div', class_='company-info-wrapper')\nfor block in company_blocks:\n    name = block.find('h2').text.strip()\n    rating = block.find('p', class_='rating').text.strip()\n    # ... extract other fields similarly\n    print(name, rating)",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the purpose of sending a custom User-Agent header when scraping?",
        "answer": "It makes the request appear to come from a legitimate browser, avoiding blocks by anti-scraping mechanisms."
      },
      {
        "question": "Why should you extract the entire container of a company before extracting individual fields?",
        "answer": "Extracting the container first isolates the data for each company, making it easier to reliably locate fields and avoid mixing data from different companies."
      },
      {
        "question": "What is the difference between find() and find_all() in BeautifulSoup?",
        "answer": "find() returns the first matching element, while find_all() returns a list of all matching elements."
      }
    ],
    "id": "fetching-data-using-web-scraping",
    "name": "Fetching data using Web Scraping",
    "lectureNum": 18,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "understanding-your-data": {
    "summary": "This lecture emphasizes the critical first step of any ML project: understanding your data. Start by examining shape, schema, missing values, duplicates, and descriptive statistics. Use both summary statistics and plots to spot issues before modeling, and always compare train and test distributions where possible. Avoid confirmation bias and remember that correlation does not imply causation.",
    "subtopics": [
      "Data shape and schema inspection",
      "Missing value analysis",
      "Descriptive statistics",
      "Duplicates and value ranges",
      "Train vs test distribution comparison"
    ],
    "advantages": [
      "Helps detect data issues early, saving time downstream",
      "Informs feature engineering and model selection",
      "Prevents misleading conclusions by comparing train/test distributions"
    ],
    "disadvantages": [
      "Exploration can lead to confirmation bias if hypotheses are not recorded",
      "Correlations found may not guarantee predictive value or causation"
    ],
    "bestPractices": [
      "Start with shape, types, missingness, duplicates, and rough value ranges",
      "Use plots and summary statistics together",
      "Validate findings after splitting the data",
      "Compare train and test distributions where possible"
    ],
    "code": "print(df.shape)\ndf.info()\nprint(df.isna().sum())",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What are the first things to inspect when understanding a dataset?",
        "answer": "Shape, types, missingness, duplicates, and rough value ranges."
      },
      {
        "question": "Why is it important to compare train and test distributions?",
        "answer": "To detect potential data leakage or shifts that could affect model performance."
      },
      {
        "question": "What is a common pitfall in data exploration?",
        "answer": "Confirmation bias—forming hypotheses and then only looking for evidence that supports them."
      }
    ],
    "id": "understanding-your-data",
    "name": "Understanding Your Data",
    "lectureNum": 19,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "eda-using-univariate-analysis": {
    "summary": "Univariate analysis examines one variable at a time to understand its distribution, spread, outliers, and common categories. It is a foundational EDA step that guides preprocessing and modeling, but findings must be validated on held-out data to avoid bias.",
    "subtopics": [
      "Distribution analysis",
      "Spread and skewness",
      "Outlier detection",
      "Categorical value counts",
      "Train-test distribution comparison"
    ],
    "advantages": [
      "Reveals data quality issues like outliers and unexpected categories early",
      "Helps choose appropriate preprocessing (e.g., scaling, encoding)",
      "Provides quick insights into each feature's behavior",
      "Allows comparison between train and test distributions to detect drift"
    ],
    "disadvantages": [
      "Ignores interactions between variables",
      "Can lead to confirmation bias if hypotheses are not recorded",
      "Summary statistics alone may be misleading; need plots",
      "Findings may not hold after modeling without validation"
    ],
    "bestPractices": [
      "Use both plots and summary statistics together",
      "Compare train and test distributions where possible",
      "Record hypotheses before exploring to avoid bias",
      "Validate any findings after splitting the data",
      "Do not treat correlation as causation"
    ],
    "code": "import matplotlib.pyplot as plt\n# Univariate histogram for a numeric column\ndf['age'].hist()\nplt.show()\n\n# Value counts for a categorical column\ndf['category'].value_counts().plot(kind='bar')\nplt.show()",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What does univariate analysis focus on?",
        "answer": "It studies one variable at a time to reveal distribution, spread, unusual values, and common categories."
      },
      {
        "question": "Why should you compare train and test distributions?",
        "answer": "To detect distribution shifts that may affect model performance."
      },
      {
        "question": "What is a common pitfall when exploring data?",
        "answer": "Confirmation bias if hypotheses are not recorded before exploration."
      }
    ],
    "id": "eda-using-univariate-analysis",
    "name": "EDA using Univariate Analysis",
    "lectureNum": 20,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "eda-using-bivariate-and-multivariate-analysis": {
    "summary": "Bivariate and multivariate analysis in EDA inspects relationships between features and the target, using correlation and interaction plots to guide modeling. A key tool is the correlation heatmap (e.g., with seaborn) to quickly spot linear associations, but remember correlation does not imply causation. Always compare train/test distributions and validate insights after splitting to avoid confirmation bias.",
    "subtopics": [
      "Correlation coefficient",
      "Correlation heatmap",
      "Bivariate relationships",
      "Multivariate interactions",
      "Train-test distribution comparison"
    ],
    "advantages": [
      "Reveals linear relationships between features and target",
      "Identifies potential multicollinearity for model stability",
      "Guides feature selection and engineering",
      "Provides visual intuition for complex interactions"
    ],
    "disadvantages": [
      "Correlation only captures linear relationships",
      "Correlation does not imply causation",
      "Manual exploration can lead to confirmation bias",
      "May not guarantee predictive value in modeling"
    ],
    "bestPractices": [
      "Record hypotheses before exploring to avoid bias",
      "Use plots and summary statistics together",
      "Compare train and test distributions",
      "Validate findings after splitting data"
    ],
    "code": "import seaborn as sns\nimport matplotlib.pyplot as plt\n\n# Assuming df is your DataFrame\ncorr = df.select_dtypes('number').corr()\nsns.heatmap(corr, annot=True)\nplt.show()",
    "keyFormulas": [
      "r = cov(X,Y) / (σ_X σ_Y)"
    ],
    "recallQuestions": [
      {
        "question": "What does the correlation coefficient r measure?",
        "answer": "It measures the strength and direction of the linear relationship between two variables, computed as cov(X,Y) divided by the product of standard deviations."
      },
      {
        "question": "How do you visualize pairwise correlations in a DataFrame?",
        "answer": "Use a heatmap of the correlation matrix, e.g., sns.heatmap(df.select_dtypes('number').corr(), annot=True)."
      },
      {
        "question": "Why should you compare train and test distributions during EDA?",
        "answer": "To ensure the model's performance generalizes and to catch distribution shift before modeling."
      }
    ],
    "id": "eda-using-bivariate-and-multivariate-analysis",
    "name": "EDA using Bivariate and Multivariate Analysis",
    "lectureNum": 21,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "pandas-profiling": {
    "summary": "Pandas Profiling is a tool for automated exploratory data analysis, generating a comprehensive report of distributions, missing values, duplicates, and correlations to guide further investigation. It is used to quickly assess data quality before modeling, but findings must be validated with proper statistical methods.",
    "subtopics": [
      "Automated profiling",
      "Data quality report",
      "Follow-up questions",
      "Distribution comparison between train/test splits"
    ],
    "advantages": [
      "Fast first overview of data distributions and quality issues",
      "Highlights correlations and missing values that need attention",
      "Useful for initial dataset exploration before modeling"
    ],
    "disadvantages": [
      "Automated reports can mislead if correlations are taken as causation",
      "Exploration without hypotheses can lead to confirmation bias",
      "Cannot replace deeper statistical validation"
    ],
    "bestPractices": [
      "Use profiling to generate hypotheses, not conclusions",
      "Compare distributions of train and test splits when possible",
      "Combine plots and summary statistics for a holistic view",
      "Validate findings after data splitting to avoid leakage"
    ],
    "code": "from ydata_profiling import ProfileReport\n\nreport = ProfileReport(df, title='Dataset profile')\nreport.to_notebook_iframe()",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the primary purpose of pandas profiling?",
        "answer": "To quickly generate a comprehensive report of data distributions, missing values, duplicates, and relationships for initial exploration."
      },
      {
        "question": "What caution should be taken when interpreting correlations from a profile report?",
        "answer": "Correlations do not establish causation or guarantee predictive value."
      },
      {
        "question": "Which code snippet generates a profile report from a DataFrame df?",
        "answer": "ProfileReport(df).to_notebook_iframe() from ydata_profiling."
      }
    ],
    "id": "pandas-profiling",
    "name": "Pandas Profiling",
    "lectureNum": 22,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  },
  "what-is-feature-engineering": {
    "summary": "Feature engineering is the manual process of creating, transforming, or splitting raw columns into representations that make underlying patterns easier for a model to learn. It relies on domain knowledge to design features that capture relevant information, but must be done carefully to avoid data leakage and overfitting. The lecture emphasizes building features inside a reproducible pipeline and documenting their meaning and timing.",
    "subtopics": [
      "Feature creation",
      "Feature splitting",
      "Domain knowledge"
    ],
    "advantages": [
      "Helps models learn patterns that are not directly present in raw data",
      "Can significantly improve performance without changing the model",
      "Leverages domain expertise to encode important information"
    ],
    "disadvantages": [
      "Features can leak future information or overfit the training sample",
      "Hand-built rules may break when the data format changes",
      "Time-consuming and requires deep domain knowledge"
    ],
    "bestPractices": [
      "Create features inside a reproducible pipeline",
      "Document the meaning and availability time of every engineered column",
      "Avoid using information that would not be available at prediction time",
      "Validate features carefully to prevent leakage"
    ],
    "code": "df['family_size'] = df['siblings'] + df['parents'] + 1\ndf['name_title'] = df['name'].str.extract(r', ([^.]*)\\.')",
    "keyFormulas": [],
    "recallQuestions": [
      {
        "question": "What is the primary goal of feature engineering?",
        "answer": "To turn raw columns into representations that make the underlying pattern easier for a model to learn."
      },
      {
        "question": "Name two common pitfalls mentioned in the lecture regarding feature engineering.",
        "answer": "Features can leak future information or overfit the training sample, and hand-built rules may break when the data format changes."
      },
      {
        "question": "What are two practical rules for engineering features according to the takeaways?",
        "answer": "Create features inside a reproducible pipeline and document the meaning and availability time of every engineered column."
      }
    ],
    "id": "what-is-feature-engineering",
    "name": "What is Feature Engineering",
    "lectureNum": 23,
    "source": "DeepSeek V4 Flash · lecture notes + YouTube transcript"
  }
};

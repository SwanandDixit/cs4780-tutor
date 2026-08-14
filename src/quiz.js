/**
 * Quiz module for CS 4780 - Machine Learning for Engineers.
 * Contains quiz questions for 3 lectures, each with 15 slides.
 */

const quizData = {
  1: { // Week 1: Linear Models and Loss Functions
    2: [
      {
        question: "In supervised learning, what are we primarily trying to learn from the data?",
        options: [
          "A mapping from inputs (features) to outputs (labels or targets)",
          "Hidden structure in unlabeled data",
          "A policy to maximize cumulative reward",
          "The most compact representation of the input features"
        ],
        correctIndex: 0
      },
      {
        question: "Which of the following defines a supervised learning problem?",
        options: [
          "Data consists only of inputs without corresponding labels",
          "The algorithm learns to predict an output given an input, trained on input-output pairs",
          "The goal is to cluster similar data points together",
          "The model learns by interacting with an environment and receiving feedback"
        ],
        correctIndex: 1
      },
      {
        question: "What is typically required to evaluate the performance of a supervised learning model?",
        options: [
          "A completely unconstrained environment",
          "Only a set of input features to examine their variance",
          "A test set consisting of input-output pairs that the model has not seen during training",
          "A reward function defined by the user"
        ],
        correctIndex: 2
      }
    ],
    3: [
      {
        question: "What is the general form of a linear model for a single input feature x?",
        options: [
          "y = w * x + b",
          "y = x^2 + b",
          "y = exp(w * x)",
          "y = w * sin(x) + b"
        ],
        correctIndex: 0
      },
      {
        question: "In a linear model with multiple features, what does the weight vector represent?",
        options: [
          "The variance of each feature",
          "The importance and direction of influence each feature has on the prediction",
          "The non-linear interactions between features",
          "The probability distribution of the output"
        ],
        correctIndex: 1
      },
      {
        question: "What is the role of the bias term in a linear model?",
        options: [
          "To introduce non-linearity into the model",
          "To scale the features to have zero mean",
          "To allow the model to make non-zero predictions when all input features are zero",
          "To penalize large weights"
        ],
        correctIndex: 2
      }
    ],
    4: [
      {
        question: "How is the squared error loss defined for a single prediction?",
        options: [
          "L(y, y_hat) = |y - y_hat|",
          "L(y, y_hat) = (y - y_hat)^2",
          "L(y, y_hat) = -y * log(y_hat)",
          "L(y, y_hat) = max(0, 1 - y * y_hat)"
        ],
        correctIndex: 1
      },
      {
        question: "Why is squared error commonly used for regression problems?",
        options: [
          "It is completely robust to outliers",
          "It is differentiable everywhere, making it easy to optimize with gradient methods",
          "It naturally outputs probabilities",
          "It completely ignores small errors"
        ],
        correctIndex: 1
      },
      {
        question: "When using Mean Squared Error (MSE), what does taking the mean across the dataset achieve?",
        options: [
          "It ensures the loss is always zero",
          "It makes the loss dependent on the scale of the dataset size",
          "It provides a measure of average performance, independent of the number of training examples",
          "It automatically normalizes the input features"
        ],
        correctIndex: 2
      }
    ],
    5: [
      {
        question: "Why is squared error loss highly sensitive to outliers?",
        options: [
          "Because the error is squared, large differences between predicted and true values incur a disproportionately large penalty",
          "Because it ignores small errors entirely",
          "Because it is not differentiable at zero",
          "Because outliers are usually negative, and squaring makes them positive"
        ],
        correctIndex: 0
      },
      {
        question: "How does a linear regression model optimized with squared error tend to behave in the presence of strong outliers?",
        options: [
          "It ignores the outliers entirely",
          "The learned line is pulled heavily towards the outliers to reduce their massive squared penalty",
          "It automatically switches to a non-linear function",
          "It converges to zero for all weights"
        ],
        correctIndex: 1
      },
      {
        question: "If a dataset has frequent, extreme outliers, what might happen to the Mean Squared Error (MSE)?",
        options: [
          "It will perfectly reflect the error on typical points",
          "It will be dominated by the errors on the outliers",
          "It will become negative",
          "It will force the model to output exact integers"
        ],
        correctIndex: 1
      }
    ],
    6: [
      {
        question: "How is Absolute Error (L1 Loss) defined for a single prediction?",
        options: [
          "L(y, y_hat) = (y - y_hat)^2",
          "L(y, y_hat) = |y - y_hat|",
          "L(y, y_hat) = max(0, 1 - y * y_hat)",
          "L(y, y_hat) = exp(y - y_hat)"
        ],
        correctIndex: 1
      },
      {
        question: "What is the primary advantage of Absolute Error over Squared Error?",
        options: [
          "It is differentiable everywhere",
          "It grows linearly rather than quadratically, making it more robust to outliers",
          "It is strictly convex",
          "It automatically scales features"
        ],
        correctIndex: 1
      },
      {
        question: "What is a mathematical drawback of using Absolute Error for optimization?",
        options: [
          "It penalizes large errors too heavily",
          "It cannot be used for regression",
          "It is not differentiable at zero (y = y_hat)",
          "It only works with binary labels"
        ],
        correctIndex: 2
      }
    ],
    7: [
      {
        question: "Why is squared error generally a poor choice for binary classification problems?",
        options: [
          "It handles outliers too well",
          "It heavily penalizes predictions that are highly confident and correct",
          "It cannot take continuous inputs",
          "It only works when labels are -1 and 1"
        ],
        correctIndex: 1
      },
      {
        question: "What is the primary goal of a classification loss function compared to a regression loss?",
        options: [
          "To fit a line exactly through all data points",
          "To maximize the margin between classes or appropriately penalize incorrect probability distributions",
          "To minimize the absolute difference between input features",
          "To map outputs to unbounded real numbers"
        ],
        correctIndex: 1
      },
      {
        question: "If a model predicts 0.99 for a positive class (label 1), what is a desired property of the classification loss?",
        options: [
          "The loss should be very high",
          "The loss should be exactly zero",
          "The loss should be close to zero, reflecting high confidence in the correct answer",
          "The loss should be negative"
        ],
        correctIndex: 2
      }
    ],
    8: [
      {
        question: "What is the mathematical definition of the standard logistic (sigmoid) function?",
        options: [
          "f(x) = max(0, x)",
          "f(x) = 1 / (1 + exp(-x))",
          "f(x) = exp(x) / sum(exp(x))",
          "f(x) = tanh(x)"
        ],
        correctIndex: 1
      },
      {
        question: "What is the range of the logistic function?",
        options: [
          "[-1, 1]",
          "[0, infinity)",
          "(0, 1)",
          "(-infinity, infinity)"
        ],
        correctIndex: 2
      },
      {
        question: "Why is the logistic function useful for binary classification?",
        options: [
          "It squashes any real-valued number into a valid probability range between 0 and 1",
          "It enforces sparsity in the input features",
          "It returns exact 0 or 1 labels without thresholding",
          "It eliminates the need for gradient descent"
        ],
        correctIndex: 0
      }
    ],
    9: [
      {
        question: "What does the shape of the logistic curve look like?",
        options: [
          "A straight line",
          "A parabola",
          "An S-shaped (sigmoid) curve",
          "A step function"
        ],
        correctIndex: 2
      },
      {
        question: "What happens to the output of the logistic function as the input becomes a very large positive number?",
        options: [
          "It approaches 0",
          "It approaches 1",
          "It grows to infinity",
          "It oscillates"
        ],
        correctIndex: 1
      },
      {
        question: "Where is the logistic function steepest?",
        options: [
          "At input x = 0 (output 0.5)",
          "At input x = infinity",
          "At input x = -infinity",
          "It has a constant slope everywhere"
        ],
        correctIndex: 0
      }
    ],
    10: [
      {
        question: "What is the cross-entropy loss for a single binary classification example with true label y in {0,1} and predicted probability p?",
        options: [
          "L(y, p) = (y - p)^2",
          "L(y, p) = -[y*log(p) + (1-y)*log(1-p)]",
          "L(y, p) = max(0, 1 - y*p)",
          "L(y, p) = |y - p|"
        ],
        correctIndex: 1
      },
      {
        question: "If the true label is 1, how does cross-entropy behave as the predicted probability p approaches 0?",
        options: [
          "The loss goes to zero",
          "The loss remains constant",
          "The loss approaches infinity",
          "The loss becomes negative"
        ],
        correctIndex: 2
      },
      {
        question: "Why do we use the log function in cross-entropy?",
        options: [
          "To measure the absolute difference in probabilities",
          "To heavily penalize confident but wrong predictions, aligning with Maximum Likelihood Estimation",
          "To restrict the output to be exactly 0 or 1",
          "Because it is the only differentiable function"
        ],
        correctIndex: 1
      }
    ],
    11: [
      {
        question: "Comparing squared error and cross-entropy on a classification task, which statement is true?",
        options: [
          "Squared error is generally preferred",
          "Cross-entropy provides stronger gradients when the prediction is very wrong",
          "Squared error heavily penalizes incorrect probabilities",
          "Cross-entropy cannot be differentiated"
        ],
        correctIndex: 1
      },
      {
        question: "If true label y=1 and model predicts p=0.001, why is cross-entropy better than squared error here?",
        options: [
          "Cross-entropy loss will be massive, providing a strong signal to update, while squared error is bounded and its gradient near 0 is small",
          "Cross-entropy will ignore this error",
          "Squared error will give an infinite loss",
          "There is no difference in their behavior"
        ],
        correctIndex: 0
      },
      {
        question: "When true y=1, and prediction goes from 0.9 to 0.99, what happens?",
        options: [
          "Both losses increase",
          "Both losses decrease, but squared error penalizes 0.99 more if the target is 1",
          "Both losses decrease, and they encourage the model to push probabilities closer to 1 without heavily penalizing 'over-confidence'",
          "Cross-entropy loss increases"
        ],
        correctIndex: 2
      }
    ],
    12: [
      {
        question: "What is the closed-form (analytical) solution for ordinary least squares linear regression?",
        options: [
          "w = (X^T X)^{-1} X^T y",
          "w = X X^T y",
          "w = (X X^T)^{-1} X y",
          "w = (X^T y)^{-1} X"
        ],
        correctIndex: 0
      },
      {
        question: "What does the matrix X represent in the normal equations?",
        options: [
          "The target labels",
          "The covariance matrix",
          "The design matrix, where each row is a training example and columns are features",
          "The weight vector"
        ],
        correctIndex: 2
      },
      {
        question: "Why is it notable that linear regression has a closed-form solution?",
        options: [
          "It means we must use gradient descent to solve it",
          "It implies the solution can be computed directly using matrix operations without iterative optimization",
          "It means the model can perfectly fit any non-linear data",
          "It implies the loss function is non-convex"
        ],
        correctIndex: 1
      }
    ],
    13: [
      {
        question: "When might the closed-form solution for linear regression fail or become computationally infeasible?",
        options: [
          "When the number of features is very small",
          "When the matrix (X^T X) is not invertible, or when the number of features/examples is too large to invert it efficiently",
          "When the data is linearly separable",
          "When the learning rate is too high"
        ],
        correctIndex: 1
      },
      {
        question: "What is a common reason for (X^T X) to be non-invertible (singular)?",
        options: [
          "When there are fewer examples than features, or when some features are perfectly collinear",
          "When the targets y are all positive",
          "When the bias term is included",
          "When the dataset is too large"
        ],
        correctIndex: 0
      },
      {
        question: "What is the time complexity of inverting an n x n matrix, making the closed-form solution slow for high-dimensional data?",
        options: [
          "O(n)",
          "O(n log n)",
          "Approximately O(n^3)",
          "O(2^n)"
        ],
        correctIndex: 2
      }
    ],
    14: [
      {
        question: "What is feature scaling (e.g., standardization)?",
        options: [
          "Removing features that have high variance",
          "Transforming features so they have a similar scale, often zero mean and unit variance",
          "Multiplying all features by zero",
          "Squaring all input features"
        ],
        correctIndex: 1
      },
      {
        question: "Why is feature scaling important when using gradient descent?",
        options: [
          "It prevents the loss function from becoming non-convex",
          "It changes the global minimum of the loss landscape",
          "It creates a more symmetric loss landscape (contour lines closer to circles), allowing gradient descent to converge faster",
          "It is required to compute the closed-form solution"
        ],
        correctIndex: 2
      },
      {
        question: "Which of the following is a common method for feature scaling?",
        options: [
          "Adding a random constant to each feature",
          "Taking the logarithm of negative features",
          "Min-Max scaling (normalization) to map values into [0, 1]",
          "Converting all features to categorical variables"
        ],
        correctIndex: 2
      }
    ]
  },
  2: { // Week 2: Gradient Descent and Backpropagation
    2: [
      {
        question: "How can gradient descent be summarized in one sentence?",
        options: [
          "Iteratively adjust parameters in the direction of the steepest decrease of the loss function.",
          "Find the exact global minimum by setting the derivative to zero.",
          "Randomly guess weights until the loss is zero.",
          "Transform features into a higher dimension to find a linear separator."
        ],
        correctIndex: 0
      },
      {
        question: "What does the gradient of the loss function represent?",
        options: [
          "The minimum value of the loss",
          "The vector of partial derivatives, pointing in the direction of steepest ascent of the loss",
          "The magnitude of the weights",
          "The total error on the validation set"
        ],
        correctIndex: 1
      },
      {
        question: "Why do we move in the negative direction of the gradient?",
        options: [
          "To increase the loss as much as possible",
          "Because the gradient points towards the steepest ascent, so moving opposite to it decreases the loss most rapidly",
          "To ensure the weights remain positive",
          "Because moving in the positive direction causes numerical instability"
        ],
        correctIndex: 1
      }
    ],
    3: [
      {
        question: "What is the standard parameter update rule in gradient descent?",
        options: [
          "w_new = w_old + learning_rate * gradient",
          "w_new = w_old - learning_rate * gradient",
          "w_new = w_old * gradient",
          "w_new = gradient / learning_rate"
        ],
        correctIndex: 1
      },
      {
        question: "In the update rule, what role does the learning rate play?",
        options: [
          "It determines the size of the step taken in the parameter space",
          "It calculates the gradient",
          "It normalizes the input data",
          "It defines the number of iterations"
        ],
        correctIndex: 0
      },
      {
        question: "If the gradient is exactly zero at a particular point, what happens during the update?",
        options: [
          "The parameters are set to zero",
          "The learning rate is increased automatically",
          "The parameters do not change, indicating a critical point (like a minimum) has been reached",
          "The model crashes"
        ],
        correctIndex: 2
      }
    ],
    4: [
      {
        question: "What typically happens if the learning rate is chosen to be too large?",
        options: [
          "The model converges perfectly but very slowly",
          "The loss may oscillate or diverge (shoot up to infinity)",
          "The gradients become exactly zero immediately",
          "The model perfectly memorizes the training data"
        ],
        correctIndex: 1
      },
      {
        question: "What typically happens if the learning rate is too small?",
        options: [
          "The optimization process will be extremely slow, taking many iterations to converge",
          "The loss will diverge",
          "The model will overfit heavily",
          "The closed-form solution is triggered"
        ],
        correctIndex: 0
      },
      {
        question: "How is a 'good' learning rate often identified in practice?",
        options: [
          "By always setting it to 1.0",
          "By finding the closed-form solution",
          "Through hyperparameter tuning, monitoring the loss curve during training",
          "By using the inverse of the number of training examples"
        ],
        correctIndex: 2
      }
    ],
    5: [
      {
        question: "What is the difference between Batch Gradient Descent and Stochastic Gradient Descent (SGD)?",
        options: [
          "Batch uses a single example, SGD uses the whole dataset",
          "Batch uses the entire dataset to compute the gradient, SGD uses a single randomly chosen example per step",
          "Batch updates weights once, SGD updates them randomly",
          "There is no difference; they are synonyms"
        ],
        correctIndex: 1
      },
      {
        question: "What is a mini-batch gradient descent?",
        options: [
          "It uses a subset (batch) of the data for each gradient update, balancing computational efficiency and variance of the gradient estimate",
          "It uses exactly two examples per update",
          "It reduces the learning rate in small steps",
          "It trains small neural networks only"
        ],
        correctIndex: 0
      },
      {
        question: "Why is mini-batch often preferred over full Batch Gradient Descent in deep learning?",
        options: [
          "Because full batch is completely stochastic",
          "Because full batch cannot compute accurate gradients",
          "Because datasets are too large to fit in memory, and mini-batches allow frequent, hardware-efficient updates",
          "Because mini-batches guarantee finding the global minimum in non-convex problems"
        ],
        correctIndex: 2
      }
    ],
    6: [
      {
        question: "Why do we need the chain rule in neural networks?",
        options: [
          "To compute the loss function itself",
          "Because neural networks are compositions of functions, and the chain rule allows us to compute derivatives of composed functions",
          "To prevent overfitting",
          "To link the input layer directly to the output layer"
        ],
        correctIndex: 1
      },
      {
        question: "In calculus, if y = f(u) and u = g(x), what is dy/dx according to the chain rule?",
        options: [
          "dy/du + du/dx",
          "(dy/du) * (du/dx)",
          "f'(x) * g'(x)",
          "dy/dx * du/dy"
        ],
        correctIndex: 1
      },
      {
        question: "How does backpropagation relate to the chain rule?",
        options: [
          "Backpropagation is an alternative to the chain rule",
          "Backpropagation is simply the systematic application of the chain rule to compute gradients efficiently in a computational graph",
          "Backpropagation uses the product rule instead",
          "The chain rule is only used in the forward pass"
        ],
        correctIndex: 1
      }
    ],
    7: [
      {
        question: "What defines a simple two-layer feedforward neural network?",
        options: [
          "An input layer, one hidden layer, and an output layer",
          "Two hidden layers only",
          "Two inputs mapped directly to one output",
          "A network with two loss functions"
        ],
        correctIndex: 0
      },
      {
        question: "Why must a non-linear activation function be used in the hidden layer of a neural network?",
        options: [
          "To ensure the gradients are linear",
          "Without it, multiple linear layers collapse into a single linear transformation, offering no gain in representational power",
          "To output probabilities",
          "To prevent the weights from becoming negative"
        ],
        correctIndex: 1
      },
      {
        question: "In a two-layer network, what do the weights in the first layer effectively learn?",
        options: [
          "The final class probabilities",
          "The loss value",
          "Intermediate representations or features from the raw inputs",
          "The learning rate"
        ],
        correctIndex: 2
      }
    ],
    8: [
      {
        question: "During the backward pass (backpropagation), in what order are gradients computed?",
        options: [
          "From the input layer towards the output layer",
          "From the output layer backwards to the input layer",
          "Randomly across all layers simultaneously",
          "Only in the hidden layers"
        ],
        correctIndex: 1
      },
      {
        question: "What intermediate quantities are often cached during the forward pass to speed up the backward pass?",
        options: [
          "The raw inputs and pre-activation values at each layer",
          "The final loss only",
          "The learning rates for each epoch",
          "Random noise matrices"
        ],
        correctIndex: 0
      },
      {
        question: "What is the 'local gradient' in the context of backpropagation?",
        options: [
          "The derivative of a specific operation with respect to its immediate inputs, ignoring the rest of the network",
          "The gradient of the loss with respect to the final output",
          "The gradient evaluated on a local minimum",
          "The sum of all weights in a layer"
        ],
        correctIndex: 0
      }
    ],
    9: [
      {
        question: "What is the vanishing gradient problem?",
        options: [
          "When gradients become overwhelmingly large, causing numerical overflow",
          "When gradients computed via the chain rule become exponentially small as they propagate backwards, halting learning in early layers",
          "When the loss function vanishes to exactly zero",
          "When the input data contains missing values"
        ],
        correctIndex: 1
      },
      {
        question: "Which activation function is highly susceptible to the vanishing gradient problem in deep networks?",
        options: [
          "ReLU",
          "Leaky ReLU",
          "Sigmoid (Logistic)",
          "Linear"
        ],
        correctIndex: 2
      },
      {
        question: "Why does the sigmoid function contribute to vanishing gradients?",
        options: [
          "Its derivative has a maximum value of 0.25, so multiplying many such derivatives in deep networks shrinks the gradient toward zero",
          "Its output is always negative",
          "It is completely non-differentiable",
          "It ignores the chain rule"
        ],
        correctIndex: 0
      }
    ],
    10: [
      {
        question: "How does the magnitude of the gradient typically change as you move from the output layer to the input layer in a deep network suffering from vanishing gradients?",
        options: [
          "It increases exponentially",
          "It remains perfectly constant",
          "It decreases, often exponentially",
          "It oscillates between positive and negative infinity"
        ],
        correctIndex: 2
      },
      {
        question: "If a network has vanishing gradients, what happens to the weights in the layers closest to the input?",
        options: [
          "They update very rapidly",
          "They barely update at all, meaning those layers fail to learn useful representations",
          "They are automatically pruned",
          "They become exactly zero instantly"
        ],
        correctIndex: 1
      },
      {
        question: "What visual characteristic of a gradient magnitude plot indicates vanishing gradients?",
        options: [
          "Gradient norms for early layers are near zero, while later layers have noticeable gradients",
          "All layers have massive gradient norms",
          "Gradient norms alternate between 0 and 100",
          "The plot is a perfectly flat line at 1.0"
        ],
        correctIndex: 0
      }
    ],
    11: [
      {
        question: "What is the mathematical definition of the ReLU (Rectified Linear Unit) activation function?",
        options: [
          "f(x) = 1 / (1 + exp(-x))",
          "f(x) = max(0, x)",
          "f(x) = tanh(x)",
          "f(x) = x"
        ],
        correctIndex: 1
      },
      {
        question: "Why does ReLU help mitigate the vanishing gradient problem?",
        options: [
          "Because its derivative is 1 for all positive inputs, preventing the gradient from shrinking during backpropagation",
          "Because it outputs negative numbers",
          "Because it has a smooth, non-linear curve everywhere",
          "Because it bounds the output between 0 and 1"
        ],
        correctIndex: 0
      },
      {
        question: "What is a potential drawback of standard ReLU?",
        options: [
          "It is computationally expensive to calculate",
          "The 'dying ReLU' problem, where neurons that output zero have a zero gradient and may never recover",
          "It causes the exploding gradient problem in shallow networks",
          "It is not compatible with backpropagation"
        ],
        correctIndex: 1
      }
    ],
    12: [
      {
        question: "What is the main idea behind using Momentum in gradient descent?",
        options: [
          "To randomly shuffle the training data",
          "To accumulate a moving average of past gradients to smooth out updates and accelerate convergence",
          "To reduce the learning rate linearly over time",
          "To apply L2 regularization"
        ],
        correctIndex: 1
      },
      {
        question: "How does momentum help navigate narrow ravines in the loss landscape?",
        options: [
          "It dampens oscillations across the ravine while accumulating velocity along the bottom of the ravine",
          "It completely ignores the gradient",
          "It restarts the optimization if it detects a ravine",
          "It automatically switches to a second-order optimizer"
        ],
        correctIndex: 0
      },
      {
        question: "In the momentum update formula, v = mu * v + learning_rate * gradient, what is mu?",
        options: [
          "The learning rate decay factor",
          "The friction or momentum coefficient (often set around 0.9)",
          "The bias term",
          "The L1 penalty"
        ],
        correctIndex: 1
      }
    ],
    13: [
      {
        question: "What does the Adam optimizer combine?",
        options: [
          "Batch gradient descent and random search",
          "Ideas from Momentum (moving average of gradients) and RMSprop (moving average of squared gradients)",
          "L1 and L2 regularization",
          "Decision trees and neural networks"
        ],
        correctIndex: 1
      },
      {
        question: "Why is Adam generally popular in deep learning?",
        options: [
          "It calculates the exact Hessian matrix",
          "It adapts learning rates individually for each parameter and requires relatively little hyperparameter tuning",
          "It guarantees finding the global minimum",
          "It requires zero memory overhead compared to plain SGD"
        ],
        correctIndex: 1
      },
      {
        question: "What do the beta parameters (e.g., beta1, beta2) control in Adam?",
        options: [
          "The number of epochs",
          "The decay rates of the moving averages for the first and second moments of the gradients",
          "The batch size",
          "The depth of the neural network"
        ],
        correctIndex: 1
      }
    ],
    14: [
      {
        question: "If your training loss stays completely flat from the very first epoch, what is a likely culprit?",
        options: [
          "The learning rate is far too high or too low, or there is a bug in the code (e.g., disconnected gradients)",
          "The model is overfitting perfectly",
          "You are using L2 instead of L1 regularization",
          "The validation set is too small"
        ],
        correctIndex: 0
      },
      {
        question: "If your training loss frequently spikes or shows severe oscillations, what might be wrong?",
        options: [
          "The learning rate is too small",
          "The learning rate is too high",
          "The batch size is too large",
          "The model has too few parameters"
        ],
        correctIndex: 1
      },
      {
        question: "What is a good sanity check before running a long training job?",
        options: [
          "Ensure the model can perfectly overfit (achieve near-zero loss) on a tiny subset (e.g., 5 examples) of the data",
          "Train for 1000 epochs on the test set",
          "Set the learning rate to 10.0",
          "Disable all non-linearities"
        ],
        correctIndex: 0
      }
    ]
  },
  3: { // Week 3: Regularization and Generalization
    2: [
      {
        question: "In machine learning, what is the ultimate problem we are trying to solve?",
        options: [
          "Memorizing the training data perfectly",
          "Minimizing the training loss to exactly zero",
          "Generalization: building a model that performs well on unseen, future data",
          "Finding the most complex mathematical function possible"
        ],
        correctIndex: 2
      },
      {
        question: "Why is simply minimizing the training error not enough?",
        options: [
          "Because training error cannot be computed",
          "Because a model can minimize training error by memorizing noise, failing to learn the true underlying pattern",
          "Because training sets are usually too small to compute a gradient",
          "Because the training error is always higher than the test error"
        ],
        correctIndex: 1
      },
      {
        question: "What does 'generalization gap' refer to?",
        options: [
          "The difference in performance between linear and non-linear models",
          "The time taken to train vs. test",
          "The difference between the expected error on new data (test error) and the error on the training data",
          "The distance between features in the dataset"
        ],
        correctIndex: 2
      }
    ],
    3: [
      {
        question: "What characterizes an overfitted model?",
        options: [
          "It has high error on both training and test data",
          "It has low error on training data but high error on unseen test data",
          "It is too simple to capture the patterns in the data",
          "It uses too few features"
        ],
        correctIndex: 1
      },
      {
        question: "Which of the following makes overfitting more likely?",
        options: [
          "Having a very large amount of training data",
          "Using a very simple model with few parameters",
          "Having a highly complex model (many parameters) relative to the amount of training data",
          "Applying strong regularization"
        ],
        correctIndex: 2
      },
      {
        question: "What is the opposite of overfitting (when the model is too simple)?",
        options: [
          "Underfitting",
          "Hyper-fitting",
          "Generalization",
          "Regularization"
        ],
        correctIndex: 0
      }
    ],
    4: [
      {
        question: "On a typical training curve showing loss vs. epochs, what happens to the training loss over time?",
        options: [
          "It goes up, then down",
          "It generally continues to decrease or plateau as training progresses",
          "It rapidly increases",
          "It perfectly matches the validation loss at all times"
        ],
        correctIndex: 1
      },
      {
        question: "On the same curve, what often happens to the validation loss when overfitting begins?",
        options: [
          "It drops to zero",
          "It continues decreasing parallel to training loss",
          "It stops decreasing and begins to increase, diverging from the training loss",
          "It becomes exactly equal to the training loss"
        ],
        correctIndex: 2
      },
      {
        question: "What defines the 'sweet spot' on a characteristic training curve?",
        options: [
          "The very first epoch",
          "The epoch where training loss is lowest",
          "The point right before the validation loss starts to increase",
          "The point where both losses are highest"
        ],
        correctIndex: 2
      }
    ],
    5: [
      {
        question: "In the bias-variance decomposition, what does 'bias' refer to?",
        options: [
          "The error introduced by approximating a real-world problem with a simplified model",
          "The model's sensitivity to small fluctuations in the training set",
          "The irreducible noise in the data",
          "The bias term (y-intercept) in linear regression"
        ],
        correctIndex: 0
      },
      {
        question: "What does 'variance' refer to in this context?",
        options: [
          "The error caused by a model being too simple",
          "How much the model's predictions would vary if trained on different training sets from the same distribution",
          "The variance of the input features",
          "The true label's variance"
        ],
        correctIndex: 1
      },
      {
        question: "How do model complexity, bias, and variance generally relate?",
        options: [
          "High complexity means high bias and low variance",
          "High complexity means low bias and high variance",
          "Low complexity means low bias and low variance",
          "They are unrelated"
        ],
        correctIndex: 1
      }
    ],
    6: [
      {
        question: "How does L2 Regularization (Ridge Regression) modify the standard loss function?",
        options: [
          "By subtracting the weights from the inputs",
          "By adding a penalty term proportional to the sum of the absolute values of the weights",
          "By adding a penalty term proportional to the sum of the squared weights",
          "By taking the logarithm of the weights"
        ],
        correctIndex: 2
      },
      {
        question: "What effect does L2 regularization have on the learned weights?",
        options: [
          "It forces many weights to be exactly zero",
          "It encourages the weights to be small and distributed, penalizing single large weights heavily",
          "It forces all weights to be exactly equal",
          "It encourages weights to become infinitely large"
        ],
        correctIndex: 1
      },
      {
        question: "In L2 regularization, what is the role of the hyperparameter lambda?",
        options: [
          "It sets the learning rate",
          "It determines the strength of the penalty; higher lambda means stronger regularization",
          "It determines the number of layers in the network",
          "It is the batch size"
        ],
        correctIndex: 1
      }
    ],
    7: [
      {
        question: "How does L1 Regularization (Lasso) modify the loss function?",
        options: [
          "By adding a penalty proportional to the sum of the absolute values of the weights",
          "By adding a penalty proportional to the sum of the squared weights",
          "By maximizing the weights",
          "By setting random weights to zero"
        ],
        correctIndex: 0
      },
      {
        question: "What is a distinguishing characteristic of models trained with L1 regularization?",
        options: [
          "They always have higher accuracy than L2",
          "They tend to produce sparse weight vectors (many weights are exactly zero)",
          "They require no hyperparameter tuning",
          "They cannot be used for regression"
        ],
        correctIndex: 1
      },
      {
        question: "Why might one choose L1 over L2 regularization?",
        options: [
          "Because it is easier to compute the derivative",
          "When implicit feature selection is desired, discarding irrelevant features by setting their weights to zero",
          "When you want all weights to be non-zero",
          "L1 is always strictly better than L2"
        ],
        correctIndex: 1
      }
    ],
    8: [
      {
        question: "Geometrically, why does L1 regularization tend to produce exact zeros?",
        options: [
          "The L1 penalty constraint region is a diamond (or hyper-octahedron) with sharp corners on the axes, making it highly likely for the loss contours to hit a corner",
          "The L1 penalty region is a circle, which easily aligns with the axes",
          "Because the derivative of L1 is always zero",
          "It explicitly checks for small numbers and rounds them down"
        ],
        correctIndex: 0
      },
      {
        question: "Geometrically, what does the L2 penalty constraint region look like in 2D?",
        options: [
          "A square",
          "A diamond",
          "A circle",
          "A cross"
        ],
        correctIndex: 2
      },
      {
        question: "Why do the loss contours rarely hit the L2 constraint on an axis?",
        options: [
          "Because the L2 circle has no sharp corners, so the intersection point is usually somewhere off the axes (non-zero weights)",
          "Because L2 circles are too small",
          "Because loss contours are also circles",
          "Because L2 only works in 1D"
        ],
        correctIndex: 0
      }
    ],
    9: [
      {
        question: "What is Dropout?",
        options: [
          "A technique where you drop training examples that have high error",
          "A regularization technique where randomly selected neurons are temporarily ignored (dropped) during training",
          "A method for dropping layers with vanishing gradients",
          "Stopping the training process completely"
        ],
        correctIndex: 1
      },
      {
        question: "How does Dropout prevent overfitting?",
        options: [
          "By reducing the amount of training data",
          "By explicitly adding an L2 penalty to the loss function",
          "By preventing complex co-adaptations between neurons, forcing the network to learn robust features",
          "By increasing the learning rate"
        ],
        correctIndex: 2
      },
      {
        question: "What must be done differently during inference (testing) when a model was trained with Dropout?",
        options: [
          "Dropout is still applied exactly as in training",
          "Dropout is turned off, and the weights (or outputs) are scaled by the dropout probability to account for all neurons being active",
          "The model must be re-trained without Dropout",
          "All biases are set to zero"
        ],
        correctIndex: 1
      }
    ],
    10: [
      {
        question: "What is the concept of Early Stopping?",
        options: [
          "Stopping training immediately if the loss is non-zero",
          "Halting the training process when performance on a validation set stops improving, even if training loss is still decreasing",
          "Stopping the forward pass halfway through the network",
          "Interrupting gradient descent after 10 epochs regardless of performance"
        ],
        correctIndex: 1
      },
      {
        question: "Why does early stopping act as a regularizer?",
        options: [
          "It explicitly penalizes large weights",
          "It restricts the model from fully exploring the parameter space and memorizing the training data, capturing the weights at their best generalized state",
          "It randomly zeroes out activations",
          "It adds noise to the input data"
        ],
        correctIndex: 1
      },
      {
        question: "What is a 'patience' parameter in early stopping?",
        options: [
          "The number of epochs to wait for validation improvement before actually stopping, to avoid stopping on a temporary bump",
          "The amount of time the user waits for the code to compile",
          "The learning rate decay speed",
          "The minimum size of the validation set"
        ],
        correctIndex: 0
      }
    ],
    11: [
      {
        question: "Why do we typically split data into Train, Validation, and Test sets?",
        options: [
          "To make the dataset smaller and faster to process",
          "To train on all of them sequentially",
          "Train to fit the model, Validation to tune hyperparameters, Test to provide an unbiased estimate of final performance",
          "Because the law requires it"
        ],
        correctIndex: 2
      },
      {
        question: "What happens if you use the Test set to tune hyperparameters?",
        options: [
          "You guarantee the best possible final model",
          "You leak information from the test set into the model, leading to an overly optimistic and biased estimate of true performance",
          "The model will train faster",
          "It has no impact on generalization"
        ],
        correctIndex: 1
      },
      {
        question: "How should the test set be treated during the development process?",
        options: [
          "It should be checked after every epoch",
          "It should be used to choose between L1 and L2 regularization",
          "It should be locked away and evaluated only once (or very rarely) at the very end of the project",
          "It should be merged with the training set"
        ],
        correctIndex: 2
      }
    ],
    12: [
      {
        question: "What is k-fold Cross-Validation?",
        options: [
          "Testing the model on k completely different datasets",
          "Dividing data into k subsets, training on k-1 subsets and evaluating on the remaining one, rotating this k times",
          "Training k different models and averaging their weights",
          "Multiplying the dataset size by k"
        ],
        correctIndex: 1
      },
      {
        question: "When is cross-validation most useful compared to a simple train/val split?",
        options: [
          "When dealing with massive datasets where compute is cheap",
          "When the dataset is small, maximizing both the data used for training and the reliability of the validation estimate",
          "When training a massive deep learning model that takes weeks to train",
          "When the data is sequentially ordered like time-series"
        ],
        correctIndex: 1
      },
      {
        question: "What is the final performance estimate in k-fold cross validation?",
        options: [
          "The maximum accuracy achieved among the k folds",
          "The minimum accuracy achieved among the k folds",
          "The average of the validation metrics across all k folds",
          "The performance of the model on a separate test set"
        ],
        correctIndex: 2
      }
    ],
    13: [
      {
        question: "What is data augmentation?",
        options: [
          "Artificially expanding the training dataset by creating modified, realistic versions of existing data (e.g., flipping an image)",
          "Downloading more data from the internet",
          "Increasing the number of parameters in the model",
          "Using a larger batch size"
        ],
        correctIndex: 0
      },
      {
        question: "Why is data augmentation considered a form of regularization?",
        options: [
          "It directly modifies the loss function formula",
          "It provides more diverse training examples, making it harder for the model to memorize specific inputs and improving generalization",
          "It reduces the size of the dataset",
          "It automatically tunes hyperparameters"
        ],
        correctIndex: 1
      },
      {
        question: "Which of the following is a valid data augmentation technique for image classification?",
        options: [
          "Replacing the image with plain black pixels",
          "Changing the label of the image randomly",
          "Applying a slight random rotation or crop",
          "Sorting the pixels by intensity"
        ],
        correctIndex: 2
      }
    ],
    14: [
      {
        question: "When choosing between regularization techniques, what is generally the best approach?",
        options: [
          "Always use only L1 regularization",
          "They are often complementary; practitioners frequently combine L2 regularization, dropout, and data augmentation",
          "Never use more than one technique at a time",
          "Regularization is rarely needed in modern deep learning"
        ],
        correctIndex: 1
      },
      {
        question: "If a model is underfitting the training data, which of the following is a BAD idea?",
        options: [
          "Increasing model capacity (e.g., more layers)",
          "Training for more epochs",
          "Increasing the strength of L2 regularization or Dropout",
          "Adding more complex features"
        ],
        correctIndex: 2
      },
      {
        question: "If you have a small dataset, what is typically a crucial technique to use?",
        options: [
          "A massive model with billions of parameters",
          "Data augmentation and potentially cross-validation to get reliable estimates",
          "Using batch gradient descent without any regularization",
          "Removing the validation set entirely"
        ],
        correctIndex: 1
      }
    ]
  }
};

/**
 * Retrieves the quiz questions for a specific slide.
 * 
 * @param {number|string} week - The lecture week (1, 2, or 3).
 * @param {number|string} slideNumber - The slide number (1 to 15).
 * @returns {Array<{question: string, options: string[], correctIndex: number}>|null} 
 *          An array of 3 questions, or null if no quiz exists for that slide.
 */
export function getQuizForSlide(week, slideNumber) {
  if (quizData[week] && quizData[week][slideNumber]) {
    return quizData[week][slideNumber];
  }
  return null;
}

/**
 * Scores a user's quiz answers.
 * 
 * @param {number[]} answers - An array of selected option indices.
 * @param {Array<{question: string, options: string[], correctIndex: number}>} questions - The questions array.
 * @returns {{score: number, total: number, level: string}} The score result.
 */
export function scoreQuiz(answers, questions) {
  let score = 0;
  const total = questions.length;
  
  for (let i = 0; i < total; i++) {
    if (answers[i] === questions[i].correctIndex) {
      score++;
    }
  }
  
  let level = 'red';
  if (score === total && total > 0) {
    level = 'green';
  } else if (score === total - 1 && total > 0) {
    level = 'yellow';
  }
  
  return { score, total, level };
}

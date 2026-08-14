/**
 * Adaptive learning responses for ML platform.
 * Provides tailored explanations based on a student's quiz performance.
 * 
 * @module adaptive
 */

/**
 * Represents the structure of an adaptive response.
 * @typedef {Object} AdaptiveResponse
 * @property {string} title - A short heading for the response.
 * @property {string} content - HTML formatted explanation text.
 * @property {string} [followUp] - Optional follow-up question for deeper thinking.
 */

const responses = {
  // Week 1: Linear Models and Loss Functions
  1: [
    {
      range: [2, 4], // Supervised learning, linear model, squared error
      green: {
        title: "Great job on Linear Models!",
        content: "<p>You've got a solid grasp of how linear models use feature weights to predict a continuous target. You also understand that squared error heavily penalizes large mistakes, which is a crucial concept.</p><p>Remember: the model simply learns a line (or hyperplane) of best fit by minimizing this squared error.</p>"
      },
      yellow: {
        title: "Good effort! Let's review Linear Models.",
        content: "<p>A linear model just multiplies each input feature by a weight and adds them up to make a prediction. Squared error is a way to measure how wrong the predictions are by taking the difference and squaring it.</p><p><strong>Example:</strong> Imagine predicting house prices based on square footage. The model tries to draw a straight line through the data points that minimizes the squared distance from the points to the line.</p>",
        followUp: "Why do we square the error instead of just taking the absolute difference?"
      },
      red: {
        title: "Let's break down Linear Models step-by-step.",
        content: "<p>Think of a linear model like a recipe. If you want to bake a cake, you need specific amounts of flour, sugar, and eggs. The model figures out exactly how much of each ingredient (the \"weights\") to use to get the best result.</p><p>To know if our recipe is good, we need to measure our mistakes. We take the difference between our prediction and the truth, and square it. Squaring ensures negative and positive mistakes don't cancel each other out, and it makes huge mistakes look really bad, so the model tries hard to avoid them.</p>",
        followUp: "If a house is actually $100k, and we predict $90k, what is the squared error?"
      }
    },
    {
      range: [5, 6], // Outlier sensitivity, absolute error
      green: {
        title: "Nailed the Loss Functions!",
        content: "<p>Spot on! You correctly identified how squared error is highly sensitive to outliers, while absolute error (L1 loss) is much more robust. Choosing the right loss function is half the battle in machine learning.</p>"
      },
      yellow: {
        title: "Almost there! Let's talk about Outliers.",
        content: "<p>Because squared error squares the mistakes, a single huge mistake (an outlier) will pull the model's line strongly towards it. Absolute error just takes the absolute difference, so it doesn't overreact to those crazy data points.</p><p><strong>Example:</strong> If one house in your dataset sold for $100 million due to a typo, squared error would ruin your whole model trying to fit it. Absolute error would largely ignore it.</p>",
        followUp: "When might you actually want your model to be sensitive to outliers?"
      },
      red: {
        title: "Let's simplify Loss Functions and Outliers.",
        content: "<p>Imagine you're trying to find the average height of people in a room, but one person is standing on a ladder. That person is an \"outlier.\"</p><ul><li><strong>Squared Error:</strong> Panics about the person on the ladder and skews the average way up.</li><li><strong>Absolute Error:</strong> Stays calm, treats everyone's distance from the average equally, and gives a more normal result.</li></ul><p>We use absolute error when we know our data might have some crazy, incorrect values that we want to ignore.</p>",
        followUp: "Which loss function would you use to predict the arrival time of a pizza delivery, where a very late delivery is unacceptable?"
      }
    },
    {
      range: [7, 10], // Classification loss, logistic function, cross-entropy
      green: {
        title: "Excellent work on Classification!",
        content: "<p>Perfect understanding of how we transition from regression to classification. Squashing the output through a logistic function to get probabilities, and then using cross-entropy to measure the loss, is the foundation of modern classifiers.</p>"
      },
      yellow: {
        title: "Keep it up! Reviewing Logistic Regression.",
        content: "<p>We can't use standard linear regression for classification because it outputs numbers from negative infinity to positive infinity, but we need probabilities between 0 and 1. The logistic function 'squashes' the output into that 0-to-1 range.</p><p><strong>Example:</strong> Predicting if an email is spam. The linear part might output a score of 4.5. The logistic curve turns that into a 99% probability of being spam.</p>",
        followUp: "Why do we use cross-entropy loss instead of squared error for probabilities?"
      },
      red: {
        title: "Classification basics: Step-by-step.",
        content: "<p>Imagine a light switch that isn't just on or off, but can be anywhere in between. We want to predict the chance it's \"on\" (1) or \"off\" (0).</p><p>A regular linear model draws a straight line that goes up forever, which doesn't make sense for probabilities. So, we bend the ends of the line to create an \"S\" shape (the logistic curve). Now, no matter what number the model spits out, it gets squashed into a neat percentage between 0% and 100%.</p>",
        followUp: "If the logistic function outputs 0.8, what does that mean in a classification problem?"
      }
    },
    {
      range: [11, 14], // Closed-form solution, scaling
      green: {
        title: "Optimization Master!",
        content: "<p>You clearly understand the trade-offs of the closed-form solution (Normal Equation). It's great for small datasets but computationally prohibitive for large matrices, making gradient descent necessary. Good job remembering feature scaling too!</p>"
      },
      yellow: {
        title: "Good job! A quick note on Optimization.",
        content: "<p>The closed-form solution is a math formula that jumps straight to the exact best weights instantly. However, if you have lots of features (columns in your data), the math requires inverting a massive matrix, which takes computers way too long to do.</p><p><strong>Example:</strong> It's like solving a maze by looking at it from above versus walking through it. From above is faster, unless the maze is the size of a continent, in which case just walking it (Gradient Descent) is more practical.</p>",
        followUp: "Why does feature scaling help Gradient Descent but isn't required for the closed-form solution?"
      },
      red: {
        title: "Let's review how we find the Best Model.",
        content: "<p>There are two ways to find the best settings for our model:</p><ol><li><strong>The Math Shortcut (Closed-form):</strong> A magic formula that gives the exact answer. But, it completely breaks down and crashes your computer if you have too much data.</li><li><strong>Walking Downhill (Gradient Descent):</strong> Taking small steps until we reach the bottom of the error curve. It works no matter how big the data is.</li></ol><p>We also scale our features (like turning feet and inches into the same scale) so our steps downhill don't go wildly off course.</p>",
        followUp: "If you have a dataset with 1 million features, which method should you use?"
      }
    }
  ],
  // Week 2: Gradient Descent and Backpropagation
  2: [
    {
      range: [2, 5], // Gradient descent, learning rate, batching
      green: {
        title: "Gradient Descent Guru!",
        content: "<p>Awesome. You know exactly how gradient descent navigates the loss landscape. Understanding the trade-offs between full batch, stochastic (SGD), and mini-batch, along with the critical importance of the learning rate, sets you up perfectly for neural networks.</p>"
      },
      yellow: {
        title: "Getting there! Reviewing Gradient Descent.",
        content: "<p>Gradient descent finds the minimum error by calculating the slope (gradient) of the error curve and taking a step downhill. The learning rate is the size of that step. Mini-batch strikes a balance between taking fast, noisy steps (SGD) and slow, perfect steps (Full Batch).</p><p><strong>Example:</strong> Imagine walking down a foggy mountain. The gradient tells you which way is steepest. The learning rate is how big a step you take. If the step is too big, you might step over the valley entirely!</p>",
        followUp: "What happens if your learning rate is set too high?"
      },
      red: {
        title: "Gradient Descent: The Basics.",
        content: "<p>Imagine you are blindfolded at the top of a hill and need to get to the very bottom. How do you do it?</p><p>You feel the ground with your foot to find which direction slopes downward (the <strong>gradient</strong>). Then, you take a step in that direction. You keep doing this until the ground is flat. The size of the step you take is the <strong>learning rate</strong>.</p><p>If you take tiny baby steps, it takes forever. If you take giant leaps, you might accidentally jump to the next hill!</p>",
        followUp: "Why do we use 'mini-batches' of data instead of looking at the whole dataset before taking a step?"
      }
    },
    {
      range: [6, 8], // Backpropagation, chain rule
      green: {
        title: "Backprop Champion!",
        content: "<p>You nailed backpropagation! You understand that it's essentially just the chain rule applied recursively from the output layer back to the inputs, allowing us to efficiently calculate the gradient for every single weight in a neural network.</p>"
      },
      yellow: {
        title: "Good effort! Let's look at Backpropagation.",
        content: "<p>Backpropagation is how neural networks learn. It calculates how much each weight contributed to the final error. It uses the \"chain rule\" from calculus to multiply the effects of layers together, working backwards from the output.</p><p><strong>Example:</strong> If a company loses money, the CEO blames the managers, who blame the supervisors, who blame the workers. Backprop accurately assigns the exact percentage of \"blame\" to every person in the chain so they can improve.</p>",
        followUp: "Why do we pass the error backwards instead of forwards?"
      },
      red: {
        title: "Understanding Backpropagation.",
        content: "<p>Neural networks have layers of \"neurons\" connected by \"weights\". When the network makes a wrong prediction, we need to adjust those weights.</p><p>Think of it like a game of telephone. The last person says the wrong word. To fix it, we have to trace the mistake backward. \"You said 'cat' because he said 'bat', and he said 'bat' because she said 'mat'.\" Backpropagation traces the error backward through the network, figuring out exactly which connection caused the mistake, so we can tweak it.</p>",
        followUp: "What is the main math rule that lets us chain these errors together?"
      }
    },
    {
      range: [9, 10], // Vanishing gradient, ReLU
      green: {
        title: "Deep Learning Insights!",
        content: "<p>Spot on. You recognize how deep networks suffer from vanishing gradients when using squashing activations like sigmoid, because multiplying many small numbers shrinks the gradient to zero. ReLU solves this beautifully by passing positive gradients straight through.</p>"
      },
      yellow: {
        title: "Almost! Reviewing Vanishing Gradients.",
        content: "<p>When networks get very deep, multiplying gradients backward through many layers causes the numbers to get tinier and tinier. By the time the error reaches the first layers, it's virtually zero, so those layers stop learning. ReLU prevents this.</p><p><strong>Example:</strong> Imagine whispering a message down a long line of 100 people. If everyone whispers 10% quieter, the message completely vanishes. ReLU is like giving everyone a megaphone so the volume stays exactly the same.</p>",
        followUp: "Why doesn't ReLU suffer from the vanishing gradient problem for positive inputs?"
      },
      red: {
        title: "The Vanishing Gradient Problem.",
        content: "<p>In deep neural networks (networks with many layers), the early layers have a really hard time learning. Why?</p><p>Because as the error message travels backward from the end to the beginning, it gets multiplied by fractions. If you multiply 0.5 * 0.5 * 0.5 * 0.5, the number gets incredibly small. By the time the message reaches the start, it has \"vanished.\".</p><p>We fix this by using a special math trick called <strong>ReLU</strong>, which basically says: \"If the number is positive, leave it exactly as it is.\"</p>",
        followUp: "What happens to the network if the early layers stop learning?"
      }
    },
    {
      range: [11, 14], // Momentum, Adam, Diagnostics
      green: {
        title: "Advanced Optimizers Mastered!",
        content: "<p>Excellent! You know that simple SGD can get stuck in ravines or saddle points. Momentum helps accelerate through flat regions, and Adam combines momentum with adaptive learning rates per parameter to provide a robust, state-of-the-art optimizer.</p>"
      },
      yellow: {
        title: "Good job! Let's refine Advanced Optimizers.",
        content: "<p>Standard gradient descent can be slow and bouncy. Momentum remembers the direction of previous steps to build up speed. Adam takes it a step further by keeping track of momentum AND giving every single weight its own custom learning rate.</p><p><strong>Example:</strong> Imagine a heavy bowling ball rolling down a bumpy hill. It won't get stuck in tiny potholes because its <em>momentum</em> keeps it rolling forward. Adam acts like a smart bowling ball that also adjusts its speed based on the terrain.</p>",
        followUp: "Why might having a custom learning rate for every single feature be beneficial?"
      },
      red: {
        title: "Making Gradient Descent Smarter.",
        content: "<p>Basic gradient descent is like a person with zero memory. Every step they take is brand new, so they might bounce back and forth wastefully.</p><p><strong>Momentum</strong> gives the process a \"memory.\" If you've been walking right for the last 5 steps, you build up speed in that direction. <strong>Adam</strong> is an advanced tool that uses momentum but also automatically figures out the perfect step size for every single part of the model.</p><p>Using Adam is usually the best choice for training neural networks quickly.</p>",
        followUp: "If the loss curve is very flat, how does Momentum help the model learn?"
      }
    }
  ],
  // Week 3: Regularization and Generalization
  3: [
    {
      range: [2, 5], // Generalization, Overfitting, Bias-Variance
      green: {
        title: "Generalization Expert!",
        content: "<p>You clearly understand the core goal of ML: performing well on unseen data. You successfully navigated the bias-variance tradeoff, recognizing that an overly complex model reduces bias but spikes variance (overfitting).</p>"
      },
      yellow: {
        title: "Almost there! Let's review Overfitting.",
        content: "<p>A model that memorizes the training data perfectly will usually fail on new, unseen data. This is overfitting (high variance). If a model is too simple, it can't even learn the training data. This is underfitting (high bias).</p><p><strong>Example:</strong> Overfitting is like a student who perfectly memorizes the answers to a practice test, but fails the real exam because the questions were slightly different. They didn't learn the concepts; they just memorized.</p>",
        followUp: "How can you tell if a model is overfitting just by looking at its training and validation error?"
      },
      red: {
        title: "Understanding Overfitting and Generalization.",
        content: "<p>The whole point of machine learning is to predict things we haven't seen yet. If a model tries too hard, it connects every single dot in the training data, including the random noise.</p><ul><li><strong>Underfitting:</strong> The model is too simple (like drawing a straight line through a curved path).</li><li><strong>Overfitting:</strong> The model is too complex and memorizes the data exactly, but does terribly on new data.</li></ul><p>We want the \"Goldilocks\" model: just right, capturing the true pattern without memorizing the noise.</p>",
        followUp: "If a model gets 100% accuracy on training data but 50% on new test data, what is happening?"
      }
    },
    {
      range: [6, 8], // L2, L1 Regularization
      green: {
        title: "Regularization Rockstar!",
        content: "<p>Great job. You know that regularization adds a penalty to the loss function to constrain model complexity. You also perfectly distinguish L2 (Ridge) which shrinks weights smoothly, from L1 (Lasso) which forces weights completely to zero, creating sparse models.</p>"
      },
      yellow: {
        title: "Good effort! Let's clarify L1 vs L2.",
        content: "<p>Regularization stops a model from overfitting by punishing it for having large weights. L2 (Ridge) penalizes squared weights, which pushes all weights closer to zero. L1 (Lasso) penalizes absolute weights, which often pushes many weights exactly to zero, effectively deleting those features.</p><p><strong>Example:</strong> Think of packing for a trip. L2 is like squeezing every item so they all fit tightly. L1 is like throwing away the items you don't really need until your suitcase closes.</p>",
        followUp: "If you have 1000 features but suspect only 10 are actually useful, which regularization would you choose?"
      },
      red: {
        title: "Regularization: Keeping Models Simple.",
        content: "<p>To stop a model from memorizing the data (overfitting), we put a \"speed limit\" on it. We literally tell the math: \"Try to get the right answer, but you will be punished if your internal numbers get too big.\"</p><p>There are two main types:</p><ol><li><strong>L2 Regularization:</strong> Shrinks all the numbers down so they are small and safe.</li><li><strong>L1 Regularization:</strong> Is more aggressive and actually turns some numbers completely to zero, deleting useless information.</li></ol>",
        followUp: "Why is it bad for a model to have extremely large internal numbers (weights)?"
      }
    },
    {
      range: [9, 10], // Dropout, Early Stopping
      green: {
        title: "Deep Learning Tricks Mastered!",
        content: "<p>Spot on! You understand that Dropout forces the network to learn redundant, robust features by randomly turning off neurons during training. You also recognize Early Stopping as a simple but highly effective way to halt training just as validation error begins to rise.</p>"
      },
      yellow: {
        title: "Getting there! Reviewing Dropout.",
        content: "<p>Dropout randomly disables a percentage of neurons in a network during each training step. This prevents neurons from relying too heavily on any single input. Early stopping is just watching the validation error and hitting the 'stop' button before it starts going up.</p><p><strong>Example:</strong> Imagine a basketball team where the star player randomly gets benched every few minutes. The rest of the team is forced to learn how to play well together, making the whole team much stronger.</p>",
        followUp: "Why do we turn Dropout off when we are actually using the model to make real predictions?"
      },
      red: {
        title: "Dropout and Early Stopping.",
        content: "<p>Neural networks are incredibly powerful, so they overfit easily. We use tricks to stop them:</p><p><strong>Dropout:</strong> During training, we randomly \"turn off\" 50% of the neurons. This forces the network to spread the knowledge out, rather than relying on one really smart neuron to do all the work.</p><p><strong>Early Stopping:</strong> We watch the model take a test after every round of studying. If its test score starts getting worse, we simply stop training immediately.</p>",
        followUp: "How does Early Stopping prevent overfitting?"
      }
    },
    {
      range: [11, 14], // Validation, Data Augmentation
      green: {
        title: "Practical ML Expert!",
        content: "<p>Excellent understanding of ML pipelines. You correctly identified that hyperparameter tuning requires a separate validation set so we don't leak test data. You also grasp how data augmentation artificially expands the dataset to act as a powerful form of regularizer.</p>"
      },
      yellow: {
        title: "Good job! A note on Data Splits and Augmentation.",
        content: "<p>We split data into Train (to learn), Validate (to tune settings like learning rate), and Test (for a final, unbiased grade). Data augmentation creates new training examples by slightly modifying existing ones, which helps the model generalize.</p><p><strong>Example:</strong> If you're training a model to recognize cats, flipping a cat photo horizontally gives you a \"free\" new data point. The model learns that a cat facing left is still a cat.</p>",
        followUp: "Why can't we use the Test set to choose which model is best?"
      },
      red: {
        title: "Training, Validation, and Testing.",
        content: "<p>To build a safe model, we must split our data into three locked vaults:</p><ol><li><strong>Training Set:</strong> The textbook. The model studies this.</li><li><strong>Validation Set:</strong> The practice quizzes. We use this to tweak the model's settings and see how it's doing.</li><li><strong>Test Set:</strong> The final exam. We only look at this ONCE at the very end to see if the model actually works in the real world.</li></ol><p>If we peek at the Test Set early, we are cheating!</p>",
        followUp: "What is the purpose of the Validation Set?"
      }
    }
  ]
};

/**
 * Returns an adaptive learning response based on the student's result level.
 * 
 * @param {number} week - The week number (1, 2, or 3).
 * @param {number} slideNumber - The slide number within the week.
 * @param {"green"|"yellow"|"red"} level - The student's understanding level.
 * @returns {AdaptiveResponse|null} The response object or null if no response is needed.
 */
export function getAdaptiveResponse(week, slideNumber, level) {
  // Title/summary slides generally don't have responses
  if (slideNumber <= 1) return null;
  
  const weekData = responses[week];
  if (!weekData) return null;

  // Find the group that contains this slide
  const group = weekData.find(g => slideNumber >= g.range[0] && slideNumber <= g.range[1]);
  
  if (!group) return null;

  return group[level] || null;
}

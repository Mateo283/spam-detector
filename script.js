const messageInput = document.getElementById("message");
const checkButton = document.getElementById("checkButton");
const clearButton = document.getElementById("clearButton");
const result = document.getElementById("result");

// Tokenize messages
function tokenize(text) {
return text.toLowerCase().match(/[a-z]+/g) || [];
}

// Train the Naive Bayes detector
function trainDetector(data) {
const trainedModel = {
spam: {},
normal: {},
spamTotal: 0,
normalTotal: 0,
vocabulary: new Set(),
spamCount: 0,
normalCount: 0
};

data.forEach(item => {
const words = tokenize(item.message);
const label = item.label;

if (label === "spam") {
trainedModel.spamCount++;
} else {
trainedModel.normalCount++;
}

words.forEach(word => {
trainedModel.vocabulary.add(word);

if (label === "spam") {
trainedModel.spam[word] =
(trainedModel.spam[word] || 0) + 1;
trainedModel.spamTotal++;
} else {
trainedModel.normal[word] =
(trainedModel.normal[word] || 0) + 1;
trainedModel.normalTotal++;
}
});
});

return trainedModel;
}

// Train the model ONCE
const model = trainDetector(trainingData);

// Predict whether a message is spam
function predictSpam(message) {
const words = tokenize(message);
const size = model.vocabulary.size + 1;

let spamScore = Math.log(
model.spamCount / trainingData.length
);

let normalScore = Math.log(
model.normalCount / trainingData.length
);

words.forEach(word => {
spamScore += Math.log(
((model.spam[word] || 0) + 1) /
(model.spamTotal + size)
);

normalScore += Math.log(
((model.normal[word] || 0) + 1) /
(model.normalTotal + size)
);
});

return spamScore > normalScore ? "spam" : "normal";
}

// Check message button
checkButton.addEventListener("click", function() {
const message = messageInput.value;

if (message.trim() === "") {
result.textContent = "Please enter a message first!";
return;
}

const prediction = predictSpam(message);

if (prediction === "spam") {
result.textContent = "🚨 YES! This looks like spam.";
} else {
result.textContent = "✅ NO! This looks like a normal message.";
}
});

// Clear button
clearButton.addEventListener("click", function() {
messageInput.value = "";
result.textContent = "Your result will appear here.";
});

// Feedback system
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const feedbackMessage = document.getElementById("feedbackMessage");

let correct = 0;
let incorrect = 0;

const correctCount = document.getElementById("correctCount");
const incorrectCount = document.getElementById("incorrectCount");
const totalCount = document.getElementById("totalCount");

yesButton.addEventListener("click", function() {
correct++;
correctCount.textContent = correct;
totalCount.textContent = correct + incorrect;
feedbackMessage.textContent = "Thank you for your feedback! 👍";
});

noButton.addEventListener("click", function() {
incorrect++;
incorrectCount.textContent = incorrect;
totalCount.textContent = correct + incorrect;
feedbackMessage.textContent = "Thanks for helping us improve! 👎";
});

// Test detector accuracy
let correctPredictions = 0;

testData.forEach(item => {
const prediction = predictSpam(item.message);

if (prediction === item.label) {
correctPredictions++;
} else {
console.log("Incorrect:", item.message);
console.log("Expected:", item.label);
console.log("Predicted:", prediction);
}
});

const accuracy =
(correctPredictions / testData.length) * 100;

console.log("Correct predictions:", correctPredictions);
console.log("Total test messages:", testData.length);
console.log("Accuracy:", accuracy + "%");


const questions = [
"What\’s your favorite war?",
"What\’s the next food that will be invented?",
"What is the optimal number of limbs?",
"Do you know of some weird niche drama?", 
"Would the world be better with a dress code?", 
"If you had to calculate, how many vitamins are in multivitamins?",
"If you could make any board game life size, which would it be?",
"Would you go on a one-way mission to Mars?", 
"If you could pick any silly weapon from a movie, which would it be?", 
"Is a hot dog a sandwich?",
"If you could have any Pokémon as a pet, which would you pick?", 
"How bad would it be if you didn\’t have wrists?", 
"You are dead. A witch is bringing you back to life. What are the five items you put on the pentagram?",
"You manifest as a form of weather. What do you pick?",
"Who is the worst CEO of all time?",
"Are peanut butter and Nutella in the same category?",
];

const questionDisplay = document.getElementById("questionDisplay");
const bubble = document.getElementById("bubble");
const generateButton = document.getElementById("generateButton");

let deck = [];            // shuffled questions that haven't been shown yet
let lastQuestion = null;

// Returns a shuffled copy of a list (Fisher-Yates shuffle)
function shuffle(list) {
	const copy = [...list];
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}

function nextQuestion() {
	// Only reshuffle once every question has been shown
	if (deck.length === 0) {
		deck = shuffle(questions);

		// Don't start the new round with the question that ended the last one
		if (deck.length > 1 && deck[deck.length - 1] === lastQuestion) {
			deck.unshift(deck.pop());
		}
	}

	lastQuestion = deck.pop();
	questionDisplay.textContent = lastQuestion;
}

// Moves the bubble's tail to the other side and pops the bubble in
function popBubble() {
	bubble.classList.toggle("reply");

	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

	bubble.animate(
		[
			{ transform: "scale(0.9)" },
			{ transform: "scale(1.015)", offset: 0.7 },
			{ transform: "scale(1)" },
		],
		{ duration: 220, easing: "ease-out" }
	);
}

generateButton.addEventListener("click", () => {
	nextQuestion();
	popBubble();
});

nextQuestion(); // random question as soon as the page loads

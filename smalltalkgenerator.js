
const questions = [
"What\’s your favorite war?",
"What's your most nostalgic childhood meal?",
"What's the best gossip you have about an acquaintance?", 
"Would the world be better with a dress code?", 
"Pick a boardgame to turn lifesize - which is it?",
"Would you go on a one-way mission to Mars?", 
"What is the dumbest sci-fi weapon?", 
"Which Pokémon would you most want to own as a pet?", 
"How bad would it be if you didn\’t have wrists?", 
"You are dead. A witch is resurrecting you. What five items do you put on the pentagram?",
"Pick an element - Earth, Wind, Fire, or Water?",
"Who is the worst CEO of all time?",
"Are peanut butter and Nutella in the same category?",
"The room you're in is slowly filling up with geese. How long before you leave?",
"Which of your organs is most annoyed with you?",
"How many ducks could you be responsible for before it affected your job?",
"How many times could you meet the same guy before you'd admit you don't know his name?",
"What is the worst wedding theme?",
"Which of the seven deadly sins do you most embody?",
"What's your favorite conspiracy theory that you don't believe?",
"What is the best form of taxation? The worst?",
"What is the best extinct animal, and do you think they had it coming?",
"Which century was probably the most annoying to live in?",
"Which Disney villain would be the most chill as a roommate?",
"Which planet has the best personality? The worst?",
"Which month would you eliminate?",
"What did you get in trouble for the most as a teenager?",
"Growing up, what was your family's weirdest rule?",
"What was your first email address or screenname?",
"Growing up, which friend's house was the most fun?",
"Which U.S. president had the smallest penis, probably?",
"What flavor would you pick for a savory birthday cake?",
"Which religion is the most scientifically accurate?",
"What is your most woke and least woke opinion?",
"What is the most overrated skill to have?",
"Would the world be better if everyone had to wear a name tag?",
"What's your entrance song?",
"Would you accept a universe where dogs can speak English but only to complain?",
"Would the world be better if everyone had to switch jobs every year?",
"Would you accept a universe where you never have to sleep, but everyone can see your browser history?"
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

// Always open with this question, then shuffle the rest
const firstQuestion = "The room you're in is slowly filling up with geese. How long before you leave?";
deck = shuffle(questions.filter((question) => question !== firstQuestion));
lastQuestion = firstQuestion;
questionDisplay.textContent = firstQuestion;

// Read the number in a box use null to keep track of a blank box
// Read the input with this ID a blank box gives us null
function readNumber(id) {
    const text = document.getElementById(id).value;

    if (text === "") {
        return null;
    }

    // HTML inputs give us text. Convert it to a number so we can do math.
    return Number(text);
}

function countBlanks(calculatorValues) {
    let blanks = 0;

    // Check one value at a time of each of the boxes
    // If a value is null, blank increases by 1
    // EX: box1 = 3 ; box2 = "" (null); box3 = 4 ; blanck updates to value 1.

    for (const boxValue of calculatorValues) {
        if (boxValue === null) {
            blanks = blanks + 1;
        }
    }

    return blanks;
}

function calculateGravity() {
    const energy = readNumber("gravity-energy");
    const mass = readNumber("mass");
    const height = readNumber("height");
    const gravity = readNumber("gravity");

    // Find the <output> in the HTML where the gravity answer goes.
    const result = document.getElementById("gravity-result");
    //Goes back to the "countBlancks" and reads the inputs for values,
    //If null, adds blank so 1!=1, but if more values have null, 2!=1;
    // error occurs and forces user to go back and fix.
    if (countBlanks([energy, mass, height, gravity]) !== 1) {
        // Show the message on the page. Then stop until the user tries again.
        result.textContent = "Leave exactly one box blank.";
        return;
    }

    // Choose the formula based on which box is blank.
    if (energy === null) {
        // Multiply first, then add " J" so the page shows an answer like "20 J".
        result.textContent = (mass * gravity * height) + " J";
    } else if (mass === null) {
        result.textContent = (energy / (gravity * height)) + " kg";
    } else if (height === null) {
        result.textContent = (energy / (mass * gravity)) + " m";
    } else {
        result.textContent = (energy / (mass * height)) + " m/s²";
    }
}

function calculateElastic() {
    const energy = readNumber("elastic-energy");
    const spring = readNumber("spring");
    const distance = readNumber("distance");

    // This output is where the spring calculator displays its answer.
    const result = document.getElementById("elastic-result");

    if (countBlanks([energy, spring, distance]) !== 1) {
        result.textContent = "Leave exactly one box blank.";
        return;
    }

    if (energy === null) {
        // Multiplying distance by itself gives us distance squared.
        result.textContent = (0.5 * spring * distance * distance) + " J";
    } else if (spring === null) {
        result.textContent = (2 * energy / (distance * distance)) + " N/m";
    } else {
        // 2 × energy ÷ spring gives distance squared.
        // Math.sqrt() takes its square root to get distance in meters.
        result.textContent = Math.sqrt(2 * energy / spring) + " m";
    }
}

function PotentialEnergyButton() {
    //This one gets the iframe, finds the id
    const Gravityframe = document.getElementById("GravityLab");
    //This allows that when pressed, if turn flase cuasing to be true.
    Gravityframe.hidden = !Gravityframe.hidden;
}
function PotentialSpringButton(){
    //This one gets the iframe, finds the id
    const Potentialframe = document.getElementById("SpringLab");
    //This allows that when pressed, if turn flase cuasing to be true.
    Potentialframe.hidden = !Potentialframe.hidden;
}
// Each button checks its own answer and displays feedback.
function checkQuestion1() {
    // Find the radio button for the correct answer using its HTML ID.
    const correctChoice = document.getElementById("q1-correct");
    // Find the paragraph where this question displays its message.
    const feedback = document.getElementById("q1-feedback");

    // .checked tells us whether the student selected this button.
    if (correctChoice.checked) {
        // Setting textContent puts the message inside the paragraph.
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is B. Multiply mass, gravitational acceleration and height: PE = mgh.";
    }
}

function checkQuestion2() {
    const correctChoice = document.getElementById("q2-correct");
    const feedback = document.getElementById("q2-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is C. With the same mass and gravity, tripling height triples mgh.";
    }
}

function checkQuestion3() {
    const correctChoice = document.getElementById("q3-correct");
    const feedback = document.getElementById("q3-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is A. The energy is ½kx², where x is the change from the spring’s relaxed length.";
    }
}

function checkQuestion4() {
    const correctChoice = document.getElementById("q4-correct");
    const feedback = document.getElementById("q4-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is D. A larger k means more force is needed for the same stretch.";
    }
}

function checkQuestion5() {
    const correctChoice = document.getElementById("q5-correct");
    const feedback = document.getElementById("q5-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is B. Energy is measured in joules. For example, mgh has units of newton-meters, equal to joules.";
    }
}

function checkQuestion6() {
    const correctChoice = document.getElementById("q6-correct");
    const feedback = document.getElementById("q6-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is C. Stretch doubles. Squaring that factor in ½kx² gives four times the energy.";
    }
}

function checkQuestion7() {
    const correctChoice = document.getElementById("q7-correct");
    const feedback = document.getElementById("q7-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is A. Speed affects kinetic energy. Gravitational potential energy depends on m, g and h.";
    }
}

function checkQuestion8() {
    const correctChoice = document.getElementById("q8-correct");
    const feedback = document.getElementById("q8-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is D. The length changes by 3 cm, which equals 0.03 m.";
    }
}

function checkQuestion9() {
    const correctChoice = document.getElementById("q9-correct");
    const feedback = document.getElementById("q9-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is B. Height and gravity are equal for both bags, so doubling mass doubles mgh.";
    }
}

function checkQuestion10() {
    const correctChoice = document.getElementById("q10-correct");
    const feedback = document.getElementById("q10-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is C. The compressed spring can release energy as it returns to its relaxed length.";
    }
}

function checkQuestion11() {
    // valueAsNumber reads the number typed in the answer box.
    const answer = document.getElementById("frq1").valueAsNumber;
    const feedback = document.getElementById("q11-feedback");

    // Compare the typed number with the expected answer in joules.
    if (answer === 490) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Multiply 5 × 9.8 × 10 to get 490 J.";
    }
}

function checkQuestion12() {
    const answer = document.getElementById("frq2").valueAsNumber;
    const feedback = document.getElementById("q12-feedback");

    if (answer === 25) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Use ½ × 200 × 0.5² = 25 J.";
    }
}

function checkQuestion13() {
    const answer = document.getElementById("frq3").valueAsNumber;
    const feedback = document.getElementById("q13-feedback");

    if (answer === 5) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Divide 980 by (9.8 × 20) to get 5 kg.";
    }
}

function checkQuestion14() {
    const answer = document.getElementById("frq4").valueAsNumber;
    const feedback = document.getElementById("q14-feedback");

    if (answer === 500) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Rearrange E = ½kx² to get k = 2E/x². Then 80 ÷ 0.16 = 500 N/m.";
    }
}

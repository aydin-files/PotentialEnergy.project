// Read the number in a box use null to keep track of a blank box
// Read the input with this ID a blank box gives us null
function readNumber(id) {

    // Gets the value from the HTML box using the id that was given to the function
    const text = document.getElementById(id).value;

    // If the user didn't input anything into the box, it returns null
    if (text === "") {
        return null;
    }

    // HTML inputs give us text. Convert it to a number so we can do math.
    return Number(text);
}

// This function basically counts how many boxes the user left blank
function countBlanks(calculatorValues) {

    // Starts blanks at 0 since we haven't checked any of the boxes yet
    let blanks = 0;

    // Check one value at a time of each of the boxes
    // If a value is null, blank increases by 1
    // EX: box1 = 3 ; box2 = "" (null); box3 = 4 ; blanck updates to value 1.

    for (const boxValue of calculatorValues) {
        if (boxValue === null) {
            blanks = blanks + 1;
        }
    }

    // Returns the total amount of boxes that were left blank
    return blanks;
}

// This function runs when the user presses calculate for gravitational potential energy
function calculateGravity() {

    // Goes back to the readNumber function and gets the value of each of the boxes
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

    // If mass is blank, rearranges the formula to m = PE / gh
    } else if (mass === null) {
        result.textContent = (energy / (gravity * height)) + " kg";

    // If height is blank, rearranges the formula to h = PE / mg
    } else if (height === null) {
        result.textContent = (energy / (mass * gravity)) + " m";

    // If none of the other values are blank, gravity must be the value we are looking for
    } else {
        result.textContent = (energy / (mass * height)) + " m/s²";
    }
}

// This function is basically the same as calculateGravity but uses the elastic potential energy formula
function calculateElastic() {

    // Gets the values that the user inputted into the elastic potential energy calculator
    const energy = readNumber("elastic-energy");
    const spring = readNumber("spring");
    const distance = readNumber("distance");

    // This output is where the spring calculator displays its answer.
    const result = document.getElementById("elastic-result");

    // Uses countBlanks to make sure that the user only left one box blank
    // If there isn't exactly one blank, return stops the rest of the function from running
    if (countBlanks([energy, spring, distance]) !== 1) {
        result.textContent = "Leave exactly one box blank.";
        return;
    }

    // If energy is blank, uses the original formula PE = 1/2 kx^2
    if (energy === null) {
        // Multiplying distance by itself gives us distance squared.
        result.textContent = (0.5 * spring * distance * distance) + " J";

    // If the spring constant is blank, rearranges the formula to k = 2PE / x^2
    } else if (spring === null) {
        result.textContent = (2 * energy / (distance * distance)) + " N/m";

    // If both energy and spring have a value, distance is the value that we need to find
    } else {
        // 2 × energy ÷ spring gives distance squared.
        // Math.sqrt() takes its square root to get distance in meters.
        result.textContent = Math.sqrt(2 * energy / spring) + " m";
    }
}

// Runs when the user presses the gravitational potential energy lab button
function PotentialEnergyButton() {
    //This one gets the iframe, finds the id
    const Gravityframe = document.getElementById("GravityLab");

    //This allows that when pressed, if turn flase cuasing to be true.
    // The ! basically gives us the opposite of the current value
    // EX: If hidden is true, !hidden becomes false, allowing the lab to show
    // If hidden is false, !hidden becomes true, causing the lab to disappear
    Gravityframe.hidden = !Gravityframe.hidden;
}

// This function basically does the same thing but for the spring lab
function PotentialSpringButton(){
    //This one gets the iframe, finds the id
    const Potentialframe = document.getElementById("SpringLab");

    //This allows that when pressed, if turn flase cuasing to be true.
    // Changes hidden to the opposite of what it originally was when the button is pressed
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

    // If the correct choice wasn't selected, the else statement runs instead
    } else {
        feedback.textContent = "The correct answer is B. Multiply mass, gravitational acceleration and height: PE = mgh.";
    }
}

// Same concept as question 1 but gets the id for question 2 instead
function checkQuestion2() {

    // Gets the correct radio button and where the feedback will be displayed
    const correctChoice = document.getElementById("q2-correct");
    const feedback = document.getElementById("q2-feedback");

    // If the correct radio button was selected, displays Correct
    // If not, the else statement displays the correct answer and explains why
    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is C. With the same mass and gravity, tripling height triples mgh.";
    }
}

// This function checks whether the user got question 3 correct
function checkQuestion3() {
    const correctChoice = document.getElementById("q3-correct");
    const feedback = document.getElementById("q3-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is A. The energy is ½kx², where x is the change from the spring’s relaxed length.";
    }
}

// Checks whether the user selected the correct answer for question 4
function checkQuestion4() {
    const correctChoice = document.getElementById("q4-correct");
    const feedback = document.getElementById("q4-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is D. A larger k means more force is needed for the same stretch.";
    }
}

// Checks question 5 using the same concept as the previous questions
function checkQuestion5() {
    const correctChoice = document.getElementById("q5-correct");
    const feedback = document.getElementById("q5-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is B. Energy is measured in joules. For example, mgh has units of newton-meters, equal to joules.";
    }
}

// Checks question 6 and displays the feedback within its own paragraph
function checkQuestion6() {
    const correctChoice = document.getElementById("q6-correct");
    const feedback = document.getElementById("q6-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is C. Stretch doubles. Squaring that factor in ½kx² gives four times the energy.";
    }
}

// Checks whether the correct radio button for question 7 was selected
function checkQuestion7() {
    const correctChoice = document.getElementById("q7-correct");
    const feedback = document.getElementById("q7-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is A. Speed affects kinetic energy. Gravitational potential energy depends on m, g and h.";
    }
}

// Checks question 8
function checkQuestion8() {
    const correctChoice = document.getElementById("q8-correct");
    const feedback = document.getElementById("q8-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is D. The length changes by 3 cm, which equals 0.03 m.";
    }
}

// Checks question 9
function checkQuestion9() {
    const correctChoice = document.getElementById("q9-correct");
    const feedback = document.getElementById("q9-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is B. Height and gravity are equal for both bags, so doubling mass doubles mgh.";
    }
}

// Checks the last multiple choice question
function checkQuestion10() {
    const correctChoice = document.getElementById("q10-correct");
    const feedback = document.getElementById("q10-feedback");

    if (correctChoice.checked) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "The correct answer is C. The compressed spring can release energy as it returns to its relaxed length.";
    }
}

// Instead of checking whether a radio button was selected, the FRQs check the number inputted by the user
function checkQuestion11() {
    // valueAsNumber reads the number typed in the answer box.
    const answer = document.getElementById("frq1").valueAsNumber;

    // Gets the paragraph where the feedback for the first FRQ will be displayed
    const feedback = document.getElementById("q11-feedback");

    // Compare the typed number with the expected answer in joules.
    // === basically checks whether both the value and the type are the same
    if (answer === 490) {
        feedback.textContent = "Correct.";

    // If the answer doesn't equal 490, explains how to get the correct answer
    } else {
        feedback.textContent = "Multiply 5 × 9.8 × 10 to get 490 J.";
    }
}

// Same concept as the previous FRQ but changes the correct answer to 25
function checkQuestion12() {
    const answer = document.getElementById("frq2").valueAsNumber;
    const feedback = document.getElementById("q12-feedback");

    // Checks whether the potential energy calculated by the user equals 25
    if (answer === 25) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Use ½ × 200 × 0.5² = 25 J.";
    }
}

// This function checks whether the user calculated the correct mass
function checkQuestion13() {
    const answer = document.getElementById("frq3").valueAsNumber;
    const feedback = document.getElementById("q13-feedback");

    // If the user's answer equals 5, it displays Correct
    if (answer === 5) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Divide 980 by (9.8 × 20) to get 5 kg.";
    }
}

// This function checks whether the user calculated the correct spring constant
function checkQuestion14() {
    const answer = document.getElementById("frq4").valueAsNumber;
    const feedback = document.getElementById("q14-feedback");

    // If the answer equals 500, displays Correct, if not explains how to calculate it
    if (answer === 500) {
        feedback.textContent = "Correct.";
    } else {
        feedback.textContent = "Rearrange E = ½kx² to get k = 2E/x². Then 80 ÷ 0.16 = 500 N/m.";
    }
}
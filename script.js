// Read the number in a box. Use null to keep track of a blank box.
function readNumber(id) {
    const text = document.getElementById(id).value;

    if (text === "") {
        return null;
    }
    return Number(text);
}

function countBlanks(values) {
    let blanks = 0;

    for (let i = 0; i < values.length; i++) {
        if (values[i] === null) {
            blanks++;
        }
    }
    return blanks;
}

// Round away extra digits caused by decimal calculations.
function showAnswer(answer, unit) {
    if (answer < Infinity) {
        return Number(answer.toPrecision(8)) + " " + unit;
    }
    return "No answer. Check for a zero divisor or a number that is too large.";
}

function calculateGravity() {
    const energy = readNumber("gravity-energy");
    const mass = readNumber("mass");
    const height = readNumber("height");
    const gravity = readNumber("gravity");
    const result = document.getElementById("gravity-result");

    // Use PE = mgh to find the value left blank.
    if (countBlanks([energy, mass, height, gravity]) !== 1) {
        result.textContent = "Leave exactly one box blank.";
    } else if (energy === null) {
        result.textContent = showAnswer(mass * gravity * height, "J");
    } else if (mass === null) {
        result.textContent = showAnswer(energy / (gravity * height), "kg");
    } else if (height === null) {
        result.textContent = showAnswer(energy / (mass * gravity), "m");
    } else {
        result.textContent = showAnswer(energy / (mass * height), "m/s²");
    }
}

function calculateElastic() {
    const energy = readNumber("elastic-energy");
    const spring = readNumber("spring");
    const distance = readNumber("distance");
    const result = document.getElementById("elastic-result");

    // Use PE = 0.5kx² to find the value left blank.
    if (countBlanks([energy, spring, distance]) !== 1) {
        result.textContent = "Leave exactly one box blank.";
    } else if (energy === null) {
        result.textContent = showAnswer(0.5 * spring * distance ** 2, "J");
    } else if (spring === null) {
        result.textContent = showAnswer(energy / (0.5 * distance ** 2), "N/m");
    } else {
        result.textContent = showAnswer(Math.sqrt(energy / (0.5 * spring)), "m");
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

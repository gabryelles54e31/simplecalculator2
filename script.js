let display = document.getElementById("display");

function appendValue(value) {
    let lastChar = display.value.slice(-1);

    if (["+", "-", "*", "/"].includes(lastChar) &&
        ["+", "-", "*", "/"].includes(value)) {
        return;
    }

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let expression = display.value;

    try {

        if (expression.trim() === "") {
            throw "Empty input";
        }

        if (/[+\-*/.]$/.test(expression)) {
            throw "Invalid ending";
        }


        if (/[+\-*/]{2,}/.test(expression)) {
            throw "Double operator";
        }

        if (/\.\./.test(expression)) {
            throw "Invalid decimal";
        }

        let result = eval(expression);

        if (!isFinite(result)) {
            throw "Math error";
        }

        display.value = result;

    } catch (error) {
        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}
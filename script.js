let historyList = document.getElementById("historyList");
const display = document.getElementById("display");
function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value;
        let result = eval(expression);

        display.value = result;

        let item = document.createElement("li");
        item.textContent = expression + " = " + result;
        historyList.prepend(item);

    } catch {
        display.value = "Error";
    }
}

function calculateSin() {
    display.value = Math.sin(display.value * Math.PI / 180);
}

function calculateCos() {
    display.value = Math.cos(display.value * Math.PI / 180);
}

function calculateTan() {
    display.value = Math.tan(display.value * Math.PI / 180);
}

function calculateSqrt() {
    display.value = Math.sqrt(display.value);
}

function calculateLog() {
    display.value = Math.log10(display.value);
}

function calculateLn() {
    display.value = Math.log(display.value);
}

function calculateSquare() {
    display.value = Math.pow(display.value, 2);
}

function calculatePower() {
    let exponent = prompt("Enter Power:");
    display.value = Math.pow(display.value, exponent);
}
document.addEventListener("keydown", function(event){

    if(event.key>='0' && event.key<='9')
        appendValue(event.key);

    if("+-*/().".includes(event.key))
        appendValue(event.key);

    if(event.key==="Enter")
        calculate();

    if(event.key==="Backspace")
        deleteLast();

    if(event.key==="Escape")
        clearDisplay();

});
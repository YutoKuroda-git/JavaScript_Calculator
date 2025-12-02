
const display = document.getElementById("display")

function appendToDisplay(calcBtn) {

    const calcBtn_value = calcBtn.textContent;
    const currentValue = display.value;
    const lastChar = currentValue.slice(-1);
    const operators = ['+', '-', '*', '/', '.'];

    if (calcBtn_value === "AC") {
        display.value = "0";
        return;
    }

    else if (calcBtn_value === "=") {
        display.value = eval (display.value)
        return;
    }

    else if (currentValue === "0" && calcBtn_value === "0") {   
        return;
    }

    else if (currentValue === "0" && calcBtn_value === "00") {   
        return;
    }

    else if (currentValue === "0" && operators.includes(calcBtn_value) && calcBtn_value !== "-") {  
        return;
    }

    else if (currentValue === "0") {
        display.value = calcBtn_value;
        return;
    }

    else if (operators.includes(lastChar) && operators.includes(calcBtn_value)) {     
        return;
    }

    else {
        display.value += calcBtn_value;
        return;
    }
}

$("button").click(function() {
    $("button").removeClass("btn-clicked");
    $(this).addClass("btn-clicked");
});
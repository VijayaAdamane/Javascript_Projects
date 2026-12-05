let result = document.getElementById("result");
let historyList = document.getElementById("history");

const operators = ['+', '-', '*', '/'];
let history = [];
let currentExp = '';
let justCalculated = false;

document.addEventListener('keydown', (event) => {
    let key = event.key;

    switch (true) {
        case (Number.isInteger(Number(key)) && key !== '') || key == '.':
            appendToResult(key);
            break;

        case key === 'Enter' || key === '=':
            calculateResult();
            break;

        case key === 'Backspace':
            clearLastCharacter();
            break;

        case key === 'Delete':
            clearResult();
            break;

        case operators.includes(key):
            appendToResult(key);
            break;

        default:
            return;
    }
});

const appendToResult = (num) => {

    if (result.value === 'Incorrect Expression') {
        clearResult();
    }

    if (justCalculated) {
        if (operators.includes(num)) {
            justCalculated = false;
        } else {
            result.value = '';
            currentExp = '';
            justCalculated = false;
        }
    }

    const expression = result.value;
    const lastElem = expression[expression.length - 1];

    if (operators.includes(num)) {
        if (expression === '') {
            if (num !== '-') return;
        }

        if (operators.includes(lastElem)) {
            if (num === '-' && lastElem !== '-') {
                result.value += num;
                currentExp += num;
            }
            return;
        }
    }

    if (num === '.') {
        const lastOperatorIndex = Math.max(
            ...operators.map(op => expression.lastIndexOf(op))
        );

        const currentNumber = expression.slice(lastOperatorIndex + 1);

        if (currentNumber.includes('.')) return;

        if (expression === '' || operators.includes(lastElem)) {
            result.value += '0';
            currentExp += '0';
        }
    }

    result.value += num;
    currentExp += num;
};

const clearResult = () => {
    result.value = "";
    currentExp = '';
    justCalculated = false;
}

const calculateResult = () => {
    try {
        if (result.value == '') return;

        result.value = eval(result.value);
        
        if (!Number.isFinite(Number(result.value))) throw 'Invalid Expression.'
        
        currentExp += (' = ' + result.value);
        history.unshift(currentExp);
        currentExp = result.value;
        showHistory();
        justCalculated = true;
    }
    catch (err) {
        result.value = "Incorrect Expression";
        currentExp = '';
        setTimeout(() => {
            result.value = '';
        }, 2000);
        justCalculated = false;
    }
}

const clearLastCharacter = () => {
    result.value = result.value.slice(0, -1);
    currentExp = currentExp.slice(0, -1);
    justCalculated = false;
}

const openHistoryPanel = () => {
        document.getElementById('history-div').classList.toggle("hidden");
}

const showHistory = () => {
    historyList.innerHTML = '';

    if (history.length === 0) {
        historyList.textContent = 'No history available';
        return;
    }

    history.forEach(item => {
        const p = document.createElement('p');
        p.textContent = item;
        historyList.appendChild(p);
    });
}

const clearHistory = () => {
    history = [];
    historyList.innerHTML = ''
    showHistory();
}
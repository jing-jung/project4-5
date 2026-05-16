let historyList = [];

function appendValue(val) {
    document.getElementById('display').value += val;
}

function clearDisplay() {
    document.getElementById('display').value = '';
}

function calculate() {
    const display = document.getElementById('display');
    const expression = display.value;
    
    if (expression === '') return;

    try {
        const result = eval(expression);
        display.value = result;
        saveHistory(`${expression} = ${result}`);
    } catch (e) {
        display.value = 'Error';
    }
}

function saveHistory(entry) {
    historyList.push(entry);
    if (historyList.length > 5) {
        historyList.shift();
    }
    console.log("=== 최근 5개 계산 기록 ===");
    historyList.forEach((item, index) => {
        console.log(`[${index + 1}] ${item}`);
    });
}

document.addEventListener('keydown', function(event) {
    const key = event.key;
    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculate();
    } else if (key === 'Backspace') {
        const display = document.getElementById('display');
        display.value = display.value.slice(0, -1);
    } else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
});

// 테마 토글 로직
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeToggle.checked = true;
}

themeToggle.addEventListener('change', function() {
    if (this.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
});
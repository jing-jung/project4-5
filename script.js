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
        // eval을 이용한 계산 수행
        const result = eval(expression);
        display.value = result;
        
        saveHistory(`${expression} = ${result}`);
    } catch (e) {
        display.value = 'Error';
    }
}

function saveHistory(entry) {
    historyList.push(entry);
    // 5개를 초과하면 가장 오래된 기록 삭제
    if (historyList.length > 5) {
        historyList.shift();
    }
    
    console.log("=== 최근 5개 계산 기록 ===");
    historyList.forEach((item, index) => {
        console.log(`[${index + 1}] ${item}`);
    });
}

// 키보드 입력 이벤트 처리
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // 숫자 및 연산자 입력
    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
    } 
    // Enter 또는 = 입력 시 계산
    else if (key === 'Enter' || key === '=') {
        event.preventDefault(); // 폼 제출 방지
        calculate();
    } 
    // Backspace 입력 시 지우기
    else if (key === 'Backspace') {
        const display = document.getElementById('display');
        display.value = display.value.slice(0, -1);
    } 
    // Escape 또는 c/C 입력 시 전체 지우기
    else if (key === 'Escape' || key.toLowerCase() === 'c') {
        clearDisplay();
    }
});

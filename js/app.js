// Variables
let currentInput = document.querySelector('.currentInput');
let answerScreen = document.querySelector('.answerScreen');
let buttons = document.querySelectorAll('button');
let erasebtn = document.querySelector('#erase');
let clearbtn = document.querySelector('#clear');
let evaluate = document.querySelector('#evaluate');

// Calculator Display
let realTimeScreenValue = [];

// To Clear
clearbtn.addEventListener("click", () => {
    realTimeScreenValue = [''];
    answerScreen.innerHTML = 0;
    currentInput.className = 'currentInput';
    answerScreen.className = 'answerScreen';
    answerScreen.style.color = "rgba(150, 150, 150, 0.87)";
});

// Get value of any button clicked and display to the screen
buttons.forEach((btn) => {
    btn.addEventListener("click", () => {

        // when clicked button is not erase button
        if (!btn.id.match('erase')) {
            // To display value on btn press
            realTimeScreenValue.push(btn.value);
            currentInput.innerHTML = realTimeScreenValue.join('');

            // To evaluate answer in real time (sem eval)
            if (btn.classList.contains('num_btn')) {
                const expr = realTimeScreenValue.join('');
                const result = calcularExpressao(expr);
                answerScreen.innerHTML = result;
            }
        }

        // When erase button is clicked
        if (btn.id.match('erase')) {
            realTimeScreenValue.pop();
            currentInput.innerHTML = realTimeScreenValue.join('');
            const expr = realTimeScreenValue.join('');
            const result = calcularExpressao(expr);
            answerScreen.innerHTML = result;
        }

        // When clicked button is evaluate button
        if (btn.id.match('evaluate')) {
            currentInput.className = 'answerScreen';
            answerScreen.className = 'currentInput';
            answerScreen.style.color = "white";
        }

        // To prevent undefined error in screen
        const check = calcularExpressao(realTimeScreenValue.join(''));
        if (check === "Erro" || check === "") {
            answerScreen.innerHTML = 0;
        }
    });
});

// Função para calcular a expressão (sem eval)
function calcularExpressao(expr) {
    try {
        // Remove espaços e caracteres inválidos
        expr = expr.replace(/\s+/g, '');
        if (!expr.match(/^[0-9+\-*/.]+$/)) return "Erro";

        // Quebra expressão em tokens (números e operadores)
        const tokens = expr.match(/(\d+(\.\d+)?|[+\-*/])/g);
        if (!tokens) return "";

        // Multiplicação e divisão
        for (let i = 0; i < tokens.length; i++) {
            if (tokens[i] === "*" || tokens[i] === "/") {
                const a = parseFloat(tokens[i - 1]);
                const b = parseFloat(tokens[i + 1]);
                if (isNaN(a) || isNaN(b)) return "Erro";
                const res = tokens[i] === "*" ? a * b : a / b;
                tokens.splice(i - 1, 3, res.toString());
                i = 0;
            }
        }

        // Soma e subtração
        let result = parseFloat(tokens[0]);
        for (let i = 1; i < tokens.length; i += 2) {
            const op = tokens[i];
            const num = parseFloat(tokens[i + 1]);
            if (isNaN(num)) return "Erro";
            if (op === "+") result += num;
            if (op === "-") result -= num;
        }

        // Evita NaN
        if (isNaN(result)) return "Erro";

        return result;
    } catch (error) {
        return "Erro";
    }
}

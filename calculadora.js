const display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Função de cálculo sem eval()
function calculateResult() {
    try {
        const expression = display.value;
        if (!expression) return;

        // Substitui "x" por "*" e "÷" por "/"
        const sanitized = expression.replace(/[^0-9+\-*/.]/g, '');

        // Calcula usando Function
        const result = new Function('return ' + sanitized)();
        display.value = result;
    } catch (error) {
        display.value = 'Erro';
    }
}

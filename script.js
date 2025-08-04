document.addEventListener('DOMContentLoaded', function () {

    // --- Lógica del Ejercicio 1: Números Primos ---
    const runPrimosBtn = document.getElementById('runPrimos');
    runPrimosBtn.addEventListener('click', function () {
        const desde = parseInt(document.getElementById('primoDesde').value);
        const hasta = parseInt(document.getElementById('primoHasta').value);
        const resultadoDiv = document.getElementById('resultadoPrimos');

        if (isNaN(desde) || isNaN(hasta) || desde < 0 || hasta < 0 || desde > hasta) {
            resultadoDiv.textContent = 'Por favor, ingresa un rango válido.';
            resultadoDiv.style.display = 'block';
            return;
        }

        const esPrimo = (num) => {
            if (num <= 1) return false;
            if (num <= 3) return true;
            if (num % 2 === 0 || num % 3 === 0) return false;
            for (let i = 5; i * i <= num; i = i + 6) {
                if (num % i === 0 || num % (i + 2) === 0) return false;
            }
            return true;
        };

        const primos = [];
        for (let i = desde; i <= hasta; i++) {
            if (esPrimo(i)) {
                primos.push(i);
            }
        }
        resultadoDiv.textContent = `Números primos encontrados: ${primos.join(', ') || 'Ninguno'}`;
        resultadoDiv.style.display = 'block';
    });

    // --- Lógica del Ejercicio 2: Serie Fibonacci ---
    const runFibonacciBtn = document.getElementById('runFibonacci');
    runFibonacciBtn.addEventListener('click', function () {
        const limite = parseInt(document.getElementById('fibonacciLimite').value);
        const resultadoDiv = document.getElementById('resultadoFibonacci');

        if (isNaN(limite) || limite < 0) {
            resultadoDiv.textContent = 'Por favor, ingresa un número válido (mayor o igual a 0).';
            resultadoDiv.style.display = 'block';
            return;
        }
        
        if (limite === 0) {
             resultadoDiv.textContent = `Serie Fibonacci: 0`;
             resultadoDiv.style.display = 'block';
             return;
        }

        const serie = [0, 1];
        while (serie[serie.length - 1] + serie[serie.length - 2] <= limite) {
            let siguiente = serie[serie.length - 1] + serie[serie.length - 2];
            serie.push(siguiente);
        }

        resultadoDiv.textContent = `Serie Fibonacci: ${serie.join(', ')}`;
        resultadoDiv.style.display = 'block';
    });

    // --- Lógica del Ejercicio 3: Cálculo de IMC ---
    const runImcBtn = document.getElementById('runImc');
    runImcBtn.addEventListener('click', function () {
        const pesoLibras = parseFloat(document.getElementById('pesoLibras').value);
        const alturaMetros = parseFloat(document.getElementById('alturaMetros').value);
        const resultadoDiv = document.getElementById('resultadoImc');

        if (isNaN(pesoLibras) || isNaN(alturaMetros) || pesoLibras <= 0 || alturaMetros <= 0) {
            resultadoDiv.textContent = 'Por favor, ingresa valores válidos para peso y altura.';
            resultadoDiv.style.display = 'block';
            return;
        }

        const pesoKg = pesoLibras / 2.20462;
        const imc = pesoKg / (alturaMetros * alturaMetros);
        let categoria = '';

        if (imc < 18.5) categoria = 'Bajo peso';
        else if (imc >= 18.5 && imc <= 24.9) categoria = 'Peso normal';
        else if (imc >= 25 && imc <= 29.9) categoria = 'Sobrepeso';
        else categoria = 'Obesidad';

        resultadoDiv.textContent = `Tu IMC es ${imc.toFixed(2)} (${categoria}).`;
        resultadoDiv.style.display = 'block';
    });

    // --- Lógica del Ejercicio 4: Palabra Palíndroma ---
    const runPalindromoBtn = document.getElementById('runPalindromo');
    runPalindromoBtn.addEventListener('click', function () {
        const palabra = document.getElementById('palabraPalindromo').value;
        const resultadoDiv = document.getElementById('resultadoPalindromo');

        if (!palabra) {
            resultadoDiv.textContent = 'Por favor, ingresa una palabra o frase.';
            resultadoDiv.style.display = 'block';
            return;
        }

        const textoNormalizado = palabra.toLowerCase().replace(/[\s,.]/g, '');
        const textoInvertido = textoNormalizado.split('').reverse().join('');
        
        if (textoNormalizado === textoInvertido) {
            resultadoDiv.textContent = `"${palabra}" ¡Es un palíndromo!`;
        } else {
            resultadoDiv.textContent = `"${palabra}" no es un palíndromo.`;
        }
        resultadoDiv.style.display = 'block';
    });

});
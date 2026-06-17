function calcularArea() {
    const base = parseFloat(document.getElementById('base').value);
    const altura = parseFloat(document.getElementById('altura').value);
    resultado = document.getElementById('resultado');

    if (!isNaN(base) && !isNaN(altura) && base > 0 && altura > 0) {
        const area = (base * altura) / 2;
        resultado.textContent = `Área = (${base} × ${altura}) / 2 = ${area.toLocaleString('pt-BR')} u²`;
        resultado.style.color = '#0B2A4A';
    } else {
        resultado.textContent = 'Insira valores válidos para base e altura.';
        resultado.style.color = '#c0392b';
    }
}

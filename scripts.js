class Parquimetro {
    constructor() {
        this.valorMinimo = 1.00;
        this.valorMaximo = 3.00;
        this.tempoMaximo = 120; // minutos
        // Pontos de referência
        this.faixas = [
            { valor: 1.00, tempo: 30 },
            { valor: 1.75, tempo: 60 },
            { valor: 3.00, tempo: 120 }
        ];
    }

    calcularTempo(valor) {
        if (valor < this.valorMinimo) {
            return {
                tempo: 0,
                troco: 0,
                mensagem: "Valor insuficiente. O valor mínimo é R$1,00."
            };
        }

        if (valor > this.valorMaximo) {
            return {
                tempo: this.tempoMaximo,
                troco: valor - this.valorMaximo,
                mensagem: null
            };
        }

        // Calcular tempo proporcional baseado nas faixas
        let tempo = 0;
        if (valor <= 1.75) {
            // Entre 1 e 1.75: 30 a 60 min
            tempo = 30 + ((valor - 1) / (1.75 - 1)) * (60 - 30);
        } else {
            // Entre 1.75 e 3: 60 a 120 min
            tempo = 60 + ((valor - 1.75) / (3 - 1.75)) * (120 - 60);
        }

        // Arredondar para minutos inteiros
        tempo = Math.round(tempo);

        return {
            tempo: tempo,
            troco: 0,
            mensagem: null
        };
    }
}

// Instância da classe
const parquimetro = new Parquimetro();

// Elementos do DOM
const inputValor = document.getElementById('valor');
const botaoCalcular = document.getElementById('calcular');
const divResultado = document.getElementById('resultado');

// Evento do botão
botaoCalcular.addEventListener('click', () => {
    const valor = parseFloat(inputValor.value);
    if (isNaN(valor) || valor < 0) {
        divResultado.innerHTML = '<p>Por favor, insira um valor válido.</p>';
        return;
    }

    const resultado = parquimetro.calcularTempo(valor);

    if (resultado.mensagem) {
        divResultado.innerHTML = `<p>${resultado.mensagem}</p>`;
    } else {
        const horas = Math.floor(resultado.tempo / 60);
        const minutos = resultado.tempo % 60;
        let tempoStr = '';
        if (horas > 0) {
            tempoStr += `${horas} hora(s) `;
        }
        if (minutos > 0) {
            tempoStr += `${minutos} minuto(s)`;
        }
        divResultado.innerHTML = `<p>Tempo de estacionamento: ${tempoStr}</p>`;
        if (resultado.troco > 0) {
            divResultado.innerHTML += `<p>Troco: R$${resultado.troco.toFixed(2)}</p>`;
        }
    }
});
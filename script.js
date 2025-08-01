const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Para alcançar uma vida saudável e se tornar um atleta, é essencial cuidar do corpo e da mente: manter uma alimentação equilibrada, dormir bem e praticar atividades físicas. Está pronta(o) para essa jornada?",
        alternativas: [
            {
                texto: "💪 Sim – quero mudar minha rotina!",
                afirmacao: "A"
            },
            {
                texto: "🤔 Ainda tenho dúvidas, mas quero tentar.",
                afirmacao: "B"
            }
        ]
    },
    {
        enunciado: "Você acorda e precisa escolher como começar o dia. O que faz?",
        alternativas: [
            {
                texto: "Tomo um café da manhã nutritivo e vou caminhar. 🥣🚶‍♀️",
                afirmacao: "A"
            },
            {
                texto: "Pego o celular e fico deitada(o) por mais uma hora. 📱",
                afirmacao: "B"
            }
        ]
    },
    {
        enunciado: "No almoço, você está com fome, mas com pressa. Qual decisão toma?",
        alternativas: [
            {
                texto: "Preparo algo rápido e saudável. 🍲",
                afirmacao: "A"
            },
            {
                texto: "Peço fast food no delivery. 🍔",
                afirmacao: "B"
            }
        ]
    },
    {
        enunciado: "É final de tarde. Como prefere relaxar?",
        alternativas: [
            {
                texto: "Faço um alongamento ou meditação. 🧘‍♂️",
                afirmacao: "A"
            },
            {
                texto: "Vejo séries por horas seguidas. 📺",
                afirmacao: "B"
            }
        ]
    },
    {
        enunciado: "Você reflete sobre seus hábitos. Como se sente?",
        alternativas: [
            {
                texto: "Estou motivada(o) a continuar melhorando. 🌟",
                afirmacao: "A"
            },
            {
                texto: "Sei que preciso mudar mais, mas é difícil. 😓",
                afirmacao: "B"
            }
        ]
    },
];

let atual = 0;
let historiaFinal = "";
let perguntaAtual;

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }

    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botao);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    historiaFinal += opcaoSelecionada.afirmacao + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    const resultado = historiaFinal.trim();

    let mensagem = "";

    switch (resultado) {
        case "A A A A A":
            mensagem = "🏅 Incrível! Você mostrou disciplina, equilíbrio e foco. Sua jornada está no caminho certo para se tornar um(a) verdadeiro(a) atleta saudável!";
            break;
        case "B B B B B":
            mensagem = "🌀 Sabemos que não é fácil mudar, mas reconhecer isso já é um grande passo. Seu caminho está apenas começando!";
            break;
        default:
            mensagem = "🌱 Sua jornada teve altos e baixos, como toda mudança real. Continue caminhando com consistência e logo verá os resultados!";
    }

    caixaPerguntas.textContent = "Sua Jornada foi concluída! 🎯";
    textoResultado.textContent = mensagem;
    caixaAlternativas.textContent = "";
}

mostraPergunta();

const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Ao sair de casa, você percebe que vive em uma cidade inteligente: câmeras acompanham o fluxo das ruas, sensores rastreiam movimentos, e sistemas automatizados sabem exatamente onde você está e o que precisa. Tudo funciona com precisão e rapidez. O futuro chegou. Mas como você se sente com isso?",
        alternativas: [
            {
                texto: "Isso é assustador!",
                afirmacao: "afirmação"
            },
            {
                texto: "Isso é maravilhoso!",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado:  "Assim que você sai da escola, percebe que sua cidade está diferente: agora ela é toda conectada. Câmeras, sensores, inteligência artificial controlando o trânsito, os transportes, a iluminação... Tudo parece saber exatamente onde você está e para onde vai. A cidade pensa por você Qual é o seu primeiro pensamento?",
        alternativas: [
            {
                texto: "Uau! Finalmente a tecnologia trabalhando a nosso favor. Agora tudo funciona melhor e com mais segurança.",
            },
            {
                texto: "Essa cidade sabe demais sobre mim... E se um dia isso for usado contra as pessoas?",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Após a entrega do trabalho escrito, a professora promove um debate na turma. Todos comentam como fizeram a pesquisa e logo surge uma pergunta que causa discussão: com tantas tecnologias nas cidades, qual será o impacto disso na vida das pessoas no futuro? Mais conforto ou mais controle? E você, o que pensa sobre isso?",
        alternativas: [
            {
                texto: "A tecnologia nas cidades vai melhorar tudo: segurança, mobilidade e qualidade de vida. Vamos viver melhor!",
                afirmacao: "afirmação"
            },
            {
                texto: "Com tanta vigilância, a liberdade pode desaparecer. Seremos monitorados o tempo todo, como em um reality show.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Ao final da discussão, a professora propôs um desafio: criar uma imagem no computador que representasse o que você pensa sobre o uso da tecnologia nas cidades. Você se lembra de tudo o que foi falado — sensores, câmeras, algoritmos, inteligência artificial decidindo o que acontece ao seu redor.E agora, o que você decide mostrar?",
        alternativas: [
            {
                texto: "Uma cidade iluminada, verde e conectada, onde a tecnologia torna tudo mais inteligente, seguro e eficiente.",
                afirmacao: "afirmação"
            },
            {
                texto:  "Uma cidade cheia de câmeras e torres, com olhos digitais em cada canto, mostrando que estamos sempre sendo observados.",
                afirmacao: "afirmação"
            }
        ]
    },
    {
        enunciado: "Você está em um grupo que precisa entregar um trabalho sobre como a tecnologia transforma a vida nas cidades. O prazo está apertado e um dos colegas decide copiar imagens e textos de um site oficial do governo sobre cidades inteligentes. Tudo parece perfeito  moderno, organizado, cheio de promessas. Mas você percebe que o material mostra só o lado positivo e ignora questões como vigilância, privacidade e desigualdade. O que você faz?",
        alternativas: [
            {
                texto: "Uso o material como base, mas proponho adicionar uma parte crítica: é importante mostrar que nem tudo é tão perfeito quanto parece.",
                afirmacao: "afirmação"
            },
            {
                texto: "Recuso entregar um trabalho que idealiza a tecnologia. Se a cidade está vigiando cada passo nosso, isso precisa ser debatido.",
                afirmacao: "afirmação"
            }
        ]
    },
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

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

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Em 2035...";
    textoResultado.textContent = "No início, ficou desconfiado com tanta tecnologia controlando a cidade. Mas ao entender melhor como tudo funcionava, passou a participar de debates sobre o uso ético da vigilância e dos dados. Hoje, defende que cidades inteligentes só fazem sentido quando colocam as pessoas no centro das decisões — e não apenas os algoritmos.";
    caixaAlternativas.textContent = "";
}

mostraPergunta();
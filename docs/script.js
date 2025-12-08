const textArea = document.getElementById('text-area');
const choicesArea = document.getElementById('choices-area');
const videoElement = document.getElementById('video-cena'); 
let audioAtual = null;
let intervaloDigitacao = null;

// --- ROTEIRO ---
const historia = {
    'inicio': {
        texto: "Ssshhhh... Quem ousa nos acordar? Ah, é um humano interessado em códigos... 🐍",
        audio: 'audio_inicio.mp3', 
        opcoes: [
            { texto: "Sim! Quero aprender Python.", proximo: 'curiosidade' },
            { texto: "Que lugar é este?", proximo: 'lugar' }
        ]
    },
    'curiosidade': {
        texto: "Excelente escolha. Python é a nossa linguagem! É poderosa, rápida e... ssssilenciosa.",
        audio: 'audio_curiosidade.mp3',
        opcoes: [
            { texto: "É difícil de aprender?", proximo: 'dificuldade' }
        ]
    },
    'lugar': {
        texto: "Este é o ninho da lógica! Aqui nós ensinamos humanos a pensarem como máquinas.",
        audio: 'audio_lugar.mp3',
        opcoes: [
            { texto: "E como funciona isso?", proximo: 'dificuldade' }
        ]
    },
    'dificuldade': {
        texto: "Para vocês humanos? É mais fácil que assistir tv! É só conectar os comandos certos.",
        audio: 'audio_facil.mp3',
        opcoes: [
            { texto: "Sério? Quero participar!", proximo: 'convite' },
            { texto: "Qual a idade certa?", proximo: 'idade' }
        ]
    },
    'idade': {
        texto: "Se já tem 10 anos, você já é uma pessoa extremamente pronta para entrar no ninho das cobras. Eai, topa essa aventura???",
        audio: 'audio_idade.mp3',
        opcoes: [
            { texto: "Então eu topo!", proximo: 'convite' }
        ]
    },
    'convite': {
        texto: "Muito bem... Sssseja bem-vindo ao mundo da programação. Inscreva-se abaixo.",
        audio: 'audio_final.mp3',
        final: true
    }
};

// --- FUNÇÃO PRINCIPAL ---

function irPara(capitulo) {
    const dados = historia[capitulo];
    
    // 1. Limpa tudo antes de começar
    choicesArea.innerHTML = ""; 
    textArea.innerHTML = "";
    clearInterval(intervaloDigitacao);

    // 2. Configura e Toca o Áudio
    if (audioAtual) {
        audioAtual.pause(); 
    }
    
    audioAtual = new Audio(dados.audio);
    
    // --- O PULO DO GATO: SINCRONIA ---
    
    // Quando o áudio começar a tocar:
    audioAtual.play().then(() => {
        
        videoElement.currentTime = 0;
        videoElement.play();
        
        iniciarDigitacaoTexto(dados.texto);
    }).catch(error => {
        console.log("Erro ao tocar áudio (navegador bloqueou?):", error);
        videoElement.play();
        iniciarDigitacaoTexto(dados.texto);
    });

    audioAtual.onended = function() {
        videoElement.pause();
        
        clearInterval(intervaloDigitacao);
        textArea.innerHTML = dados.texto; 

        mostrarBotoes(dados);
    };
}

// --- FUNÇÕES AUXILIARES ---

function iniciarDigitacaoTexto(texto) {
    let i = 0;
    intervaloDigitacao = setInterval(() => {
        textArea.innerHTML += texto.charAt(i);
        i++;
        if (i >= texto.length) {
            clearInterval(intervaloDigitacao);
        }
    }, 40); // Velocidade da digitação
}

function mostrarBotoes(dados) {
    if (dados.final) {
        choicesArea.innerHTML = `
            <a href="https://forms.gle/ejA3VGLBXf6D86d37" target="_blank" style="text-decoration:none;">
                <button class="btn-final">📝 INSCREVER NO CURSO</button>
            </a>`;
    } else {
        dados.opcoes.forEach(opcao => {
            const btn = document.createElement('button');
            btn.innerText = opcao.texto;
            btn.onclick = () => irPara(opcao.proximo);
            choicesArea.appendChild(btn);
        });
    }
}

function iniciar() {
    choicesArea.innerHTML = ""; 
    irPara('inicio');
}
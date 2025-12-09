# 🐍 A Toca das Pythons - Convite Interativo

> Uma experiência interativa para apresentar o curso de Python da ONG para jovens de 10 a 17 anos.

![Status](https://img.shields.io/badge/Status-Concluído-success)
![Tech](https://img.shields.io/badge/Tecnologia-HTML%20%7C%20CSS%20%7C%20JS-blue)

## 🎯 O Projeto

Este site funciona como um "Museu da Programação" ou uma exposição interativa. O objetivo é desmistificar a programação, mostrando que ela não é um "bicho de sete cabeças", mas sim algo divertido e acessível.

O utilizador interage com duas cobras (mascotes do Python) que explicam, através de um vídeo sincronizado com áudio e texto, como funciona o curso e a lógica de programação.

## ✨ Funcionalidades

* **🎬 Vídeo Sincronizado:** O vídeo das personagens (cobras) apenas se move quando elas estão a falar.
* **🔊 Dublagem Interativa:** Cada bloco de texto possui um áudio específico que é ativado pela interação do utilizador.
* **⌨️ Efeito Typewriter:** O texto é digitado letra por letra, simulando um RPG clássico.
* **📱 Responsivo:** Funciona em computadores e telemóveis.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estrutura semântica (com uso de tags `<video>` e `<audio>`).
* **CSS3:** Estilização com Flexbox, gradientes e fontes personalizadas (*Press Start 2P*).
* **JavaScript (Vanilla):** Lógica de controle de estado, sincronia de áudio/vídeo e manipulação do DOM.

## 🚀 Como Rodar Localmente

Se quiser testar na sua máquina:

1.  Clone este repositório:
    ```bash
    git clone [https://github.com/SEU-USUARIO/NOME-DO-REPO.git](https://github.com/SEU-USUARIO/NOME-DO-REPO.git)
    ```
2.  Entre na pasta:
    ```bash
    cd NOME-DO-REPO
    ```
3.  Inicie um servidor local (necessário para carregar os áudios corretamente):
    * **Com Python:**
        ```bash
        python -m http.server
        ```
    * **Com VS Code:** Use a extensão *Live Server*.

4.  Aceda no navegador: `http://localhost:8000`

## 📂 Estrutura de Arquivos
├── docs/ 
    ├── index.html # Estrutura principal 
    ├── style.css # Estilos visuais (Tema Dark/Neon) 
    ├── script.js # Lógica do jogo e sincronia
    ├── cobras.mp4 # Vídeo em loop
    ├── audios_gerais.mp3# 
└── README.md

## 📢 Sobre o Curso

**Instrutora:** Anna Julia Santos  
**Foco:** Lógica de Programação & Python

O curso foi desenhado para simplificar conceitos complexos. O cronograma abrange:
* 🔹 **Fundamentos:** Variáveis, loops e condicionais.
* 🔹 **Raciocínio Lógico:** Como resolver problemas com código.
* 🔹 **Projetos Práticos:** Criação de jogos 2D e sites básicos.

---
Desenvolvido com 💙 para o **Instituto Unidos de Paraisópolis**.

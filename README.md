# 🐍 A Toca das Pythons: Interactive Course Invitation

An interactive, story-driven web page that invites **kids and teens (10–17)** to a Python course at **Instituto Unidos de Paraisópolis**, an NGO in São Paulo. Two snake mascots talk to the visitor RPG-style, with voice-over, synced video and a typewriter effect, ending with a sign-up button.

### 👉 [Try it live](https://ajprm.github.io/Convite_Interativo_A_Toca_das_pythons/) *(turn the sound on)*

<p align="center">
  <img src="images/dialogue.png" width="75%"/>
</p>

---

## 🎯 Why I built it

I volunteered as a Python teacher and coordinator at the NGO. Instead of a plain flyer, I wanted an invitation that already *felt* like programming: something interactive that shows coding is fun and approachable, not a "seven-headed beast".

## ✨ Features

- **Branching dialogue**: the visitor chooses questions ("Is it hard?", "What's the right age?") and the story follows different paths
- **Voice-over per scene**: each dialogue block plays its own audio clip
- **Synced animation**: the snake video plays only while the characters are speaking and pauses when the audio ends
- **Typewriter effect**: text appears letter by letter, like a classic RPG
- **Call to action**: the final scene opens the course sign-up form
- **Responsive**: works on desktop and mobile

## 🧠 How it works

The whole conversation is a small **state machine** defined as a JavaScript object. Each scene has its text, audio file and the options that lead to the next scene:

```js
const historia = {
  inicio: {
    texto: "Ssshhhh... Quem ousa nos acordar?...",
    audio: "audio_inicio.mp3",
    opcoes: [
      { texto: "Sim! Quero aprender Python.", proximo: "curiosidade" },
      { texto: "Que lugar é este?",           proximo: "lugar" }
    ]
  },
  // ...
};
```

`irPara(scene)` clears the screen, plays the scene's audio and, **once the audio actually starts**, restarts the video and begins typing the text. When the audio ends (`onended`), it pauses the video, shows the full text and renders the next choices. If the browser blocks autoplay, it falls back gracefully and still shows the text.

## 🛠️ Tech

Vanilla **HTML5** (`<video>`, `<audio>`), **CSS3** (Flexbox, gradients, neon glow, *Press Start 2P* font) and **JavaScript** (DOM manipulation, Audio API, timers). No frameworks, hosted on **GitHub Pages**. The mascot video was generated with AI.

## 🚀 Run locally

```bash
git clone https://github.com/ajprm/Convite_Interativo_A_Toca_das_pythons.git
cd Convite_Interativo_A_Toca_das_pythons/docs
python -m http.server 8000
```

Open `http://localhost:8000`. A local server is needed so the audio files load correctly.

## 📁 Structure

```
docs/                 # Published with GitHub Pages
├── index.html        # Page structure
├── style.css         # Dark/neon theme
├── script.js         # Story, audio/video sync, typewriter effect
├── cobras.mp4        # Mascot video
└── audio_*.mp3       # One voice clip per scene
images/               # Screenshots for this README
```

## 📢 About the course

**Instructor:** Anna Julia Santos · **Focus:** programming logic and Python
Covers variables, loops and conditionals, problem solving with code, and hands-on projects like simple 2D games and websites.

---

Made with 💙 for **Instituto Unidos de Paraisópolis**.

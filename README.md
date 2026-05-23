# 🪢 Jogo da Forca

Jogo da Forca completo em **React + Vite** com três níveis de dificuldade, teclado interativo, forca SVG animada e suporte ao teclado físico.

## ✨ Funcionalidades

- **3 níveis de dificuldade**: Fácil (7 tentativas), Médio (6), Difícil (5)
- **60 palavras** com dicas — 20 por nível
- **Forca SVG** que se monta progressivamente
- **Teclado virtual** com feedback visual (acerto / erro)
- **Suporte ao teclado físico** (A–Z)
- **Animações** de entrada, erro (shake), letras reveladas (pop)
- **Modal de resultado** com opção de jogar novamente ou voltar ao menu
- Design escuro com tipografia diferenciada (Syne + DM Mono)
- Totalmente responsivo (mobile e desktop)

## 🗂️ Estrutura do projeto

```
jogo-da-forca/
├── public/
├── src/
│   ├── components/
│   │   ├── Menu.jsx            # Tela de seleção de nível
│   │   ├── Menu.module.css
│   │   ├── Jogo.jsx            # Tela principal do jogo
│   │   ├── Jogo.module.css
│   │   ├── Forca.jsx           # SVG da forca animado
│   │   ├── PalavraDisplay.jsx  # Exibição da palavra (tracinhos)
│   │   ├── PalavraDisplay.module.css
│   │   ├── Teclado.jsx         # Teclado A–Z interativo
│   │   ├── Teclado.module.css
│   │   ├── Resultado.jsx       # Modal de vitória/derrota
│   │   └── Resultado.module.css
│   ├── data/
│   │   └── palavras.js         # Banco de palavras e configurações
│   ├── hooks/
│   │   └── useGame.js          # Lógica do jogo (hook customizado)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               # Variáveis globais e animações
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🚀 Como rodar

### Pré-requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
git clone https://github.com/seu-usuario/jogo-da-forca.git
cd jogo-da-forca
npm install
npm run dev
```

Abra [http://localhost:5173](http://localhost:5173) no navegador.

### Build para produção

```bash
npm run build
npm run preview
```

## 🎮 Como jogar

1. Escolha um nível de dificuldade no menu
2. Uma palavra aleatória é sorteada (com dica de contexto)
3. Clique nas letras do teclado **ou** pressione teclas do teclado físico
4. Acerte a palavra antes de usar todas as tentativas
5. Ao terminar, jogue novamente no mesmo nível ou volte ao menu

## 🛠️ Tecnologias

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- CSS Modules
- Google Fonts (Syne + DM Mono)

## 📄 Licença

MIT

# alice.dev — Portfólio Interativo (AliceOS)

Portfólio interativo em estilo mesa Y2K para **Alice Xavier Tavares** (Engenharia de Software — Back-end & Arquitetura, com diferenciais em Dados, IA e Automação).

## Estrutura do Projeto

```text
portfolio-alice/
├── index.html          # Estrutura principal e templates das janelas do AliceOS
├── css/
│   ├── tokens.css      # Paleta, tipografia, HUD e variáveis de luz/tema
│   ├── desk.css        # Palco responsivo sem cortes, teclado 3D, mouse, cerejeiras e hotspots
│   └── os.css          # Desktop AliceOS, janelas arrastáveis, apps e barra de tarefas
├── js/
│   ├── data.js         # Dados centralizados (experiências, projetos, galeria, faixas, cores)
│   ├── audio.js        # Engine Web Audio (som de tecla mecânica + Lo-Fi Synth)
│   ├── desk.js         # Interações da mesa (escala, cerejeiras, luminária, teclado, mouse, relógio)
│   ├── os.js           # Gerenciador de janelas do AliceOS, terminal, galeria, recados e i18n PT/EN
│   └── main.js         # Inicialização do estado e módulos
└── Componetes/
    ├── mesa-alice.jpg  # Ilustração vetorial em alta resolução (2752x1536)
    └── mouse.png       # Sprite do mouse acompanhando o cursor
```

## Como rodar

1. Copie suas fotos e currículo (`foto.jpeg`, `Campus party.jpeg`, `campus paty.jpeg`, `grupo do coday.jpeg`, `coday com representantes da extreme group.jpeg`, `bsides.jpeg`, `estudos1.jpeg`, `CURRICULO_AliceXavier.pdf`) para dentro da pasta `Componetes/`.
2. Abra `index.html` diretamente no navegador (ou com Live Server / GitHub Pages).

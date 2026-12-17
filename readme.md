# alice.dev — Portfólio Interativo (AliceOS)

Portfólio interativo em estilo mesa Y2K para **Alice Xavier Tavares** (Engenharia de Software — Back-end & Arquitetura, com diferenciais em Dados, IA e Automação).

**Acesse:** https://alicextdev.github.io/alice_portfolio/

## Projetos em destaque

| Projeto | Stack | Link |
| --- | --- | --- |
| **Tinta & Neblina** — jogo de investigação (Londres, 1889), jogável no Arcade do AliceOS | React, TypeScript, Vite, Zod, Vitest, Playwright | [GitHub](https://github.com/AlicextDev/tinta-neblina) |
| **ClosetMe** — guarda-roupa digital com IA e provador virtual | React Native, Expo, TypeScript, Supabase, Gemini | [GitHub](https://github.com/AlicextDev/ClosetMe) |
| **Marqê** — SaaS de agendamento para profissionais de beleza | Next.js, TypeScript, Supabase, Tailwind, Cloudflare | Repositório privado |
| **FarmáciaSUS** — estoque de medicamentos com OCR (Coday) | ServiceNow, Flow Designer, APIs REST | Projeto corporativo |
| **Análise de Churn Rate** | Python, Pandas | [GitHub](https://github.com/AlicextDev/Python-Insights-Analisando-Dados-com-Python) |
| **Automação de Processos & Relatórios** | Python, PyAutoGUI, Pandas | [GitHub](https://github.com/AlicextDev/Python-Power-Up-Automa-o-de-Tarefas) |
| **IA & Previsão de Credit Scoring** | Python, scikit-learn | [GitHub](https://github.com/AlicextDev/Python-IA-Intelig-ncia-Artificial-e-Previs-es) |
| **Estudo da Raposa** — plataforma de estudos | JavaScript, Node.js, SQL | [GitHub](https://github.com/AlicextDev/Fox-Study) |

## Estrutura do Projeto

```text
alice_portfolio/
├── index.html          # Estrutura principal e templates das janelas do AliceOS
├── css/
│   ├── tokens.css      # Paleta, tipografia, HUD e variáveis de luz/tema
│   ├── desk.css        # Palco responsivo sem cortes, teclado 3D, mouse, cerejeiras e hotspots
│   └── os.css          # Desktop AliceOS, janelas arrastáveis, apps e barra de tarefas
├── js/
│   ├── data.js         # Dados centralizados (experiências, projetos, galeria, faixas, cores)
│   ├── audio.js        # Engine Web Audio (som de tecla mecânica + Lo-Fi Synth)
│   ├── desk.js         # Interações da mesa (escala, cerejeiras, luminária, teclado, mouse, relógio)
│   ├── os.js           # Gerenciador de janelas do AliceOS, terminal, galeria e i18n PT/EN
│   └── main.js         # Inicialização do estado e módulos
├── jogos/
│   └── tinta-neblina/  # Protótipo jogável do Tinta & Neblina, aberto na janela Arcade
└── Componetes/         # Ilustração da mesa, sprite do mouse, fotos das vivências e currículo
```

Para adicionar ou editar um projeto, mude a lista `projects` em `js/data.js`.
O campo opcional `arcade: true` mostra o botão "Jogar no Arcade" e `note` mostra um aviso no lugar do link.

## Como rodar

Abra `index.html` diretamente no navegador (ou use Live Server / GitHub Pages). Não há dependências para instalar.

## Em breve

- **Currículo:** nova versão em PDF.

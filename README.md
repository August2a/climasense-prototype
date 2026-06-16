# ClimaSense — Protótipo de Interface Mobile

Protótipo navegável de alta fidelidade do aplicativo **ClimaSense**, desenvolvido como artefato de apresentação para a Global Solution 2026 (FIAP — 2TDSOR).

---

## Visão Geral

ClimaSense é uma plataforma de monitoramento climático e alerta precoce para municípios brasileiros, alinhada ao **ODS 13 da ONU** — Ação Contra a Mudança Global do Clima.

Protótipo implementado como SPA multi-arquivo em HTML, CSS e JavaScript puro — sem frameworks, sem build step, sem dependências externas.

---

## Estrutura do Projeto

```
climasense-prototype/
├── index.html              ← Splash (ponto de entrada)
├── README.md               ← Este arquivo
└── screens/
    ├── home.html           ← Dashboard principal
    ├── alertas.html        ← Central de alertas
    ├── detalhe-alerta.html ← Detalhe de alerta (Push)
    ├── mapa.html           ← Mapa de risco climático
    ├── aprender.html       ← Biblioteca educativa
    ├── artigo.html         ← Leitura de artigo (Push)
    ├── reportar.html       ← Formulário de reporte (Push)
    ├── perfil.html         ← Configurações e contribuições
    └── assets/
        ├── style.css       ← Design system compartilhado
        └── app.js          ← Interações de formulário
```

---

## Como Executar

```bash
git clone https://github.com/<seu-usuario>/climasense-prototype.git
cd climasense-prototype
open index.html   # macOS  |  xdg-open index.html (Linux)  |  start index.html (Windows)
```

Funciona offline — todos os links são relativos entre arquivos locais.

---

## Telas

| Arquivo | Tipo | Descrição |
|---------|------|-----------|
| `index.html` | Raiz | Splash com animação e auto-redirect |
| `screens/home.html` | Tab | Risco do dia, estatísticas e alertas recentes |
| `screens/alertas.html` | Tab | Alertas por criticidade |
| `screens/detalhe-alerta.html` | Push | Mapa de impacto, causa e ações recomendadas |
| `screens/mapa.html` | Tab | Mapa de calor com filtros e sensores IoT |
| `screens/aprender.html` | Tab | Cards educativos sobre ODS 13 |
| `screens/artigo.html` | Push | Artigo de leitura com citação de fonte |
| `screens/reportar.html` | Push | Formulário de ocorrência |
| `screens/perfil.html` | Tab | Notificações, métricas e conquistas |

---

## Informações Acadêmicas

| Campo | Valor |
|-------|-------|
| Aluno | Sergio Augusto de Araujo Silva |
| RM | 559283 |
| Turma | 2TDSOR — FIAP |
| Entrega | Global Solution — 2º Semestre 2026 |
| ODS | 13 — Ação Contra a Mudança Global do Clima |

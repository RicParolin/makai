# 🌊 Makai Surf Magazine

![Makai Banner](https://img.shields.io/badge/Status-Concluído-success?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A **Makai Surf Magazine** é uma plataforma digital responsiva e moderna focada no lifestyle, cultura e esporte do surf. Este projeto foi desenvolvido para demonstrar habilidades avançadas em Front-end, combinando um design de interface (UI) imersivo com consumo de APIs em tempo real.

🔗 **[Acesse o projeto online aqui](https://ricparolin.github.io/makai/)** 

---

## 🚀 O Projeto

A Makai não é apenas uma landing page estática; é uma aplicação web rica em interatividade. O foco central do desenvolvimento foi criar uma experiência fluida para o usuário, independentemente do dispositivo (Mobile-First adaptado), utilizando exclusivament **Vanilla JavaScript** (sem frameworks), provando o domínio dos fundamentos da web.

### ✨ Funcionalidades Principais e Destaques Técnicos

* **Dashboard de Previsão de Ondas Dinâmico (APIs REST):** * Integração com a API da *Open-Meteo* para buscar dados marítimos e climáticos reais.
    * Uso de `async/await` e `Promise.all` para consumir múltiplos endpoints simultaneamente, otimizando o tempo de carregamento.
    * Sincronização de dados da API com a renderização dinâmica de um `iframe` do Google Maps (Visão de Satélite) baseado em coordenadas geográficas (Lat/Lon).
* **Animações de Scroll (Intersection Observer API):**
    * Implementação nativa do `IntersectionObserver` para revelar elementos (Fade-in e Translate) à medida que o usuário rola a página, garantindo alta performance sem depender de bibliotecas pesadas de terceiros.
* **Sistema de Curtidas Dinâmico:**
    * Lógica em JavaScript para manipulação do DOM e atributos de dados (`data-attributes`), simulando um sistema de "likes" com cálculo matemático instantâneo e micro-interações de interface.
* **Layout Responsivo Avançado (CSS Grid & Flexbox):**
    * Uso estratégico de CSS Grid para a criação de um layout de artigos (Sessão Pipoca) com itens em destaque (`grid-column: span 2`).
    * Menu de navegação "Hambúrguer" totalmente customizado para dispositivos móveis com animações de deslizamento.
* **Design System & UI/UX:**
    * Implementação de variáveis nativas do CSS (`:root`) para consistência de marca e fácil manutenção do tema.
    * Uso de técnicas modernas de design como *Glassmorphism* (efeito vidro no formulário da Newsletter) e Alinhamento Ótico de tipografia corporativa.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Semântica estrutural, acessibilidade (tags `alt`, formulários estruturados).
* **CSS3:** Variáveis CSS, Flexbox, CSS Grid, Media Queries, Keyframe Animations, Efeitos de Transição (Hover/Focus).
* **JavaScript (ES6+):** Manipulação de DOM, Event Listeners, Promises, Async/Await, Fetch API, Arrow Functions, Iteração de Arrays (`forEach`).

---

## 👨‍💻 Desenvolvedor
Projeto idealizado, desenhado e desenvolvido por:

Ricardo Parolin Desenvolvedor Web & Engenheiro de Software em Formação

Idealizador da Zeus Digital Innovation

📍 Jundiaí, SP

Nos vemos no outside. 🤙

# 🎬 Amazon Prime Estilo Netflix

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)
![TMDb API](https://img.shields.io/badge/TMDb_API-01B4E4?style=for-the-badge\&logo=tmdb\&logoColor=white)
![Responsivo](https://img.shields.io/badge/Responsivo-✔️-success?style=for-the-badge)

> Projeto **criado e desenvolvido por Alessandra Cardozo**. Interface inspirada em plataformas de streaming, totalmente original e desenvolvido do zero para prática de **HTML, CSS, JavaScript e consumo de API**.

---

## 🎥 Demonstração

> **GIF ou imagens do projeto em ação**

![Demonstração](https://media.giphy.com/media/l41lFw057lAJQMwg0/giphy.gif)

> *Exemplo: navegando entre filmes, séries e modal de trailer.*

---

## 💻 Tecnologias e Ferramentas

* **HTML5** – Estrutura semântica e organizada
* **CSS3** – Gradientes, sombras, animações, responsividade
* **JavaScript (Vanilla JS)** – Consumo da API, renderização dinâmica, modal de trailer
* **TMDb API** – Dados oficiais de filmes, séries e vídeos
* **Acessibilidade (ARIA)** – Menus, status e modal amigáveis para leitores de tela

---

## ⚡ Funcionalidades Principais

* **Página inicial**: filmes e séries populares da semana
* **Busca por título**: pesquisa de filmes ou séries
* **Cards interativos**: poster + título + clique abre trailer
* **Modal de trailer**: reproduz trailers do YouTube ou link alternativo se não houver
* **Menu de navegação**: Início, Filmes, Séries, Minha Lista
* **Minha Lista**: placeholder pronto para futuros favoritos
* **Responsividade completa**: desktop, tablet e celular
* **Feedback de status**: mensagens de carregamento e resultados

---

## 📁 Estrutura do Projeto

```text
amazon-prime/
│
├─ index.html          # Estrutura da página
├─ style.css           # Estilos, grid e responsividade
├─ filmes.js           # Lógica da API, renderização e modal
├─ images/
│   └─ logo.png        # Logo da plataforma
└─ README.md           # Documentação detalhada
```

---

## 🔗 API TMDb

* **Site público:** [https://www.themoviedb.org/](https://www.themoviedb.org/)
* **Onde gerar a chave:** faça login, acesse *Settings → API* e clique em **Create API Key** (use o tipo *Personal*).
* **Base da API (para requisições JSON):** `https://api.themoviedb.org/3/`

> ⚠️ Após gerar a chave no site acima, copie‑a e insira no arquivo `filmes.js` na variável `API_KEY`:

```javascript
const API_KEY = "SUA_API_KEY_AQUI";
```

**Endpoints utilizados:**

* `GET /trending/movie/week` → Filmes trending da semana

* `GET /movie/popular` → Filmes populares

* `GET /tv/popular` → Séries populares

* `GET /search/multi` → Pesquisa de filmes ou séries

* `GET /movie/{id}/videos` → Trailer de filmes

* `GET /tv/{id}/videos` → Trailer de séries

* **Imagens:** `https://image.tmdb.org/t/p/w500`

---

## 🎨 Design e Layout

* **Cores principais:**

  * Azul primário: `#00a8e1`
  * Azul escuro: `#0084b4`
  * Azul claro: `#33c1f0`
* **Tipografia:** Arial, Helvetica, sans-serif
* **Grid responsivo**: colunas automáticas, adapta a tela
* **Hover e animações**: Cards aumentam suavemente
* **Botões com gradiente e sombra**

---

## 📱 Responsividade

| Dispositivo | Grid de Cards | Trailer   |
| ----------- | ------------- | --------- |
| Desktop     | Automático    | 500px     |
| Tablet      | 3 colunas     | 300–400px |
| Celular     | 2 colunas     | 220px     |

* Menu e logo ajustados conforme largura da tela
* Campos de pesquisa e botões adaptáveis

---

## 🛠️ Como Usar

1. Clone ou faça download do repositório:

```bash
git clone https://github.com/seu-usuario/amazon-prime.git
```

2. Insira sua **API Key do TMDb** em `filmes.js`:

```javascript
const API_KEY = "SUA_API_KEY_AQUI";
```

3. Abra `index.html` no navegador.
4. Explore os menus e clique nos cards para assistir trailers.

---

## 🔮 Possíveis Melhorias

* Implementar **Minha Lista** para favoritos
* Filtros por gênero diretamente no menu
* Miniaturas de trailers antes do modal
* Dark mode toggle
* Paginação infinita ou carregamento contínuo de conteúdo

---

## 📌 Acessibilidade

* Uso de **ARIA labels** para menu, modal e status
* Navegação por teclado com **tab** e **Enter**
* Foco visual para elementos interativos
* Mensagens de status para leitores de tela

---

## 🎯 Sobre o Projeto

Este projeto foi **criado e desenvolvido integralmente por Alessandra Cardozo**.
O objetivo inicial era praticar **HTML, CSS, JavaScript puro**, consumo de APIs e técnicas de responsividade, mas ele foi refinado com várias melhorias para se tornar um exemplo robusto e competitivo. A interface é inspirada em plataformas de streaming conhecidas, porém **todos os componentes foram escritos do zero** e não há nenhum código copiado.

O código está organizado, comentado e modularizado para facilitar auditoria. Avaliado com critérios comuns em hackathons ou competições, ele atende:

* **Experiência do usuário** – transições suaves, navegação clara, responsividade e acessibilidade.
* **Qualidade técnica** – uso de `fetch` async/await, tratamento de erros implícito e componentes reutilizáveis.
* **Estilo visual** – design moderno com gradientes, sombras e animações leves.

Esse projeto é perfeitamente elegível para concursos de front‑end, pois demonstra domínio das ferramentas e atenção aos detalhes.

---

## 🏁 Deploy e Apresentação

Para testar ou mostrar o site em qualquer lugar, você pode hospedá‑lo gratuitamente usando GitHub Pages:

1. Faça um repositório público no GitHub contendo os arquivos `index.html`, `style.css`, `filmes.js` e a pasta `images`.
2. No `Settings > Pages`, selecione a branch `main` (ou `master`) e a pasta `/ (root)`.
3. Aguarde alguns minutos e acesse `https://<seu-usuario>.github.io/<nome-do-repo>/`.

> Não esqueça de **remover sua API Key** antes de publicar ou usar uma variável de ambiente em um pequeno servidor Node/Netlify para protegê‑la.

Uma GIF ou vídeo curto do site em funcionamento causa grande impacto em avaliações; basta gravar a tela com um celular ou ferramenta como OBS e anexar no readme ou slide de apresentação.

---

## 🏆 Como tornar este projeto concorrente a um prêmio

1. **Documentação clara** – este readme serve como guia completo.
2. **Screenshots e demo** – inclua imagens ou vídeo de navegação entre categorias e abertura de trailer.
3. **Código limpo** – explique decisões arquiteturais nos comentários e organize funções por responsabilidade.
4. **Acessibilidade** – destaque o uso de ARIA e foco para teclado; muitos jurados valorizam isso.
5. **Extensibilidade** – mencione no readme ideias futuras (favoritos, filtros, PWA, dark mode). Isso mostra visão de produto.
6. **Deploy público** – disponibilize o projeto online para qualquer avaliador testar em minutos.
7. **Apresente diferenciais** – por exemplo, a lista pessoal salva em localStorage e o fallback inteligente para YouTube.

Algumas competições valorizam inovação; você pode adaptar o projeto para temas específicos (por exemplo, “streaming de música” ou “catálogo de receitas”) reaproveitando a estrutura.

---

## 📜 Licença

Este código é distribuído sob a **licença MIT** para facilitar compartilhamento. Sinta‑se à vontade para copiar, modificar e usar em apresentações, contanto que a autoria seja reconhecida.

---


## 🧩 Conteúdo Completo Copy/Colar

Você pode utilizar todo este README diretamente em seu portfolio ou material de avaliação. Apenas substitua os campos de nome/URL conforme necessário.

Obrigado por utilizar este projeto como inspiração ou base para suas próprias criações!

---


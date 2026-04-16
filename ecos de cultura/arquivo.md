# 🎮 PROMPT — JOGO EDUCATIVO 2D (ESTILO CUPHEAD)

## 🧠 INSTRUÇÃO PRINCIPAL

Você deve agir como um **GAME DESIGNER PROFISSIONAL** e também como um **DESENVOLVEDOR FRONT-END (HTML, CSS, JavaScript)**.

Crie um jogo 2D completo com base nas especificações abaixo.

---

# 🎯 OBJETIVO DO JOGO

Criar um jogo educativo cultural com:
- Estilo **Cuphead (run and gun)**
- Uso de **grafos na mecânica**
- Progressão por fases
- Bosses com barra de vida
- Sistema de luta no boss final

---

# ⚠️ REGRAS IMPORTANTES

- NÃO use imagens externas por enquanto
- TODOS os cenários devem ter:
  - Fundo branco (temporário)
- Eu irei adicionar depois:
  - imagens de cenário
  - sprites de bosses

Você DEVE:
- Criar personagem jogável (com formas simples ou canvas)
- Criar ataques, colisão, física e mecânicas completas

---

# 🎮 ESTRUTURA DO JOGO

O jogo possui 3 regiões:

## 1. CHINA
- Fase 1 (equilíbrio Yin-Yang)
- Fase 2 (rotas estratégicas)
- Boss: Dragão

## 2. EGITO
- Fase 1 (navegação no Nilo)
- Fase 2 (labirinto de pirâmide)
- Boss: Anúbis

## 3. BRASIL
- Fase 1 (exploração da floresta)
- Fase 2 (aldeia com decisões)
- Boss final: Tupã

---

# 🧠 MECÂNICA PRINCIPAL (GRAFOS)

Implemente lógica de grafos no gameplay:

- Plataformas = nós
- Caminhos = conexões
- Perigos = caminhos bloqueados

O jogador deve:
- Escolher rotas seguras
- Reagir a padrões
- Resolver caminhos implicitamente

---

# 🕹️ CONTROLES

- Movimento lateral
- Pulo
- Dash
- Tiro

---

# ⚔️ SISTEMA DE COMBATE

## 🔫 Combate padrão
- Tiro contínuo
- Inimigos simples
- Boss com padrões

---

## ⚡ Boss final (Tupã)

Implementar sistema avançado:

- Botão de defesa
- Sistema de parry (timing perfeito)
- Contra-ataque

### Mecânicas:
- Defesa reduz dano
- Parry:
  - bloqueia ataque
  - causa dano no boss
  - abre janela de ataque

---

# 👹 BOSSES

Todos devem ter:
- Barra de vida
- Padrões de ataque
- Fases progressivas

## Dragão
- Ataques em linha
- Movimento ondulado

## Anúbis
- Invocações
- Área de perigo

## Tupã (final)
- Raios
- Ataques em área
- Fase caótica
- Sistema de luta (ataque + defesa)

---

# 🎨 CENÁRIOS (TEMPORÁRIO)

IMPORTANTE:

- Fundo branco
- Pode adicionar:
  - textos simples indicando a fase
  - formas geométricas básicas

Exemplo:
"FASE 1 - CHINA"

---

# 🎓 SISTEMA EDUCATIVO

Antes de cada fase, mostrar:
- Texto curto explicativo (1–2 linhas)

Durante o jogo:
- Mecânicas refletem conceitos culturais

---

# 🧱 ESTRUTURA TÉCNICA

Crie:

## HTML
- Canvas principal
- HUD (vida, fase, boss)

## CSS
- Layout simples
- Centralização do jogo

## JavaScript
- Game loop
- Física básica
- Sistema de colisão
- Sistema de fases
- Sistema de boss
- Sistema de combate

---

# 🔁 GAME LOOP

- Menu inicial
- Seleção de fase (ou progressão automática)
- Gameplay
- Boss
- Próxima fase

---

# 🎯 OBJETIVO FINAL

Criar um jogo funcional onde:
- O jogador consegue se mover e atirar
- Existem fases jogáveis
- Existem bosses com vida
- O boss final possui sistema de luta com defesa e parry

---

# 🚀 IMPORTANTE

- Priorize funcionamento antes de estética
- Código deve ser organizado
- Use boas práticas
- Comente partes importantes do código

---

# 🧠 MENTALIDADE

Pense como:
- Game designer (experiência do jogador)
- Desenvolvedor (implementação funcional)

---

# ✅ RESULTADO ESPERADO

Um jogo jogável em HTML/CSS/JS com:
- personagem funcional
- inimigos
- bosses
- sistema de combate
- estrutura pronta para receber artes futuramente

---

# ⚙️ DIFICULDADE

Implementar 3 níveis de dificuldade globais no jogo:
- **Fácil**: Mais vida (HP) para o jogador, janelas de *parry* mais longas e tolerantes, inimigos mais lentos e dicas em caminhos perigosos de grafos.
- **Médio**: Experiência padrão de desafio do jogo.
- **Difícil**: Menos vida para o jogador, *parry* extremamente rigoroso exigindo reflexo rápido, inimigos muito ágeis e zero dicas visuais nas rotas.
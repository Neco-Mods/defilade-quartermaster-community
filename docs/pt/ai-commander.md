# Comandante da IA

Os lados do computador também usam o Quartermaster: compram os veículos, disparam os mísseis e a artilharia, montam baterias e buscam os destroços.

![Veículos da garagem que o computador comprou, junto à base dele](../img/ai-commander-army.png)

> **Novo.** Visto funcionando em algumas partidas, ainda sem balanceamento.

## O que eles fazem

- **Compram** tanques, transportes de tropa, artilharia, defesa aérea, helicópteros e um veículo de resgate, nas próprias fábricas e helipontos e com o próprio suprimento. O comandante do jogo fica com a maior parte da renda para as compras dele.
- **Disparam mísseis** em veículos que viram, também em movimento.
- **Disparam artilharia** em grupos que viram, nunca ao lado dos próprios homens.
- **Montam** um NASAMS, Patriot ou S-400 perto de uma das bases, e mudam de lugar se ela cair.
- **Explodem uma ponte** só para deter um ataque que não conseguem segurar: engenheiros colocam as cargas, e ela cai quando o inimigo chega. No máximo duas por partida, nunca a última, e nunca com gente deles do outro lado.
- **Buscam destroços** com o M88A1 e consertam perto de uma base.

Eles só sabem o que o lado deles viu, e pagam os mesmos preços que você.

## Que lado recebe o quê

Um comandante da BLUFOR, contra você ou ao seu lado, compra os veículos americanos; um da REDFOR compra os russos. **Nenhum recebe veículo do outro lado.** Os dois também podem ter aeródromo e as aeronaves do lado deles, com **The enemy has aircraft too** ligado: veja [Apoio aéreo](air-support.md).

Um comandante aliado precisa ter suprimento próprio. Ele nunca gasta o seu nem move as suas unidades.

## Configurações

<!-- settings:ai_commander -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **The enemy uses them** | ligado |  | Lados contra você comandados pelo computador. |
| **Allies use them** | ligado |  | Comandantes do computador do seu lado. Gastam o suprimento deles, nunca o seu, e não mexem nas suas unidades. |
| **How much they buy (% of income)** | 30 | 0 a 100 | A parte do suprimento que entra que pode ir para os veículos do Quartermaster. O resto fica com o comandante do próprio jogo. 0: não compram nada e usam o que têm. |
| **Tanks and troop carriers** | ligado |  | Podem comprar. |
| **Missiles on vehicles** | ligado |  | Veículos com lançador recebem ordem de atirar em veículos que o lado deles viu, também em movimento. |
| **Artillery** | ligado |  | Podem comprar obuseiros e HIMARS e atirar em grupos que o lado deles viu, longe dos próprios homens. |
| **Air defence** | ligado |  | Podem comprar defesa aérea e montar baterias perto das bases. |
| **Helicopters** | ligado |  | Podem comprar helicópteros quando há um heliponto livre. Quem os pilota é o comandante do jogo. |
| **Recovery** | ligado |  | Podem comprar um veículo de resgate e buscar os próprios destroços para consertar perto de uma base. |
| **Bridges** | ligado |  | Engenheiros podem minar uma ponte para deter um ataque que o lado deles não segura, e explodi-la quando o inimigo chega. No máximo duas por partida, nunca a última. |
<!-- /settings -->

## Bom saber

- O que já compraram continua em campo quando você desliga esta função.
- Não faz nada na campanha nem no sandbox.

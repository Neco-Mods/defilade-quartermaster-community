# Infantaria

Mais para os seus esquadrões, no card deles: snipers com munição anticarro, engenheiros que explodem pontes. Cada parte tem o seu próprio interruptor no painel.

## AT Bullets

Dá aos franco-atiradores algumas balas antitanque. Elas não destroem um veículo, mas podem matar o motorista e deixá-lo parado.

![Cantos verdes em volta de um veículo inimigo ao alcance](../img/at-bullets-aim.png)

### Dar o tiro

1. Selecione um ou mais franco-atiradores. **AT BULLETS** aparece no card deles, com as balas que restam.
2. Aperte o botão.
3. Aponte para um veículo terrestre inimigo e olhe os cantos em volta dele:
   - **Verde**: um dos selecionados pode atirar. A distância aparece.
   - **Vermelho**: ninguém pode, e o motivo aparece: longe demais, sem linha de tiro limpa ou sem balas.
4. Clique no veículo. Atira o franco-atirador mais próximo que puder.

O botão direito, <kbd>Esc</kbd> ou um clique no chão vazio cancela.

### O que um acerto faz

Cada acerto tem uma chance de matar o motorista, 20% de início. Sem motorista o veículo para. Quando não houver mais ninguém dentro, dá para [capturá-lo](crew.md#capturar-um-veiculo).

### Configurações

<!-- settings:at_bullets -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Chance to kill the driver (%)** | 20 | 0 a 100 | Chance de cada acerto matar o motorista. |
| **Rounds per sniper** | 14 | 1 a 100 | Quantas balas antitanque cada franco-atirador leva. Elas não são repostas. |
<!-- /settings -->

### Bom saber

- As balas são de cada homem e não são repostas.
- O alcance é o da visão do próprio franco-atirador.
- Não funciona em helicópteros.

## Blow Bridges

Seus engenheiros explodem uma ponte: colocam uma carga em cada vão, recuam, e você escolhe a hora de detonar.

![Engenheiros colocando cargas em uma ponte](../img/blow-bridges.png)

### Como usar

1. Selecione um squad com engenheiros.
2. Aperte **BLOW BRIDGE** no card do squad e clique em uma ponte. `Esc` ou o botão direito desiste.
3. Os engenheiros dividem os vãos entre si e cada um trabalha em uma carga. Os outros homens da seleção fazem a cobertura dos dois lados da ponte.
4. Com todas as cargas no lugar, todos recuam uns 45 m, para o lado de onde vieram.

Os quadrados sobre a ponte mostram cada carga: vazia, em andamento, no lugar.

### Como detonar

Clique com o botão direito na placa sobre a ponte, **READY TO BLOW**. O menu vale só para aquela ponte, e ninguém precisa estar selecionado:

| Botão | O que faz |
|---|---|
| **DETONATE** | Detona as cargas na hora. Se houver homens ou veículos seus na ponte ou ao lado de uma carga, pede que você aperte de novo. |
| **START TIMER** | As cargas explodem quando o tempo acaba; a contagem aparece sobre a ponte. Aperte de novo para parar. |
| **FUSE** | O tempo do timer desta ponte: 10 s, 30 s, 1, 2 ou 5 minutos. |

Você pode armar várias pontes e explodir cada uma quando quiser.

Não precisa esperar a última carga: o menu também abre em **CHARGES 2/4** e derruba os dois vãos que estão prontos.

> O timer não pergunta antes de explodir. Quem estiver na ponte vai junto.

### Bom saber

- As cargas no lugar continuam lá mesmo que os engenheiros morram.
- Dê outra ordem a um dos homens e ele larga o trabalho.
- Não tem volta: um vão derrubado fica no chão até o fim da partida.

### Configurações

<!-- settings:blow_bridges -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Time to place a charge (s)** | 10 | 2 a 60 | Para um engenheiro e um vão. Cada vão da ponte leva uma carga; vários engenheiros dividem os vãos. |
| **Fuse of the timer (s)** | 30 | 5 a 600 | O tempo com que cada ponte começa; no menu dela, o botão FUSE muda só o daquela ponte. |
<!-- /settings -->

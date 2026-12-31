# Condução

Quem dirige os seus veículos e como andam juntos: o Copilot dirige cada veículo terrestre, o Comboio de Veículos os move como um só, e os Testes de Motorista os experimentam no sandbox. Cada parte tem o seu próprio interruptor no painel.

## Copilot

Um motorista para cada veículo terrestre, dos dois lados. Mande o veículo como sempre: ele sabe a largura e o comprimento que tem, escolhe um caminho em que cabe e acha outro quando esse está bloqueado. Não há nada para ligar.

![Fechado por caminhões parados, o tanque sai de ré sozinho](../img/copilot-pocket.png)

Num comboio ele também segue o veículo da frente pelo mesmo caminho, mantém distância e espera quem ficou para trás, veja [Vehicle Convoy](driving.md).

Para ver os motoristas trabalhando no sandbox, veja [Driver Tests](driving.md).

### Bom saber

- Cada motorista decide pelo tamanho do próprio veículo e procura 1 m livre de cada lado. Se não houver caminho assim, passa devagar onde couber, e se não couber em lugar nenhum procura outra rota. Se o primeiro passou e ele não cabe, ele contorna e volta para a fila.
- O primeiro prefere as ruas a quintais e matas quando há uma estrada que leva ao lugar, e passa por todos os pontos marcados de uma vez, com curvas abertas. Ele passa perto dos pontos do caminho (até 30 m, se o ponto fica no fundo de uma rua sem saída) e só para no último.
- Se ficar preso, ele dá ré até achar um caminho, e quem está atrás também recua para abrir espaço.
- Se não houver caminho nenhum, ele para antes do obstáculo e continua procurando.
- Onde dois caminhos se cruzam, um espera antes do cruzamento. Dois que vêm de frente vão cada um para a sua direita.
- Um caminhão comprido preso na quina de uma casa manobra, para a frente e de ré, até sair.
- Os motoristas desviam das minas e bombas de estrada que o seu lado **já descobriu**, e param se não houver como contornar. As que ninguém descobriu eles não têm como saber: mande soldados na frente.
- Ele não tenta de novo uma passagem em que não coube, até que algo mude ali. Se todos os caminhos estiverem fechados, ele para, **mantém a ordem** e segue quando um abrir.
- Ele não empurra veículos estacionados. Tanques continuam derrubando o que podem.
- Pontos marcados no caminho são passados sem parar.
- Um veículo mandado sozinho para um lugar dentro de um rio vai até a margem mais próxima dali. Uma ponte leva um sentido de cada vez: quem precisa esperar fica ao lado da estrada, antes dela.
- Um veículo com reboque que você chama de volta quando está numa ponte atravessa, faz a volta na outra margem e retorna.
- Uma escavadeira cavando trincheira dirige sozinha, como no jogo: o motorista só volta a dirigir quando você a manda para outro lugar.
- Para que veículos sozinhos dirijam como no jogo original, desligue *Every vehicle drives itself*.

### Configurações

<!-- settings:copilot -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Every vehicle drives itself** | ligado |  | Cada veículo terrestre, dos dois lados, ganha um motorista próprio assim que é mandado a algum lugar: ele conhece o tamanho do veículo, mantém distância de paredes e de minas descobertas e toma outro caminho onde não cabe. Desligado: só comboios e baterias têm motorista. |
| **Distance in a row (m)** | 10 | 6 a 40 | Do nariz de um veículo à traseira do que vai à frente. O próprio jogo já mantém uns 9 m em velocidade máxima. |
| **Write the driving to the log** | ligado |  | Uma linha por veículo da fila a cada dois segundos, para descobrir o que deu errado. |
<!-- /settings -->

## Comboio

Junta veículos para que uma ordem só mova todos. Eles mantêm a formação, esperam uns pelos outros, levam infantaria e cuidam dos feridos.

![Um comboio na estrada, com o painel dele embaixo](../img/convoy-panel.png)

### Formar um comboio

1. Selecione dois ou mais veículos.
2. Aperte <kbd>Ctrl+G</kbd>, ou **FORM CONVOY** no card dos veículos selecionados.

A partir daí, clicar num deles seleciona o comboio inteiro, e uma ordem de movimento leva todos. O mapa mostra uma seta só, a do líder; para ver a de outro veículo, selecione só ele. O card de cada veículo mostra o lugar dele: o 1 é o líder.

Todos que têm o caminho livre saem **ao mesmo tempo**, e a fila se forma andando. Cada motorista acha sozinho o caminho pelos obstáculos e, se ficar preso, dá ré enquanto os outros abrem espaço: veja [Copilot](driving.md). Uma bateria ocupa seus lugares em turnos, um caminhão depois do outro onde os caminhos se cruzam.

**Atacar**: clique com o botão direito num inimigo. O comboio ataca em grupo: cada veículo capaz de ferir o alvo recebe o seu próprio ponto de tiro, lado a lado conforme a formação e fora da linha de tiro dos outros, e todos avançam juntos. Quem não pode feri-lo fica atrás. Quando o alvo some, o comboio se reúne sozinho na formação. Uma ordem de movimento encerra o ataque na hora. Para mandar um veículo só, selecione-o sozinho (veja a linha ORDER, mais abaixo).

- **Acrescentar veículos**: selecione-os junto com o comboio e forme de novo. A formação, a tática e o ritmo continuam os mesmos.
- **Tirar um**: clique com o botão direito nele na linha ORDER do painel.
- **Desfazer**: <kbd>Ctrl+U</kbd>, ou **BREAK CONVOY**.

### O painel

Ele aparece enquanto há um comboio selecionado.

#### Formação

| Formação | Para que serve |
|---|---|
| COLUMN | Estradas. Fila única no rastro do líder. |
| STAGGERED | Estradas com perigo: veículos deslocados para os lados, para um tiro não parar o seguinte. |
| WEDGE | Avançar até encontrar o inimigo, com fogo para todos os lados. |
| LINE | O assalto, ou uma linha de tiro: lado a lado, todos os canhões para a frente. |
| ECHELON L, ECHELON R | Proteger o flanco esquerdo ou o direito. |

Onde o caminho estreita, como numa ponte ou numa rua, o comboio inteiro vira coluna sozinho antes de chegar lá, na ordem em que os veículos vêm, e ninguém ultrapassa. A formação volta em terreno aberto. Se o comboio parar numa rua, ele fica em coluna ali.

Ao sair de um lugar amontoado, todos arrancam logo. Quem está na frente mas tem lugar mais atrás sai para o lado de fora, deixa os outros passarem pelo meio e entra atrás deles. Se não há espaço para arrumar a formação onde estão parados, ficam como estão e a formam andando.

Na rua, cada veículo armado também vigia um lado: o primeiro olha para a frente, o último para trás, e os outros se alternam entre esquerda e direita. Os veículos cuja arma alcança os andares altos se dividem entre os dois lados. A arma larga o seu lado assim que tem em quem atirar, e depois volta a ele.

#### Tática

Vale a partir da sua próxima ordem.

| Tática | O que o comboio faz |
|---|---|
| NORMAL | Vai direto ao ponto. |
| FLANK L, FLANK R | Abre para um lado e chega ao ponto por ali, fora do alcance dos inimigos que o seu lado já viu, se houver um caminho assim. |
| PINCER | Divide-se em duas metades, uma por flanco. A primeira a dar a volta espera pela outra, um minuto no máximo, e as duas entram juntas. |
| BOUND | Metade para onde enxerga o terreno à frente e dá cobertura enquanto a outra avança; depois trocam. |

O caminho do flanco é escolhido quando você dá a ordem: um inimigo descoberto depois não o muda.

#### Contato

O que o comboio faz sozinho quando é atingido, ou quando um inimigo que o seu lado já viu consegue alcançá-lo.

| Contato | O que o comboio faz |
|---|---|
| PUSH ON | Segue para onde você mandou, com os canhões atirando no caminho. Um comboio novo começa assim. |
| FIGHT | Solta fumaça, abre em linha, os homens descem e se protegem, e ele ataca quem consegue atingi-lo, um de cada vez. Depois segue para onde você mandou. |
| PULL BACK | Solta fumaça, sai do alcance de todos os inimigos que o seu lado já viu e para ali. |

A sua ordem sempre vale mais: ela encerra a reação na hora, e o comboio vai e fica onde você mandar, mesmo sob fogo. Ele volta a reagir sozinho depois de 30 segundos sem ninguém o alcançar ou atingir. Se ninguém sabe quem atirou, o FIGHT abre em linha na direção do tiro e segue viagem quando tudo se acalma.

#### Linha ORDER

Um card por veículo, com o líder primeiro.

- **Clique** num card para selecionar só aquele veículo, com o card e as ordens dele.
- **Arraste** um card sobre outro para trocar os dois de lugar.
- **Botão direito** para tirar o veículo do comboio.

Se um veículo tapa o caminho e não há como contorná-lo, ele passa na frente, mesmo na ordem que você montou. O líder não perde o lugar assim, e a sua ordem volta no próximo comando.

Uma ordem dada a um veículo só o destaca: ele age por conta própria até a sua próxima ordem ao comboio inteiro. Clique com o botão direito num veículo destacado para ele voltar antes disso. <kbd>Alt</kbd>+clique num veículo no mapa também seleciona só ele.

#### Ritmo e distância

São dois pares de botões: mais devagar e mais rápido, mais perto e mais longe. O ritmo é uma parte da velocidade máxima do veículo mais lento. Quem fica para trás corre o quanto pode até alcançar os outros.

### Infantaria protegida

1. Selecione um ou mais esquadrões junto com o comboio.
2. Aperte **COVER** no painel.

Cada esquadrão escolhe um veículo e anda no lado seguro dele, longe do perigo. O comboio desacelera até o passo deles. **RELEASE**, ou qualquer outra ordem ao esquadrão, encerra: os homens liberados ficam onde estão e o comboio segue no próprio ritmo.

No caminho:

- Quem está mancando sobe no veículo mais próximo do comboio que tenha lugar.
- Quando um homem cai, o comboio para atrás de fumaça e dá cobertura. Um veículo que possa levar feridos vai buscá-lo; se não houver, o comboio espera o médico que já estiver a caminho e depois segue.

### Esquadrões embarcados

1. Selecione um ou mais esquadrões junto com o comboio.
2. Aperte **MOUNT** no painel, ao lado de COVER.

Os homens sobem nos veículos do comboio. Um esquadrão fica junto quando cabe num veículo só; se não couber, é dividido no menor número possível. Quem não acha lugar anda protegido, e um aviso diz quantos vão embarcados e quantos vão a pé.

- O comboio **espera** o embarque, mas não para sempre: se ninguém chegar mais perto por 20 segundos, ou depois de um minuto e meio, ele segue, e quem ainda estiver fora anda protegido. Uma ordem de movimento dada nesse meio-tempo é cumprida quando eles estiverem dentro.
- Com todos embarcados, ele anda no ritmo dele. Se alguém for a pé, vai no passo dos homens.
- Uma equipe de morteiro ou de drone em ação termina e recolhe o material antes.
- Lugares em cima dos tanques também contam, e ali os homens vão expostos.

**DISMOUNT**, no mesmo botão, faz todos descerem: os dos veículos selecionados, ou de todos. O comboio para, e eles andam protegidos pelo veículo em que estavam. Quem está mancando continua no lugar, e também a equipe que já vem com um 4x4.

Qualquer ordem dada ao próprio esquadrão vale mais.

#### Os homens no ataque

Quando o comboio ataca algo que pode atirar de volta, os homens não entram embarcados no fogo. Cada veículo que precisa entrar no alcance do alvo faz os seus descerem antes disso, atrás de uma casa ou elevação se houver uma perto do caminho, e eles seguem a pé, protegidos por ele. Esse veículo vai no passo deles; os outros vão na frente até os seus lugares de tiro e dão cobertura.

- Contra caminhões, baterias e construções, eles continuam embarcados. O mesmo vale para quem está num veículo que fica fora do alcance.
- Depois eles continuam a pé, protegidos. Aperte **MOUNT** para embarcarem de novo.

### Quando um veículo quebra

Um veículo que não consegue andar para o comboio.

- Enquanto ele está sendo consertado, o comboio espera.
- Se ninguém estiver consertando, espera dois minutos quando está calmo, ou 20 segundos sob fogo pesado. Depois a tripulação sai e vem junto, e o veículo fica para trás.
- Se ele quebrar de novo no mesmo lugar, até 20 segundos depois do conserto (em água funda, ou ainda sob fogo), o comboio não para por ele outra vez: a tripulação sai e vem junto, e o veículo fica para trás.
- Mandar o comboio seguir faz ele sair na hora.

### Rios

O comboio não entra em água funda. Ele dá a volta por uma ponte de pé, quando existe; senão, para na margem e avisa.

### Helicóptero de apoio

Selecione um helicóptero junto com o comboio e forme de novo. Ele ganha uma linha só dele no alto do painel.

![A linha AIR SUPPORT do painel do comboio](../img/convoy-air.png)

| Botão | O que faz |
|---|---|
| ESCORT | Voa em oito sobre o comboio e vai aonde ele for. |
| STAND DOWN | Volta e ignora as ordens do comboio. |
| QUICK STRIKE | Vem, faz passadas de ataque por 30 segundos a partir da chegada e vai embora. |

Ele ataca veículos e grupos de homens perto do comboio. Só atira de fora do alcance das antiaéreas que conhece, comparado com o alcance dele mesmo contra aquele alvo. Quando é atingido, dispara mais uma vez se puder, foge e evita aquele lugar por um tempo.

Uma ordem dada ao próprio helicóptero o libera do comboio por um minuto.

### Configurações

<!-- settings:convoy -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Spacing (m)** | 18 | 8 a 60 | Distância entre os veículos do comboio. |
| **Select the whole convoy** | ligado |  | Clicar num veículo do comboio seleciona todos, como num esquadrão. |
| **Convoy tags over vehicles** | ligado |  | Uma etiqueta pequena, C1, C1-2, sobre cada veículo, quando o número não puder aparecer no card do jogo. |
| **Convoy panel** | ligado |  | Mostra o painel de formação e tática quando há um comboio selecionado. |
| **Watch all sides in streets** | ligado |  | Em coluna numa rua, cada veículo armado mantém a arma virada para um lado: frente, esquerda, direita ou trás. |
| **Form convoy** | `Ctrl+G` | qualquer tecla | Junta os veículos selecionados (e um helicóptero de apoio) num comboio, ou os acrescenta ao que está selecionado. |
| **Break convoy** | `Ctrl+U` | qualquer tecla | Desfaz todo comboio que tenha um veículo selecionado. |
<!-- /settings -->

### Bom saber

- Recarregar esta feature, ou o Quartermaster inteiro, durante uma partida desfaz os comboios. É só formá-los de novo.
- Rio se atravessa por ponte. No caminho até ela, a formação se fecha em coluna, e do outro lado se abre de novo; por isso os de trás diminuem um bom trecho antes.
- Um veículo que quebra de novo logo onde foi consertado fica para trás, e a tripulação segue com o comboio.

## Driver Tests

Três botões no sandbox para ver os motoristas do [Copilot](driving.md) em ação.

### Como usar

1. No sandbox, aperte **DRIVER TEST ROW** e clique no chão. Segure e arraste para virar a fila.
2. Aparecem até oito veículos diferentes, um atrás do outro.
3. Comece a batalha e mande **só o primeiro** para algum lugar. Os outros seguem.
4. Para ter um obstáculo, coloque um **DRIVER TEST BLOCK** atravessado no caminho: veículos parados com uma passagem no meio. Os estreitos passam, os largos contornam.
5. Para ver **um veículo sozinho**, aperte **DRIVER TEST COURSE**: um veículo comprido e, na frente dele, uma rua de veículos parados sem saída e uma barreira com uma passagem. Comece a batalha e mande esse veículo para o outro lado.

### Bom saber

- Se você mandar um dos outros para algum lugar sozinho, ele sai da fila.
- Se o primeiro for destruído, o segundo assume.
- A fila também pode virar um comboio, como quaisquer outros veículos.

### Configurações

<!-- settings:driver_tests -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Passage in the test block (m)** | 5 | 2 a 12 | Metros livres no meio do DRIVER TEST BLOCK e na barreira do DRIVER TEST COURSE. Um motorista procura 1 m livre de cada lado do veículo; se não houver caminho assim, passa onde couber. |
<!-- /settings -->

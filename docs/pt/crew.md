# Crew

Tripulações que agem como gente: saem do veículo inutilizado, ficam por perto, conseguem o conserto e voltam aos seus postos. Você decide quem embarca e o que capturar.

![A tripulação protegida atrás do tanque parado enquanto um engenheiro conserta](../img/crew-recovery.png)

## Quando um veículo é inutilizado

1. **Eles saem** quando o veículo não consegue nem andar nem atirar.
2. **Eles se escondem** do outro lado dele, ou numa trincheira próxima, fora da linha de tiro.
3. **Alguém conserta**: o engenheiro ou homem de suporte mais próximo ou, na falta deles, alguém da tripulação ou um rifleman.
4. **Eles voltam** quando o veículo anda e atira de novo.

Você não precisa mandar nada disso. Uma ordem sua vem antes: quem está indo a algum lugar, construindo ou lutando é deixado em paz.

Se o veículo for destruído, os sobreviventes procuram outro do seu lado com um posto vazio.

> Um veículo em bom estado que todos deixam sem estar sob fogo conta como deixado de propósito. Ninguém é chamado de volta até alguém embarcar nele de novo.

## Quem ocupa cada posto

| Posto | Quem pode |
|---|---|
| Motorista, atirador | Tripulantes, ou qualquer soldado que você mandar |
| Metralhadora: no teto, ou a do atirador de um veículo leve | Os mesmos, e também riflemen |

Quando vários podem, a ordem é: a tripulação do próprio veículo, outros tripulantes, os demais homens que você mandou e, por último, riflemen. Entre iguais, vai primeiro a maior patente, depois quem está mais perto.

## Colocar homens num veículo

1. Selecione soldados.
2. Clique num veículo seu com um posto vazio.
3. Escolha **BOARD AS CREW**.

![BOARD AS CREW no menu do veículo](../img/crew-board.png)

**NEEDS REPAIR** quer dizer que não há ninguém no veículo e ele está danificado. Conserte primeiro.

## Capturar um veículo

Só dá para capturar um veículo vazio, sem ninguém em nenhum posto.

- **Você manda homens**: selecione soldados, clique no veículo inimigo e escolha **CAPTURE AS CREW**. Ele passa a ser seu quando o primeiro homem entra.
- **Sozinho**: um soldado sem ordens ao lado de um veículo inimigo vazio toma o veículo. Vale para os dois lados, então não deixe os seus vazios perto do inimigo.

## Comprar um substituto

Estacione um veículo com um posto vazio ao lado de um prédio seu que esteja funcionando: fábrica, quartel, tenda médica, FOB ou outpost. Se nenhum tripulante por perto puder ocupar o posto e ninguém estiver atirando no veículo, um homem novo sai do prédio. Ele custa suprimento e 1 de efetivo. O inimigo pode fazer o mesmo.

## Marcador cinza

Um veículo sem motorista mostra um marcador cinza em cima dele, seja de que lado for.

## Configurações

<!-- settings:crew -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Bail out of a wrecked vehicle** | ligado |  | A tripulação sai do veículo que não consegue nem andar nem atirar, para longe do perigo. |
| **Bail out when badly damaged under fire** | desligado |  | Também sai quando a vida do veículo fica abaixo do limite da opção seguinte enquanto ele leva tiros. |
| **Badly damaged below (% hp)** | 25 | 5 a 60 | Usado pela opção acima. |
| **Crew recovery** | ligado |  | Depois de sair, a tripulação fica por perto em vez de ir para casa, se protege, consegue o conserto e volta. |
| **Take cover behind the vehicle** | ligado |  | Quem saiu se esconde do outro lado do veículo, ou numa trincheira, fora da linha de tiro. |
| **Nearby engineers repair** | ligado |  | Engenheiros, suporte e riflemen ao lado de um veículo danificado e parado o consertam. |
| **Repair helpers within (m)** | 30 | 10 a 80 | De que distância são chamados os homens que consertam. |
| **Crewmen called from within (m)** | 40 | 10 a 120 | Tripulantes a pé até esta distância podem ocupar um posto vazio. |
| **Own crew returns from within (m)** | 36 | 10 a 120 | Até que distância do veículo a própria tripulação ainda é chamada de volta. |
| **Crews of destroyed vehicles find another** | ligado |  | Tripulantes que perderam o veículo vão até o mais próximo do lado deles com um posto vazio. |
| **Look for a vehicle within (m)** | 250 | 30 a 1000 | Até onde um tripulante sem veículo procura outro. |
| **Riflemen man machine-gun seats** | ligado |  | Riflemen podem ocupar a metralhadora do teto e o posto de atirador dos veículos de metralhadora, depois dos tripulantes. Nos outros postos, só tripulantes e quem você mandar. |
| **Machine-gun vehicles** | `TECHNICAL`, `MRAP`, `4X4`, `UTILITY` |  | Tipos de veículo cujo atirador usa uma metralhadora, comparados com o nome do tipo. |
| **Only crewmen in crew seats** | ligado |  | A busca do próprio jogo por substitutos não pode pôr outros soldados num posto de tripulante. Na metralhadora, riflemen podem. |
| **Seated men leave their squad** | ligado |  | Quem ocupa um posto entra no esquadrão da tripulação, ou num esquadrão só dele. |
| **Replacement crewmen** | ligado |  | Um veículo parado e em paz ao lado de um prédio seu que funciona (fábrica, quartel, tenda médica, FOB, outpost) recebe um tripulante novo para o posto que ninguém por perto pode ocupar. Custa suprimento e 1 de efetivo, para os dois lados. |
| **Replacement price (supply)** | 10 | 0 a 200 | Suprimento pago por cada substituto. |
| **Building within (m)** | 35 | 10 a 150 | A que distância do prédio o veículo precisa estar. |
| **Seconds between two replacements** | 4 | 1 a 120 | Tempo mínimo entre dois substitutos para o mesmo veículo. |
| **BOARD AS CREW** | ligado |  | Com homens selecionados, clicar num veículo com um posto vazio oferece BOARD AS CREW. |
| **CAPTURE AS CREW** | ligado |  | Homens que você manda podem capturar um veículo inimigo VAZIO. |
| **Empty vehicles get captured** | ligado |  | Um soldado sem ordens, de qualquer lado, ao lado de um veículo inimigo vazio entra e o toma. |
| **Cabin men move up after repair** | desligado |  | Homens que já estão na cabine ocupam os postos vazios quando o veículo fica totalmente consertado. |
| **Grey marker without a driver** | ligado |  | Um veículo sem motorista mostra um marcador cinza. |
<!-- /settings -->

## Bom saber

- A tripulação dos helicópteros fica por conta do jogo.
- O Call to Defilade também cuida de tripulações. Use um ou outro: veja [Instalação](install.md#se-voce-usa-outros-mods).

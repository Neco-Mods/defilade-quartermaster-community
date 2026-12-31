# Ground Landing

Helicópteros de transporte, como o UH-60, pousam em terreno aberto para deixar e buscar soldados, e os descem por corda num telhado.

![O card do helicóptero com LAND ON GROUND e LAND + EXIT](../img/landing-card.png)

## Pousar

1. Selecione o helicóptero.
2. Aperte **LAND ON GROUND** no card dele. Use **LAND + EXIT** para os soldados também descerem; o número é quantos estão a bordo.
3. Clique no chão.

Um círculo do tamanho do rotor acompanha o mouse. Verde: cabe. Vermelho: não cabe, e ele diz por quê: falta de espaço, terreno desnivelado, água ou um veículo no caminho. Nesse caso, o lugar mais próximo que serve aparece com um círculo verde, e é ele que o helicóptero usa.

O botão direito ou <kbd>Esc</kbd> cancela.

![O círculo de pouso: verde onde cabe, vermelho onde não cabe](../img/landing-circle.png)

## Embarcar soldados

**O helicóptero está no chão.** Selecione os soldados e clique com o botão direito em qualquer parte do corpo dele: o cursor de embarque aparece do nariz à cauda. Ele fica onde está, e eles vão até ele, por mais longe que seja. Se não houver lugar para todos, um aviso diz quantos ficam.

**O helicóptero está em outro lugar.** Selecione os soldados e aperte **HELI PICKUP** no card deles. O helicóptero de transporte mais próximo com lugar pousa ao lado deles, e eles embarcam.

**Entrar e sair.** No chão, cada soldado vai até a porta mais próxima, entra andando e senta perto dela; na saída, desce pela porta ou, no Chinook, pela rampa. Eles passam um atrás do outro e esperam a rampa baixar. Na saída vão agachados até sair de perto das portas, se afastam pelos lados e formam um círculo em volta do helicóptero, cada um olhando para fora. Uma ordem sua vale na hora.

## Descer soldados num telhado

1. Com o helicóptero no ar e soldados a bordo, aperte o **DISMOUNT** do jogo no card dele.
2. Aponte para o chão ou para um prédio. Sobre um prédio, o círculo sobe até o telhado e mostra ROOF.
3. Clique. Os homens descem pela corda ali.

O **Chinook** não tem corda: DISMOUNT no ar pergunta onde pousar, e os homens saem andando ali.

No chão, o DISMOUNT funciona como sempre: eles saem andando.

![O círculo da corda no telhado de um prédio](../img/landing-roof.png)

## Quanto tempo ele espera

Em terreno aberto, o helicóptero fica parado até você dar uma ordem. Depois de 30 segundos sem nada para fazer, volta ao heliponto. Homens entrando, saindo ou a caminho recomeçam a contagem.

## Configurações

<!-- settings:heli_landing -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **After unloading** | stay | stay, take off, go back | `stay`: fica no chão. `take off`: decola e paira ali. `go back`: volta para onde estava quando você deu a ordem. |
| **After picking up** | stay | stay, take off, go back | A mesma escolha, depois de buscar soldados. |
| **Back to the helipad after (s)** | 30 | 0 a 600 | Em terreno aberto, sem nada para fazer por este tempo, volta ao heliponto. 0 = nunca. |
| **Land this far from the soldiers (m)** | 18 | 12 a 60 | Onde ele pousa quando vem buscar homens, medido do meio do grupo. |
| **Look for flat ground within (m)** | 25 | 0 a 80 | Se o lugar escolhido for apertado, usa o mais próximo que sirva até esta distância. |
| **Give up on boarders after (s)** | 45 | 10 a 180 | Contado desde a última vez que algum deles chegou mais perto: ele espera enquanto estiverem vindo. |
| **Land** | nenhum | qualquer tecla | O mesmo que o botão LAND ON GROUND. |
| **Land and unload** | nenhum | qualquer tecla | O mesmo que o botão LAND + EXIT. |
<!-- /settings -->

## Bom saber

- Depois da espera ele volta mesmo com soldados a bordo. Coloque 0 no tempo se quiser que ele nunca volte sozinho.
- Enquanto ele cumpre uma dessas ordens, o [comboio](convoy.md) que ele apoia não mexe nele. Depois, o comboio pode chamá-lo de volta.
- Se o jogo tiver uma tecla para DISMOUNT, ela solta os homens na hora, sem perguntar onde.

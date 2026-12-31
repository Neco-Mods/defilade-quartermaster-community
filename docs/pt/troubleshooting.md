# Problemas comuns

## O painel não abre

1. Aperte <kbd>F9</kbd>. Se nada acontecer, o DefiladeSE não está rodando: resolva isso primeiro.
2. Procure o Quartermaster na lista de mods dele. Se não estiver lá, confira a pasta: `mods/quartermaster/mod.json`.
3. Outro mod pode estar usando o <kbd>F8</kbd>. Abra o painel pelo botão do Mod Dock e escolha outra tecla em **Host settings**.

## Uma feature diz BLOCKED

O cartão dela diz por quê. Em geral, há um mod antigo ligado que faz o mesmo trabalho: desligue-o em **Mods** e a feature começa sozinha. Veja [Instalação](install.md#se-voce-usa-outros-mods).

## Um botão não aparece

| Botão | Precisa de |
|---|---|
| FORM CONVOY | Dois ou mais veículos selecionados |
| Painel do comboio | Um comboio selecionado e **Convoy panel** ligado nas configurações |
| COVER | Esquadrões selecionados junto com o comboio |
| BOARD AS CREW | Soldados selecionados e um posto vazio no veículo em que você clica |
| CAPTURE AS CREW | Soldados selecionados e um veículo inimigo sem ninguém |
| AT BULLETS | Um franco-atirador selecionado |
| LAND + EXIT | Um helicóptero de transporte selecionado, com soldados a bordo |
| HELI PICKUP | Soldados selecionados e um helicóptero de transporte seu com lugar |

## Ninguém volta para o meu veículo

- Ele ainda está danificado. Depois de abandonar o veículo, a tripulação espera até ele andar e atirar.
- Você mesmo o esvaziou quando estava em bom estado: use **BOARD AS CREW**.
- Os tripulantes por perto têm ordens, ou não há nenhum a menos de 40 m.

## Um veículo entrou no rio

Com o [Copilot](copilot.md) ligado, os veículos atravessam pelas pontes, e um que for mandado para dentro do rio vai para a margem mais próxima. Confira se o Copilot e a opção **Every vehicle drives itself** dele estão ligados: sem eles, um veículo mandado sozinho segue a rota do próprio jogo, que às vezes atravessa onde não dá. Se estiverem ligados, [relate o problema](#relatar-um-problema).

## Coisas estranhas depois de recarregar

Recarregar mods no meio da partida pode sumir com unidades de alguns mods e desfaz os comboios. Quando puder, recarregue pelo menu principal, e evite o **Reload Mods** do próprio DefiladeSE durante uma partida: use o **RELOAD** de um mod ou de uma feature só.

## Relatar um problema

1. Anote o que você fez, o que esperava e o que aconteceu, com a hora do relógio.
2. Junte o log do jogo: `godot.log`, na pasta `logs`, ao lado de `mods`. O jogo começa um novo a cada vez, então copie antes de jogar de novo.
3. Diga quais outros mods estão ligados.

Mande tudo num [relato de bug](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose) na página da comunidade: o formulário pede cada uma dessas coisas. Ideias e dúvidas vão para as [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions).

O log diz qual versão está rodando, o que cada feature fez ao iniciar e todo aviso e erro. Procure nele por `[qm/` seguido do nome da feature, como `[qm/crew]`.

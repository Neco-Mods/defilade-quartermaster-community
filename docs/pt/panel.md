# O painel

<kbd>F8</kbd> abre e fecha. O botão **QUARTERMASTER** no Mod Dock faz o mesmo. Arraste o painel pelo título.

![A página Features com uma feature aberta](../img/panel-feature-open.png)

## Página Features

Cada feature tem um cartão:

- **A chave** liga ou desliga na hora, inclusive no meio da partida. Ao desligar, os botões, as teclas e os efeitos dela somem.
- **RELOAD** carrega a feature de novo a partir dos arquivos. Serve para quando eles mudaram.
- **MORE** mostra a descrição, as configurações e os erros, se houver.

| Estado | Significado |
|---|---|
| ON | Funcionando. |
| OFF | Carregada, mas desligada por você. |
| BLOCKED | Algo está no caminho. O cartão diz o quê: em geral, um mod antigo que faz o mesmo trabalho. |
| ERROR, INVALID | Não conseguiu começar. O cartão mostra o motivo. |

O cartão **Units** é a base dos veículos novos. Desligá-lo leva junto a [Garagem](garage.md), o [Patriot](patriot.md), o [Apoio aéreo](air-support.md), o [Comandante da IA](ai-commander.md) e os [Testes de motorista](driver-tests.md). Do mesmo jeito, o [Comboio](convoy.md) e os Testes de motorista precisam do [Copilot](copilot.md).

## Mudar configurações

Aperte **MORE** na feature. A mudança vale na hora e é salva sozinha. **DEFAULT** devolve uma opção ao valor original. Deixe o mouse sobre um nome para ler o que ele faz.

## Mudar teclas

As teclas também são configurações. Clique na tecla e aperte a combinação nova. <kbd>Esc</kbd> cancela.

| Tecla | O que faz | Onde mudar |
|---|---|---|
| <kbd>F8</kbd> | Abre este painel | Host settings |
| <kbd>Ctrl+G</kbd> | Forma um comboio | Vehicle Convoy |
| <kbd>Ctrl+U</kbd> | Desfaz um comboio | Vehicle Convoy |
| <kbd>Ctrl+H</kbd> | Esconde ou mostra a interface | Photo Mode |
| nenhuma | Pousa um helicóptero, desembarcando ou não | Ground Landing |

## Outras páginas

- **Mods**: os seus outros mods. Veja [Mod Manager](mod-manager.md).
- **Host settings**: a tecla do painel, a opacidade do fundo e o botão no Mod Dock.
- **Diagnostics**: para descobrir o que deu errado. Você não precisa dela para jogar.

## Configurações gerais

<!-- settings:host -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Panel hotkey** | `F8` | qualquer tecla | Abre e fecha este painel. |
| **Panel opacity** | 0.85 | 0 a 1 | Camada escura sob o fundo do painel. 0 deixa a transparência do próprio jogo. |
| **Mod Dock button** | ligado |  | Um botão QUARTERMASTER no Mod Dock do DefiladeSE. |
| **Log level** | info | debug, info, warn, error | O nível mais baixo que vai para o log, para todas as features. |
| **Log level per feature** | nenhum |  | Exceções por feature, por exemplo `convoy=debug, mod_manager=warn`. |
| **Watch engine errors** | ligado |  | Lê os erros novos do `godot.log` a cada 2 segundos. |
<!-- /settings -->

## Units

<!-- settings:units -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Sandbox buttons** | ligado |  | No sandbox, um botão acima da barra de ordens para cada unidade nova: aperte e clique no chão. |
<!-- /settings -->

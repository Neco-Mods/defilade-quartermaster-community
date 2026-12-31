# Mod Manager

Cuida dos seus outros mods do DefiladeSE, para você não precisar recarregar tudo nem reiniciar o jogo. Aperte <kbd>F8</kbd> e abra **Mods**.

![A página Mods](../img/mods-page.png)

## O que dá para fazer

- **RELOAD** carrega um mod de novo e deixa os outros em paz.
- **TURN OFF** e **TURN ON** desligam e ligam um mod. A escolha fica guardada.
- **SCAN FOR NEW MODS** encontra mods que você colocou com o jogo aberto. **LOAD** inicia só esses.

Quando um mod não consegue começar, o cartão dele mostra o erro.

## Mods marcados UNSAFE

Alguns mods estragam a partida quando são recarregados ou desligados no meio dela: as unidades deles somem ou voltam a ser as do jogo. Eles aparecem como **UNSAFE** e, durante uma partida, pedem um segundo clique em até quatro segundos. O lugar mais seguro para recarregá-los é o menu principal.

O próprio Quartermaster está nessa lista porque recarregá-lo desfaz os seus [comboios](convoy.md).

## Configurações

<!-- settings:mod_manager -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Unsafe to reload in a match** | `call_to_defilade_lite`, `call_to_defilade`, `air_defence_pack`, `vehicle_convoy`, `quartermaster` |  | Ids dos mods que estragam a partida quando recarregados ou desligados no meio dela. Eles pedem um segundo clique. |
| **Confirm every reload** | desligado |  | Pede o segundo clique para todos os mods, em partida ou não. |
| **List disabled mods** | ligado |  | Mostra também os mods desligados. |
<!-- /settings -->

Na lista de mods perigosos, escreva os ids separados por vírgula. O id de um mod aparece quando você deixa o mouse sobre o nome dele.

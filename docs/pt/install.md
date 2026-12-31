# Instalação

O Quartermaster funciona em cima do DefiladeSE, o carregador de mods do Defilade.

## O que você precisa

- Defilade
- DefiladeSE 1.1.3 ou mais novo, instalado e funcionando: <kbd>F9</kbd> abre o menu dele no jogo

## Instalar

1. Encontre a pasta onde o DefiladeSE guarda os mods:

| Sistema | Pasta |
|---|---|
| macOS | `~/Library/Application Support/Godot/app_userdata/Defilade/mods` |
| Windows | `%APPDATA%\Godot\app_userdata\Defilade\mods`, ou `mods` na pasta do jogo |

2. Coloque nela a pasta `quartermaster` inteira. O `mod.json` tem que ficar em `mods/quartermaster/mod.json`, e não uma pasta mais para dentro.
3. Abra o jogo.
4. Aperte <kbd>F8</kbd>, ou o botão **QUARTERMASTER** no Mod Dock do DefiladeSE. O painel abre.

![O botão QUARTERMASTER no Mod Dock](../img/mod-dock.png)

## Se você usa outros mods

Algumas features fazem o trabalho de um mod mais antigo. Enquanto esse mod estiver ligado, a feature mostra **BLOCKED** e fica parada, para nada ser feito duas vezes.

| Feature | Bloqueada por |
|---|---|
| Crew, AT Bullets | Crew Fix |
| Comboio | Vehicle Convoy (o mod separado) |
| Steep Shot Guard | Steep Shot Guard (o mod separado) |
| Blow Bridges | Blow Bridges (o mod separado) |
| Photo Mode | Photo Mode (o mod separado) |

Para trocar, abra o <kbd>F8</kbd>, vá em **Mods** e desligue o mod antigo. A feature começa na hora e aproveita as configurações que os dois têm em comum.

> O **Call to Defilade** também cuida das tripulações, do jeito dele. O Quartermaster ainda não percebe isso sozinho: com os dois ligados, eles dão ordens aos mesmos homens. Desligue a [Crew](crew.md) se quiser ficar com as tripulações do Call to Defilade.

## Atualizar

1. Feche o jogo.
2. Troque a pasta `quartermaster` pela nova.

Suas configurações continuam lá: elas ficam guardadas fora dessa pasta.

## Remover

Apague a pasta `quartermaster`. Para apagar também as configurações, remova a pasta `quartermaster` que fica ao lado de `mods`, em `app_userdata/Defilade`.

# Quartermaster para Defilade: a página da comunidade

*[English](README.md) · 中文：[wiki](https://neco-mods.github.io/defilade-quartermaster-community/#zh/home)*

| | |
|---|---|
| **Baixar** | [Nexus Mods](https://www.nexusmods.com/defilade/mods/393) ou as [Releases](https://github.com/Neco-Mods/defilade-quartermaster-community/releases) daqui, cada uma com o que mudou |
| **Wiki** | [online](https://neco-mods.github.io/defilade-quartermaster-community/#pt/home), ou as páginas em [docs/pt](docs/pt/home.md) |
| **Um bug** | [relate aqui](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose): o formulário pede o que precisamos, sobretudo o log do jogo |
| **Uma ideia, uma dúvida** | [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions) |

O código do mod não é desenvolvido aqui: esta página é para quem joga.

---

## Quartermaster 0.3.0

Veículos que andam como uma unidade só, tripulações que salvam seus tanques, aviões com aeródromo próprio, um Chinook que leva veículos e 63 veículos, 31 americanos e 32 russos: os 54 da garagem para montar do seu jeito, os cinco tipos de caminhão da bateria Patriot e quatro jatos. Cada feature pode ser desligada e configurada durante a partida.

> Um jogador. Não foi testado no multiplayer.

### O que tem nele

| O quê | Em uma linha |
|---|---|
| **Veículos** | |
| Garagem | 63 veículos, 31 americanos e 32 russos (contando os do Patriot e os quatro jatos): monte versões módulo a módulo, guarde e compre. |
| Tanques e blindados de transporte | Do Humvee, Bradley e Abrams aos BMP e ao T-90M, com blindagem extra, Trophy e arado antiminas entre os módulos. |
| Mísseis antitanque | Javelin, TOW, Hellfire, Kornet e outros, disparados sozinhos ou por ordem sua. |
| Artilharia | Missões de fogo para os M109, HIMARS, Msta-S, Grad, Smerch e Iskander, e um morteiro no M113. |
| Defesa antiaérea | Baterias Patriot, NASAMS e S-400 que andam em fila e se montam; Pantsir, Tor, Buk, Avenger e LAV-AD. |
| Helicópteros | Apache, Little Bird, Black Hawk, Chinook, Ka-52, Mi-28N, Mi-35M e Mi-8, com os pilones armados um a um. |
| O Chinook leva veículos | Veículos leves sobem a rampa até o porão; o gancho também levanta MRAPs e artilharia rebocada. |
| Recuperação | O M88A1 conserta veículos e reboca destroços até um lugar seguro, onde os engenheiros os refazem. |
| Caminhões de suprimento e munição | Caminhões de suprimento americanos e russos, e caminhões de munição que recarregam mísseis. |
| **Apoio aéreo** | |
| Aeronaves | Um A-10C, F-16C, Su-25SM3 ou Su-35 seu: patrulha, ataca, se defende e volta para rearmar. |
| Aeródromo | Você o posiciona e constrói; ele pode ser bombardeado, esburacado e consertado, e o piloto abatido volta a pé até ele. |
| Armamento | Escolha o que vai em cada estação, ou uma carga pronta, e salve as suas. |
| Ordens aéreas | Ataque com a arma escolhida, arraste uma linha para uma passada em coluna ou escolha a missão: blindados, suprimento, infantaria, construções. |
| CALL CAS | Suas tropas chamam uma aeronave para atacar o que as ameaça. |
| **Comboios e motoristas** | |
| Comboio | Aperte Ctrl+G e os veículos andam, lutam e esperam como um só, em formações, cruzando rios pela ponte. |
| Táticas e contato | Flanco, pinça ou avanço alternado; sob fogo, o comboio segue, luta ou recua. |
| Infantaria e apoio | Esquadrões andam protegidos pelos veículos ou vão embarcados, e um helicóptero escolta ou ataca. |
| Copilot | Um motorista para cada veículo terrestre: acha um caminho onde o veículo cabe e dá ré quando fica preso. |
| Testes de motorista | Três botões no sandbox para ver os motoristas trabalhando. |
| **Soldados e a batalha** | |
| Crew | A tripulação sai do veículo quebrado, se esconde, consegue o conserto e volta. |
| Embarque e captura | Você escolhe quem embarca, captura veículos vazios e recebe tripulantes de reposição. |
| Ground Landing | Helicópteros de transporte pousam em terreno aberto para deixar e buscar soldados, ou os descem por corda nos telhados. |
| AT Bullets | Franco-atiradores ganham um tiro antitanque que pode matar o motorista. |
| Blow Bridges | Engenheiros colocam cargas em uma ponte e a explodem, na hora ou por timer. |
| Rota de suprimento | Você traça a estrada que os caminhões de suprimento usam até a sua base. |
| Comandante da IA | Os lados do computador também compram e usam os veículos do Quartermaster. |
| **O jogo e os seus mods** | |
| O painel | F8: ligue e desligue cada feature e mude opções e teclas, durante a partida. |
| Mod Manager | Recarregue um mod só, ligue e desligue mods e carregue novos sem reiniciar. |
| Performance | Mede o tempo dos quadros da sua batalha e oferece formas de encurtá-los. |
| Photo Mode | Uma tecla esconde tudo da tela, menos a batalha. |
| Steep Shot Guard | Impede um tiro raro cuja explosão atinge o mapa inteiro. |

### Instalação

O Quartermaster funciona em cima do DefiladeSE, o carregador de mods do Defilade.

#### O que você precisa

- Defilade
- DefiladeSE 1.1.3 ou mais novo, instalado e funcionando: **F9** abre o menu dele no jogo

#### Instalar

1. Encontre a pasta onde o DefiladeSE guarda os mods:

| Sistema | Pasta |
|---|---|
| macOS | `~/Library/Application Support/Godot/app_userdata/Defilade/mods` |
| Windows | `%APPDATA%\Godot\app_userdata\Defilade\mods`, ou `mods` na pasta do jogo |

2. Coloque nela a pasta `quartermaster` inteira. O `mod.json` tem que ficar em `mods/quartermaster/mod.json`, e não uma pasta mais para dentro.
3. Abra o jogo.
4. Aperte **F8**, ou o botão **QUARTERMASTER** no Mod Dock do DefiladeSE. O painel abre.

#### Se você usa outros mods

Algumas features fazem o trabalho de um mod mais antigo. Enquanto esse mod estiver ligado, a feature mostra **BLOCKED** e fica parada, para nada ser feito duas vezes.

| Feature | Bloqueada por |
|---|---|
| Crew, AT Bullets | Crew Fix |
| Comboio | Vehicle Convoy (o mod separado) |
| Steep Shot Guard | Steep Shot Guard (o mod separado) |
| Blow Bridges | Blow Bridges (o mod separado) |
| Photo Mode | Photo Mode (o mod separado) |

Para trocar, abra o **F8**, vá em **Mods** e desligue o mod antigo. A feature começa na hora e aproveita as configurações que os dois têm em comum.

> O **Call to Defilade** também cuida das tripulações, do jeito dele. O Quartermaster ainda não percebe isso sozinho: com os dois ligados, eles dão ordens aos mesmos homens. Desligue a Crew se quiser ficar com as tripulações do Call to Defilade.

#### Atualizar

1. Feche o jogo.
2. Troque a pasta `quartermaster` pela nova.

Suas configurações continuam lá: elas ficam guardadas fora dessa pasta.

#### Remover

Apague a pasta `quartermaster`. Para apagar também as configurações, remova a pasta `quartermaster` que fica ao lado de `mods`, em `app_userdata/Defilade`.

### Primeiros passos

1. Aperte **F8** no jogo: é o painel do Quartermaster. Cada feature tem um botão de ligar, e **MORE** mostra as configurações.
2. Na aba de veículos da barra de compra, o primeiro card abre a **garagem**.
3. Selecione dois ou mais veículos e aperte **Ctrl+G**: agora são um comboio.
4. Abra `wiki/index.html`, dentro da pasta do mod, no navegador: explica todas as features, em português e inglês, sem precisar de internet.

### Mudar teclas

As teclas também são configurações. Clique na tecla e aperte a combinação nova. **Esc** cancela.

| Tecla | O que faz | Onde mudar |
|---|---|---|
| **F8** | Abre este painel | Host settings |
| **Ctrl+G** | Forma um comboio | Vehicle Convoy |
| **Ctrl+U** | Desfaz um comboio | Vehicle Convoy |
| **Ctrl+H** | Esconde ou mostra a interface | Photo Mode |
| nenhuma | Pousa um helicóptero, desembarcando ou não | Ground Landing |

### O painel não abre

1. Aperte **F9**. Se nada acontecer, o DefiladeSE não está rodando: resolva isso primeiro.
2. Procure o Quartermaster na lista de mods dele. Se não estiver lá, confira a pasta: `mods/quartermaster/mod.json`.
3. Outro mod pode estar usando o **F8**. Abra o painel pelo botão do Mod Dock e escolha outra tecla em **Host settings**.

### Uma feature diz BLOCKED

O cartão dela diz por quê. Em geral, há um mod antigo ligado que faz o mesmo trabalho: desligue-o em **Mods** e a feature começa sozinha. Veja Instalação.

### Coisas estranhas depois de recarregar

Recarregar mods no meio da partida pode sumir com unidades de alguns mods e desfaz os comboios. Quando puder, recarregue pelo menu principal, e evite o **Reload Mods** do próprio DefiladeSE durante uma partida: use o **RELOAD** de um mod ou de uma feature só.

### Relatar um problema

1. Anote o que você fez, o que esperava e o que aconteceu, com a hora do relógio.
2. Junte o log do jogo: `godot.log`, na pasta `logs`, ao lado de `mods`. O jogo começa um novo a cada vez, então copie antes de jogar de novo.
3. Diga quais outros mods estão ligados.

Mande tudo num [relato de bug](https://github.com/Neco-Mods/defilade-quartermaster-community/issues/new/choose) na página da comunidade: o formulário pede cada uma dessas coisas. Ideias e dúvidas vão para as [Discussions](https://github.com/Neco-Mods/defilade-quartermaster-community/discussions).

O log diz qual versão está rodando, o que cada feature fez ao iniciar e todo aviso e erro. Procure nele por `[qm/` seguido do nome da feature, como `[qm/crew]`.

### Créditos

Os modelos 3D são dos autores deles no Sketchfab, modificados para o jogo. O `CREDITS.md` traz cada modelo, o autor e a licença. Alguns não permitem uso comercial: não venda este mod nem partes dele.

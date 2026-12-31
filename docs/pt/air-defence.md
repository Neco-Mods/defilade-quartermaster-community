# Defesa antiaérea

Baterias que derrubam o que voa. O Patriot está descrito aqui; o NASAMS e o S-400 são comprados e montados na [garagem](garage.md).

## Patriot

Uma bateria antiaérea de seis caminhões da BLUFOR, comprada e comandada como uma unidade só. Protege o terreno em volta contra foguetes, bombas, mísseis e aeronaves.

![Um lançador preparado, com os tubos erguidos](../img/patriot-ready.png)

### Os seis caminhões

| Caminhão | Função |
|---|---|
| Radar | Fica à frente e vigia adiante |
| Dois lançadores | Quatro mísseis cada |
| Munição | Leva oito mísseis de reserva, que somem da caçamba um a um |
| ECS | A estação de controle |
| Antenas | A ligação com a outra bateria |

> **Em construção.** Os lançadores precisam do caminhão de munição, do radar e da estação de controle. Perder as antenas ainda não muda nada.

### Conseguir um

1. Tenha uma fábrica abastecida.
2. Abra a aba de veículos da barra de compra e aperte **Patriot**. Custa 4000 de suprimento.
3. Os caminhões saem da fábrica um por um e se reúnem no ponto de encontro dela, ou em frente ao portão.

Você pode ter duas baterias por vez, contando as encomendadas. O botão direito no card dele na barra cancela a última encomenda e devolve o suprimento.

No sandbox há também um botão **PATRIOT** acima da barra de ordens: aperte e clique no chão. Esse é de graça e sem limite.

![O Patriot na barra de compra](../img/patriot-buy.png)

### Usar

- **Um clique seleciona os seis.** <kbd>Alt</kbd>+clique seleciona um só.
- **O card PATRIOT BATTERY** aparece quando ela está toda selecionada: estado, abates, lançadores prontos, mísseis, reserva e o que cada caminhão está fazendo. Os botões **SET UP / PACK UP**, **FACE** e **HOLD FIRE** ficam nele. Clique numa linha para selecionar só aquele caminhão.
- **PATRIOT ENGAGES**: escolha no card em que tipos de alvo a bateria atira (foguetes, bombas, balísticos, mísseis, helicópteros, jatos, drones). Vale só para os lançadores Patriot dela, não para o Flakpanzer.
- **Caminhão perdido**: a linha dele ganha o botão **REPLACE**, com o preço. O novo sai da fábrica e vai sozinho para a vaga. Clique de novo enquanto ele é construído para desistir.
- **Escolta**: a bateria vem com um **MRAP de engenheiros** (há uma opção para desligar). No card dá para comprar também um **MRAP com sete guardas** e um **Flakpanzer**, pelo preço do jogo. Eles andam com a bateria, mas um clique neles abre o card deles, e dá para comandá-los à parte; voltam na próxima ordem à bateria. Lá também dá para comprar um **terceiro lançador**. Com a [garagem](garage.md) ligada dá para montar as suas próprias baterias, já com os extras.
- **Mande andar** com o botão direito, como qualquer veículo. Ela vai em fila, pelas estradas sempre que há uma, e para em fila, recolhida. O mínimo são 60 metros.
- **SET UP**: aperte, no card. Um círculo mostra o espaço que ela ocupa e outro, tracejado, o alcance. Aperte no chão onde vai ficar o meio dela, arraste para o lado da frente e solte: ela gira em volta desse meio, vai até lá, cada caminhão entra na sua vaga e se prepara. Um caminhão que ainda estiver indo para outro lugar é chamado de volta.
- **PACK UP** recolhe tudo. Montada, ela não anda: recolha primeiro.
- **FACE**: com ela montada, aperte e clique no chão. O radar recolhe, se vira para lá e se prepara de novo; os outros ficam onde estão.
- **Selecionada, ela sempre mostra o alcance** num círculo tracejado.
- **Cada lançador atira sozinho** quando o card mostra **READY** e ele tem tripulação, e só depois que o radar e a estação de controle da bateria também estão montados: até lá ele mostra **WAITS FOR RADAR** ou **WAITS FOR CONTROL**, e sem eles **NO RADAR** ou **NO CONTROL**. O míssil persegue o alvo e dá a volta se passar direto.
- **HOLD FIRE**: aperte no card. Vale para todas as baterias. Clique de novo para liberar o fogo.

### Em que ele atira

Nesta ordem:

1. Foguetes, bombas e mísseis balísticos que cairiam perto dele, começando pelo que chega antes. Os que caem longe são ignorados.
2. Mísseis antiaéreos inimigos perto dele.
3. Helicópteros, caças e drones ao alcance. Aeronaves pousadas são ignoradas.

Cada lançador tem quatro mísseis e gira os tubos para o alvo antes de atirar. Quando acabam, ou depois de 15 segundos sem atirar, ele repõe um a um com os oito do caminhão de munição, que precisa estar montado a até 110 metros. Vazio, ou com menos de quatro e tudo quieto, o caminhão vai sozinho buscar mais na base mais próxima e volta com oito para a sua vaga. No sandbox, se não houver nenhuma base, a reserva volta em 45 segundos.

### Onde colocar

- Atrás da sua linha, para a área protegida cobrir o que importa.
- Em terreno aberto, de uns 75 por 50 metros. Onde não há espaço, os caminhões usam o lugar livre mais próximo.
- São caminhões. Mantenha infantaria e tanques inimigos longe deles.

### Configurações

<!-- settings:patriot -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Price (supply)** | 4000 | 0 a 20000 | Pago na encomenda da bateria. Também gasta 12 homens quando a partida conta efetivo. |
| **Most batteries you can have** | 2 | 1 a 12 | Somando as baterias em campo e as encomendadas. O botão do sandbox não conta. |
| **Time to build (s)** | 90 | 0 a 300 | Quanto tempo a fábrica leva em cada bateria. |
| **Engineers with the battery** | ligado |  | Uma bateria nova vem com um MRAP e um esquadrão de engenheiros dentro, pelo mesmo preço. Desligado: dá para comprar no card da bateria. |
| **Hit points of a launcher** | 240 | 50 a 2000 | Quanto dano ele aguenta. Um golpe mais forte que o veículo antiaéreo do jogo em que ele se apoia ainda pode destruí-lo. |
| **Guarded circle (m)** | 300 | 80 a 800 | Foguetes, bombas e mísseis balísticos são derrubados quando cairiam a esta distância do lançador. |
| **Range against aircraft (m)** | 600 | 150 a 1500 | A partir desta distância ele atira em helicópteros e aviões. |
| **Shoot at rockets and bombs** | ligado |  | Foguetes de artilharia, bombas de aviões e mísseis balísticos a caminho da área protegida. Vale para baterias novas; o card de cada uma tem as próprias chaves. |
| **Shoot at enemy anti-air missiles** | ligado |  | Mísseis disparados contra as suas aeronaves perto do lançador. Vale para baterias novas; o card de cada uma tem as próprias chaves. |
| **Shoot at aircraft** | ligado |  | Helicópteros, aviões e drones inimigos que o jogo considera alvos aéreos. Vale para baterias novas; o card de cada uma tem as próprias chaves. |
| **Chance to bring down a round (%)** | 90 | 10 a 100 | Para foguetes, bombas e mísseis que o míssil alcança. |
| **Chance to hit an aircraft (%)** | 80 | 10 a 100 | Quando o míssil alcança um caça, helicóptero ou drone. |
| **Damage to an aircraft (% of its full health)** | 100 | 10 a 200 | 100 derruba a maioria com um acerto. |
| **Reload, all four (s)** | 40 | 5 a 180 | Os mísseis que faltam são repostos um a um pelo caminhão de munição da bateria, quando o lançador esvazia ou passa 15 segundos sem atirar. Cada um leva um quarto deste tempo. Só com os dois montados. |
| **Flight time of a missile (s)** | 14 | 5 a 40 | Por quanto tempo ele persegue o alvo, dando a volta quando passa direto. |
<!-- /settings -->

### Bom saber

- Ao montar, os caminhões entram um de cada vez quando o caminho de um cruza o do outro. Pode levar uns dois minutos.
- As ruas por onde ela passa são escolhidas pensando em caminhões longos: estrada primeiro, longe de paredes, campo só onde não há estrada.
- O círculo amarelo de um lançador selecionado é menor que o caminhão.
- Para o jogo, os lançadores são veículos antiaéreos, e o inimigo os trata assim.
- Um comandante inimigo da BLUFOR também pode comprar, com o [Comandante da IA](ai-commander.md) ligado.
- Com o [Comboio](driving.md) desligado, os caminhões andam um por um e não ocupam os lugares.

### Créditos

Modelo do lançador: ["MIM-104 Patriot Air Defense System"](https://sketchfab.com/3d-models/mim-104-patriot-air-defense-system-95e1e402426f4ddcb543af7a0455cf05), de MirzaArrafiERV_45, com licença [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) na página dele. Mudanças para o jogo: separado em peças móveis, repintado, posto atrás de outro caminhão, animado.

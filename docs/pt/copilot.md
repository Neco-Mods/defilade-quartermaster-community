# Copilot

Um motorista para cada veículo terrestre, dos dois lados. Mande o veículo como sempre: ele sabe a largura e o comprimento que tem, escolhe um caminho em que cabe e acha outro quando esse está bloqueado. Não há nada para ligar.

![Fechado por caminhões parados, o tanque sai de ré sozinho](../img/copilot-pocket.png)

Num comboio ele também segue o veículo da frente pelo mesmo caminho, mantém distância e espera quem ficou para trás, veja [Vehicle Convoy](convoy.md).

Para ver os motoristas trabalhando no sandbox, veja [Driver Tests](driver-tests.md).

## Bom saber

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

## Configurações

<!-- settings:copilot -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Every vehicle drives itself** | ligado |  | Cada veículo terrestre, dos dois lados, ganha um motorista próprio assim que é mandado a algum lugar: ele conhece o tamanho do veículo, mantém distância de paredes e de minas descobertas e toma outro caminho onde não cabe. Desligado: só comboios e baterias têm motorista. |
| **Distance in a row (m)** | 10 | 6 a 40 | Do nariz de um veículo à traseira do que vai à frente. O próprio jogo já mantém uns 9 m em velocidade máxima. |
| **Write the driving to the log** | ligado |  | Uma linha por veículo da fila a cada dois segundos, para descobrir o que deu errado. |
<!-- /settings -->

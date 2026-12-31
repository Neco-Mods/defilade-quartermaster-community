# Performance

Mede o tempo dos quadros da sua própria batalha e oferece algumas formas de encurtá-los. Cada uma fica desligada até você ligar, e diz o que você perde na tela. Uma já vem ligada: uma batalha pausada e deixada de lado desenha poucos quadros.

![A página Performance: as medidas, o último trecho medido e COMPARE MY CHOICE](../img/perf-page.png)

## Deixe ele manter a taxa de quadros

Ligue **Keep the frame rate by itself** e escolha o nível em **How far it may go**. Quando a batalha pesa, as coisas vão sendo reduzidas aos poucos, no lado que pesa mais (**proportional**: nos dois, alternando), e voltam quando sobra folga.

| Nível | Desde o início | Quando pesa: a imagem | Quando pesa: a batalha |
|---|---|---|---|
| **light** | nada | modelos mais simples e explosões sem sombra; soldados distantes mais simples, veículos sem balanço e sombras do sol com metade da definição; sem suavização de bordas | nunca mexe |
| **proportional** | nada | os dois lados se alternam, pese o que pesar: modelos mais simples e explosões sem sombra; soldados distantes mais simples, sem balanço e sombras do sol com metade da definição; resolução 3D em 75%; sem suavização; resolução 3D em 65% | corpos dos soldados a cada dois passos; 25 passos por segundo; 20 passos por segundo |
| **balanced** | nada | o que o **light** faz e sem brilho; resolução 3D em 70%; sombras do sol com um quarto; resolução 3D em 55% | corpos dos soldados a cada dois passos; 20 passos por segundo em vez de 30 |
| **strong** | modelos e soldados distantes mais simples, sem balanço, sem brilho, sem suavização, explosões sem sombra, sombras do sol com metade da definição | sombras do sol com um quarto e resolução 3D em 65%; resolução 3D em 50% | soldados com movimento simples; 20 passos por segundo; corpos a cada três passos |
| **maximum** | o mesmo, ainda mais simples, e sombras do sol com um quarto da definição | resolução 3D em 50%; sem sombras do sol | soldados com movimento simples e 20 passos por segundo; depois câmera lenta |

A meta é 30 fps. Nas batalhas mais pesadas, tudo isso junto pode não bastar: aí o que ajuda é ter menos unidades. O painel mostra o que está reduzido no momento. Deixe as opções abaixo no padrão, senão elas ficam reduzidas o tempo todo.

## Descubra o que ajuda você

1. Comece uma batalha pesada e deixe rodar.
2. Abra o painel, vá em **Features**, depois **Performance**, e aperte **TRY EACH**.
3. Feche o painel e continue jogando. Se puder, deixe a câmera parada.
4. Depois de uns treze minutos uma mensagem avisa que terminou. O resultado de cada medida fica na mesma página. **Fires end in time for the clean-up** fica de fora: o que ela economiza só aparece depois de minutos.

Durante o teste, cada medida liga e desliga a cada poucos segundos. As sombras e os movimentos mudam na tela: é o teste, não um defeito.

| Resultado | O que fazer |
|---|---|
| faster (mais rápido) | Ligue a medida, se aceitar o que ela custa na imagem. |
| no clear difference (sem diferença clara) | Deixe desligada: você perderia detalhe à toa. |
| slower (mais lento) | Deixe desligada. |
| the battle is too light to tell (batalha leve demais) | Os quadros já estão no limite da tela ou do jogo. Tente de novo numa batalha maior. |

**COMPARE MY CHOICE** faz o mesmo em cerca de um minuto, com todas as medidas que você ligou, juntas.

Uma pausa, ou sair da janela do jogo, repete os poucos segundos interrompidos. O fim da partida encerra a comparação.

## Configurações

<!-- settings:performance -->
| Configuração | Padrão | Limites | O que faz |
|---|---|---|---|
| **Keep the frame rate by itself** | desligado |  | Enquanto a batalha roda lisa, tudo fica como você configurou. Quando ela pesa, as opções abaixo vão sendo reduzidas uma a uma até chegar à taxa de quadros, e voltam quando sobra folga. Ele reduz o que pesa mais no momento: a imagem ou a batalha. |
| **How far it may go** | balanced | light, proportional, balanced, strong, maximum | light: só o que quase não se nota, nunca a batalha. proportional: a imagem e a batalha descem juntas, então a imagem perde menos. balanced: o que pesa mais desce primeiro. strong: as coisas pequenas já começam reduzidas, e o resto cai antes e vai mais longe. maximum: na imagem, tudo menos a resolução já começa reduzido e, em último caso, o sol não faz sombra e a batalha pesada passa em câmera lenta. |
| **Frame rate to keep** | 30 | 20 a 60 | A taxa que a opção acima tenta manter. É uma meta, não uma garantia: com tudo reduzido, não há mais o que tirar. |
| **It may work out the battle 20 times a second** | ligado |  | O último recurso, quando a própria batalha pesa demais. Desligado: ele só reduz a imagem. Só em partida solo. |
| **Fires end in time for the clean-up** | desligado |  | O jogo só remove um destroço quando o fogo apaga, depois de uns 130 s, mesmo com a limpeza dele em 1 MIN. Com esta opção o fogo apaga a tempo do que você escolheu lá. De 3 MIN para cima não muda nada. Você perde: os destroços queimam menos tempo e deixam de servir de cobertura mais cedo. Só em partida solo. |
| **Steps a second in heavy battles** | 30 | 20 a 30 | 30 é o do próprio jogo. Menos passos dão menos trabalho. Você perde precisão: movimento, tiros e colisões são calculados em passos maiores. Só em partida solo. |
| **Never two steps in a frame** | desligado |  | Abaixo de 30 fps, o jogo calcula dois passos da batalha num quadro só para não atrasar o relógio, e isso alonga ainda mais o quadro. Com esta opção ele calcula um: mais quadros por segundo, e cada passo igual ao de antes. Você perde: numa batalha pesada o tempo corre mais devagar que no relógio. Só em partida solo. |
| **Men are posed every N steps** | 1 | 1 a 3 | 1 é o do próprio jogo. Com 2 ou 3, os corpos dos soldados na tela são calculados na metade ou num terço das vezes. Você perde fluidez: eles andam aos trancos, mais visível de perto. |
| **Plain body motion** | desligado |  | Deixa de fora o ajuste fino dos corpos: o pé que fica onde pisou e o balanço de quem arranca, para, agacha ou se inclina. Você perde: os pés deslizam um pouco e as mudanças de postura ficam mais duras. |
| **Vehicles do not sway** | desligado |  | Tira o balanço dos veículos em terreno irregular, ao frear e quando algo explode ao lado. É só visual. |
| **Simpler men below (pixels)** | 0 | 0 a 60 | 0 é o do próprio jogo, 15. Soldados menores que isso na tela são desenhados de forma mais simples. Você perde detalhe em quem está longe. |
| **Simpler models from (pixels)** | 0 | 0 a 8 | 0 é o do próprio jogo. Mais alto, o jogo troca o modelo por uma versão mais simples assim que a diferença fica menor que esse número de pixels. Você perde: contornos um pouco mais grosseiros, mais visível de 4 para cima. |
| **3D resolution when zoomed out (%)** | 85 | 50 a 85 | 85 é o do próprio jogo. Mais baixo alivia a placa de vídeo e deixa a imagem mais suave. Textos e painéis continuam nítidos. Só funciona com uma resolução que se adapta no menu do jogo, como AUTO. |
| **No smoothing of edges** | desligado |  | As bordas ficam mais serrilhadas. |
| **No glow** | desligado |  | Coisas brilhantes, como fogo e clarões, deixam de irradiar luz em volta. |
| **Explosions cast no shadows** | desligado |  | A luz de uma explosão deixa de projetar sombras. Você perde as sombras curtas em volta da explosão. A luz continua. |
| **Detail of the sun's shadows** | full | full, half, quarter | A definição das sombras do sol. Abaixo de full, as bordas ficam mais suaves e as sombras pequenas, como as de soldados distantes, perdem a forma. |
| **The sun casts no shadows** | desligado |  | Você perde todas as sombras do sol: a imagem fica chapada e as alturas ficam mais difíceis de ler. Serve sobretudo para descobrir quanto as sombras custam na sua máquina. |
| **Few frames in an untouched pause** | ligado |  | Com a batalha pausada e sem você tocar no mouse nem no teclado, o jogo desenha só alguns quadros por segundo; o primeiro toque devolve os seus. O jogo perde um pouco de memória a cada quadro que desenha, e uma noite em pausa encheu a memória do computador. Você perde: nada que se mexa, a batalha está parada. |
| **Untouched pause after (s)** | 30 | 5 a 300 | Quanto tempo a pausa precisa ficar sem toque antes. |
| **Frames a second then** | 5 | 1 a 20 | Menos quadros perdem menos memória. O primeiro toque é atendido dentro de um deles. |
<!-- /settings -->

## Bom saber

- **Uma batalha pausada e deixada de lado desenha poucos quadros.** O jogo perde um pouco de memória a cada quadro que desenha, seja o que for: cerca de 1,3 GB por hora, e uma noite em pausa tática encheu a memória do computador. Com a batalha pausada e sem você tocar no mouse nem no teclado por 30 s, ele desenha 5 quadros por segundo; o primeiro toque devolve os seus. Enquanto você joga nada muda: essa parte só os desenvolvedores do jogo podem corrigir.
- Nada aqui muda as regras do jogo. Estas encostam na batalha: **Steps a second in heavy battles** (ela é calculada em passos maiores), **Fires end in time for the clean-up** (os destroços somem antes) e **Never two steps in a frame** (uma batalha pesada passa um pouco em câmera lenta).
- Tudo volta ao jeito do próprio jogo quando a partida termina ou a feature é desligada.
- Não use junto com outro mod que mexa nas mesmas coisas. O resultado misturaria os dois.

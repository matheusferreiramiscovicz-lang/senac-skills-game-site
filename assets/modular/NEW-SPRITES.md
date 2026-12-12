# Folhas de sprites e integração

Quatro folhas PNG originais geradas com ImageGen integrado, com transparência:

- nature-animated.png: 4 × 4; quatro quadros por linha para samambaia, cogumelos, lanterna e arbusto florido.
- interactive-animated.png: 4 × 4; quatro quadros por linha para cristal, terminal, baú e engrenagem.
- forest-depth.png: 4 × 4; 16 peças de floresta, incluindo árvores, copas, montanhas, mata distante, nuvens, tronco, rochas e terreno.
- city-depth.png: quatro colunas; linhas delimitadas em 0%, 32,5%, 51%, 75% e 100% da altura. Fachadas, silhuetas urbanas, nuvens e mobiliário de rua.

Total: 64 células, incluindo 32 quadros animados. Os recortes são feitos pelo renderizador, mantendo as folhas originais intactas. As animações preservam as células completas para reduzir mudanças de escala entre quadros. As referências fornecidas orientaram a paleta e a composição em camadas, sem copiar suas marcas d'água.

Baús: ativados por proximidade, recuperam um coração e concedem proteção temporária uma única vez por fase.
Terminais: ativados por proximidade, recuperam energia e definem checkpoint para reaparecimento após perder os corações.
Engrenagens: obstáculos móveis nos mundos 1, 3 e 4.
Fase 2: seis pergaminhos para coletar; fase 5 mantém o desafio de memória.

Prompts completos em art-prompts/animated-sheets.txt, forest-depth.txt e city-depth.txt.

# Peças modulares — versão 3

Cada arquivo nomeado representa um objeto independente, não um cenário pronto.
`terrain.png` contém dezesseis materiais de chão, carregados em tiles 32 × 32.
`boss-*.png` contém seis poses por guardião (grade 3 × 2), com membros em posições diferentes.
O jogo usa cinco plantas de fase e instâncias individuais dessas peças, com câmera,
parallax em velocidades distintas, ordenação por profundidade e sombras de contato.
A direção visual segue a referência fornecida: pixels aparentes e sombras em blocos.

Campanha ativa: Campus, Bosque, Distrito da Inovação, Templo e Observatório.
Chefes ativos: `boss-clock`, `boss-forest`, `boss-robot`, `boss-sphinx`, `boss-phoenix`.
Golem, Leviatã, mestre dos tomos e estante ficam preservados como arte extra e
não entram no pacote Windows da campanha de cinco fases. Os prompts estão em
`art-prompts/modular-pixel.txt`. Arte gerada com a ferramenta integrada ImageGen.

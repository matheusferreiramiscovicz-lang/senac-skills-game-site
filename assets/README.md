# Arte do jogo

- [branding/](branding/) reúne a imagem de abertura, a capa e o ícone do aplicativo.
- [fonts/](fonts/) reúne a fonte Press Start 2P e sua licença.
- [sprites/](sprites/) reúne os atlas de personagens, itens, efeitos e interface. O atlas dos personagens tem três linhas, na ordem Jean, Adrian e Marco Antonio, com seis poses por personagem.
- [modular/](modular/) reúne peças de cenário, guardiões e animações das cinco fases. O catálogo fica no [README da pasta](modular/README.md).

O [carregador de atlas](../src/game/sprite-atlases.js) recorta os sprites. O [motor modular](../src/game/modular-engine.js) combina as peças em tempo real para renderizar os mundos.

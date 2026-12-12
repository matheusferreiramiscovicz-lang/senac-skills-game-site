const CITY_MISSIONS = [
  {
    title:'Destrave a fila', time:'07:30 · Manhã',
    objective:'Aponte a seta para a bomba aberta e avise Marta.',
    opening:'O carro entrou na fila errada. A bomba 03 está isolada pelos cones.',
    clues:[
      {label:'Seta', x:18, y:66, fact:'A seta antiga fez o carro entrar na fila errada.'},
      {label:'Bomba 03', x:47, y:31, fact:'Os cones isolam a bomba 03. A bomba 01 continua aberta.'},
      {label:'Marta', x:79, y:37, fact:'Marta é a supervisora. Pelo rádio, ela pode chamar a colega da entrada para orientar os carros.'}
    ],
    result:{
      text:'Corrigir a seta para a bomba 01 e chamar Marta para orientar a fila.',
      g:'com',k:'s',outcome:'fila',
      consequence:'Marta orientou a fila e o carro seguiu a seta até a bomba 01.',
      example:'Você corrigiu a orientação e chamou a supervisora para ajudar a fila.'
    },
    steps:[]
  },
  {
    title:'Cinco minutos para apresentar', time:'10:55 · Fim da manhã',
    objective:'Organize as falas, distribua as tarefas e prepare um plano para o vídeo.',
    opening:'Faltam cinco minutos. Há três arquivos e só um computador.',
    scene:[['Lia','Tenho os slides e o vídeo no computador.'],['Ravi','Posso abrir com o protótipo ou ficar na operação.']],
    steps:[{
      q:'Que ordem de falas e tarefas você combina com a turma?',
      inspect:'Conferir os arquivos',
      facts:[['01 · Slides','Trazem o contexto e o objetivo da apresentação.'],['02 · Vídeo','Mostra o protótipo funcionando. Precisa ser testado.'],['03 · Roteiro','Tem os nomes, os tempos de fala e a descrição da demonstração.']],
      justify:'Que pista fez você escolher essa abertura?',
      o:[
        ['Abra com os slides de Lia, passe a fala para Ravi na demonstração e deixe uma pessoa no computador.', 'equ','Lia dá o contexto primeiro. Ravi prepara o protótipo enquanto a operação testa o vídeo.', true,'slides','Você combinou a ordem das falas e distribuiu os papéis da turma.'],
        ['Ravi começa com a demonstração ao vivo, Lia explica os slides depois e uma terceira pessoa opera o computador.', 'ada','A plateia vê o protótipo logo no início. Lia usa o tempo da demonstração para preparar o contexto.', true,'demo','Você organizou a abertura com uma demonstração e distribuiu os papéis da turma.'],
        ['Peça que todos abram seus arquivos quando chegar a vez de falar.', 'fer','Falta combinar a ordem e quem opera o único computador. Isso pode interromper a apresentação.']
      ]
    },{
      q:'O vídeo não abre. Como a turma mantém a parte que ele explicava?',
      o:[
        ['Use o protótipo e o roteiro para explicar ao vivo o que o vídeo mostraria.', 'ada','A turma consegue mostrar o processo e o telão acende com os slides.', true,'projetor'],
        ['Insista em abrir o vídeo até funcionar.', 'fer','A turma pode perder o horário. Use um material que já está disponível.'],
        ['Pule a parte do vídeo sem explicar o processo.', 'equ','A plateia fica sem a explicação. O protótipo e o roteiro permitem manter essa parte.']
      ]
    }]
  },
  {
    title:'O presente para Ana', time:'13:40 · Início da tarde',
    objective:'Escute Ana, compare os livros e explique a indicação.',
    opening:'Ana parou diante da vitrine. Ela quer um presente para uma criança.',
    scene:[['Ana','Quero um livro que a criança consiga ler sozinha. O que você me recomenda?']],
    clues:['É para uma criança de oito anos.', 'A criança quer ler por conta própria.', 'O assunto favorito é o céu à noite.', 'Ana pediu ilustrações.', 'O orçamento é de até R$ 35.'],
    steps:[{
      q:'Depois de conversar com Ana, que livro você indica e por quê?',
      inspect:'Comparar as capas e fichas',
      facts:[['Meu Primeiro Céu','R$ 32 · 8 a 10 anos · ilustrado · céu noturno'],['Atlas de Astronomia','R$ 35 · adultos · diagramas · texto técnico'],['Histórias da Lua','R$ 48 · 7 a 10 anos · ilustrado · contos'],['Estrelas no Quintal','R$ 34 · 7 a 9 anos · ilustrado · constelações']],
      justify:'Qual pista da conversa sustenta a sua indicação?',
      o:[
        ['Indique Meu Primeiro Céu: é ilustrado, adequado aos oito anos e custa R$ 32.', 'emp','Ana sorri: reconheceu o assunto de que a criança gosta.', true,'ceu','Você indicou um livro adequado à idade, ao interesse e ao orçamento.'],
        ['Indique Estrelas no Quintal: fala de constelações, tem ilustrações e custa R$ 34.', 'emp','Ana diz que observar constelações também vai interessar à criança.', true,'estrelas','Você explicou como o livro atende ao interesse de Ana e respeita o orçamento.'],
        ['Indique o Atlas de Astronomia porque custa R$ 35.', 'tec','O orçamento está certo, mas o Atlas é para adultos. A criança precisa conseguir ler por conta própria.'],
        ['Indique Histórias da Lua porque é ilustrado.', 'log','O livro é adequado à idade, mas custa R$ 48. O limite de Ana é R$ 35.']
      ]
    },{
      q:'A última cópia da sua indicação acabou de ser vendida. Como você segue com o atendimento?',
      justify:'O que você quer confirmar com Ana antes de fechar a indicação?',
      o:[
        ['Mostre a outra opção ilustrada de até R$ 35 e explique como ela atende ao que Ana pediu.', 'ada','Ana compara a alternativa e escolhe um presente que cabe no orçamento.', true,'presente'],
        ['Pergunte se ela prefere explorar constelações ou conhecer melhor a Lua antes de propor outro título.', 'emp','Ana esclarece o interesse. Vocês têm uma pista para procurar outra opção dentro do orçamento.', true,'pergunta'],
        ['Ofereça Histórias da Lua sem mencionar que custa R$ 48.', 'prf','Ana ainda tem o mesmo limite. Compare o preço ou pergunte antes de oferecer algo fora dele.']
      ]
    }]
  },
  {
    title:'Por onde passa o móvel?', time:'15:50 · Meio da tarde',
    objective:'Meça as duas rotas, confira a curva e combine quem guia.',
    opening:'O móvel passa pela porta, mas a curva logo depois pode prender a carga.',
    scene:[['Joana · entregadora','Para virar com segurança, nosso gabarito pede 1,60 m × 1,60 m livres.']],
    steps:[{
      q:'Por onde a equipe deve levar o móvel de 1,50 m × 0,70 m?',
      inspect:'Estender a fita métrica',
      facts:[['A · Rota curta','Porta de 0,85 m. A curva só tem 1,20 m × 1,20 m livres.'],['B · Rota do depósito','Porta de 0,95 m e curva de 1,80 m × 1,80 m com o corredor livre.']],
      o:[
        ['Use a rota B. A porta comporta o móvel e o espaço para virar supera o mínimo do gabarito.', 'tec','A rota B é mais longa, mas a equipe consegue virar o móvel dentro do espaço livre.', true,'rota-b','Você comparou as portas e confirmou que havia espaço para virar o móvel.'],
        ['Use a rota A. A porta é mais larga que o móvel e o caminho é mais curto.', 'log','A porta comporta a largura, mas os 1,20 m da curva ficam abaixo do mínimo de 1,60 m.']
      ]
    },{
      q:'Como vocês combinam a manobra pela rota B?',
      o:[
        ['Joana guia com visão da curva. A dupla combina os sinais de parar e virar antes de mover a carga.', 'equ','A dupla segue os sinais, faz a curva e instala o móvel para a mostra.', true,'movel'],
        ['Cada pessoa vira a carga quando achar que chegou à curva.', 'com','Sem uma pessoa guiando e sinais combinados, a dupla pode tentar virar em momentos diferentes.']
      ]
    }]
  },
  {
    title:'A entrega da mostra', time:'17:30 · Fim da tarde',
    objective:'Priorize os pedidos, cuide do atraso e confira cada sacola.',
    opening:'Dois pedidos chegaram ao balcão. Só há um pão pronto.',
    scene:[['Ana','Meu lanche vai para a mesa da mostra. Volto às 17:40.'],['Beto','Passo às 18:00 para buscar a minha sacola.']],
    steps:[{
      q:'Qual pedido você monta primeiro?',
      inspect:'Ler as fichas de retirada',
      facts:[['Ana · 17:40','2 frutas e 1 pão.'],['Beto · 18:00','1 fruta e 1 pão.'],['Estoque às 17:30','3 frutas e 1 pão. A previsão inicial da nova fornada é 17:50.']],
      o:[
        ['Monte o pedido da Ana agora e reserve a fruta e o próximo pão para Beto.', 'log','O pão disponível vai para o prazo mais curto. Beto fica com o pão da próxima fornada.', true,'prioridade','Você priorizou o pedido mais urgente e conferiu os itens antes de entregar.'],
        ['Monte o pedido de Beto e deixe Ana para a próxima fornada.', 'ada','O próximo pão está previsto para 17:50, depois da retirada da Ana às 17:40.']
      ]
    },{
      q:'Divida as tarefas enquanto o pão de Beto ainda está no forno.',
      o:[
        ['Uma pessoa separa os itens da Ana. A outra identifica as sacolas e acompanha a fornada.', 'equ','O pedido urgente avança e a dupla consegue acompanhar o pedido pendente.', true,'dupla'],
        ['As duas pessoas esperam a fornada para montar os pedidos juntos.', 'log','A espera atrasa o pedido que já pode ser montado.'],
        ['As duas pessoas embalam sem combinar de quem é cada sacola.', 'ada','Sem combinar de quem é cada sacola, fica fácil trocar os pedidos.']
      ]
    },{
      q:'A fornada atrasou para 18:10. O que você combina com Beto?',
      justify:'Que dado da ficha ou da fornada sustenta a sua proposta?',
      o:[
        ['Avise sobre o atraso e ofereça retirada às 18:15. Beto confirma que pode voltar.', 'com','O pedido continua com pão. Beto confirma o novo horário de retirada.', true,'18:15'],
        ['Avise sobre o atraso e ofereça um biscoito embalado pelo mesmo preço. Beto confirma que aceita a troca.', 'ada','O pedido fica pronto para as 18:00. A troca autorizada é anotada na ficha de Beto.', true,'troca'],
        ['Mantenha a retirada às 18:00 e só explique quando Beto chegar.', 'prf','Beto faria o trajeto sem saber que o pedido não está pronto. Avise com antecedência e combine uma solução.']
      ]
    },{
      q:'Compare as etiquetas e coloque os itens conferidos nas sacolas.',
      pack:true,
      o:[
        ['Etiquete para Ana e Beto e entregue conforme os horários combinados.', 'tec','As duas sacolas saem identificadas, com os itens contados. O lanche da mostra chega a tempo.', true,'sacolas'],
        ['Use uma etiqueta sem nome nas duas sacolas para ganhar tempo.', 'prf','As duas sacolas têm quantidades diferentes. Confira os nomes nas etiquetas antes de entregar.']
      ]
    }]
  }
];

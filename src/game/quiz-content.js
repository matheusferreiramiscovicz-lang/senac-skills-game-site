/* Each scenario gives all four preferences the same primary exposure.
   Weights describe a choice in this game, not measured professional ability. */
const PROFILE_AXES = {
  com:{name:'Comunicação',profile:'comunicador',kind:'s',description:'esclarecer expectativas e tornar informações compreensíveis',practice:'Antes de propor uma solução, resuma o problema e confirme o entendimento com alguém.'},
  equ:{name:'Colaboração',profile:'colaborativo',kind:'s',description:'construir acordos e coordenar pessoas com necessidades diferentes',practice:'Em uma tarefa em dupla, combine responsabilidades e faça uma checagem conjunta no meio do caminho.'},
  log:{name:'Análise e planejamento',profile:'analítico',kind:'h',description:'comparar evidências, organizar prioridades e investigar causas',practice:'Compare duas alternativas usando prazo, impacto e risco antes de escolher a próxima ação.'},
  tec:{name:'Execução técnica',profile:'prático e técnico',kind:'h',description:'testar ferramentas e transformar uma ideia em uma solução que funciona',practice:'Monte um pequeno teste com critério de sucesso e registre o que funcionou antes de ampliar a solução.'}
};
const profileOption=(id,text,axis,secondary)=>({id,text,axis,weights:{[axis]:3,[secondary]:1}});
const PROFILE_CASES = [
  {id:'prazo',title:'Entrega sob pressão',context:'Faltam 40 minutos para uma entrega. Há uma inconsistência no relatório e a pessoa que o solicitou ainda espera a versão completa.',q:'Qual seria sua primeira contribuição?',options:[
    profileOption('alinhar','Alinhar uma entrega parcial com quem pediu, explicando o impacto da inconsistência.','com','log'),
    profileOption('dividir','Combinar com a equipe quem investiga, quem revisa e quem prepara a entrega.','equ','com'),
    profileOption('rastrear','Rastrear a origem da diferença e estimar quais partes do relatório ela afeta.','log','tec'),
    profileOption('corrigir','Testar uma correção em uma cópia e validar o trecho que precisa sair primeiro.','tec','equ')
  ]},
  {id:'sistema',title:'Uma ferramenta nova',context:'A equipe precisa começar a usar um sistema em uma semana. O manual existe, mas ninguém tem experiência prática e os atendimentos continuam.',q:'Por onde você prefere começar?',options:[
    profileOption('guia','Traduzir o manual em um guia curto com exemplos das dúvidas do atendimento.','com','tec'),
    profileOption('duplas','Organizar duplas para aprender juntas e combinar como compartilhar descobertas.','equ','log'),
    profileOption('riscos','Mapear os processos mais críticos e planejar testes pela chance de falha.','log','com'),
    profileOption('prototipo','Configurar um ambiente de teste e simular um atendimento de ponta a ponta.','tec','equ')
  ]},
  {id:'discordancia',title:'Duas propostas boas',context:'Dois colegas defendem soluções viáveis. Uma atende mais pessoas agora; a outra reduz o retrabalho no mês seguinte. Só há recursos para uma.',q:'Que contribuição você tende a oferecer primeiro?',options:[
    profileOption('traduzir','Explicar as duas propostas em linguagem comum para que todos entendam a decisão.','com','equ'),
    profileOption('acordo','Conduzir uma conversa para ouvir necessidades e construir um acordo entre os colegas.','equ','tec'),
    profileOption('criterios','Comparar custo, alcance e retrabalho usando critérios combinados antes da escolha.','log','com'),
    profileOption('piloto','Criar um pequeno piloto para observar o efeito de cada proposta na prática.','tec','log')
  ]},
  {id:'cliente',title:'Um pedido pouco claro',context:'Uma cliente quer “algo simples e bonito”, tem orçamento limitado e precisa decidir hoje. Há várias opções que atendem parte do pedido.',q:'O que você prefere fazer primeiro?',options:[
    profileOption('perguntar','Fazer perguntas e reformular o pedido até esclarecer o que “simples” significa para ela.','com','log'),
    profileOption('envolver','Chamar uma pessoa de outra área para construir uma indicação junto com a cliente.','equ','com'),
    profileOption('comparar','Organizar as opções por preço, prazo e requisitos para comparar os compromissos.','log','tec'),
    profileOption('demonstrar','Montar uma demonstração rápida de duas opções para a cliente experimentar.','tec','equ')
  ]},
  {id:'erro',title:'Um erro que voltou',context:'Uma falha reapareceu após duas correções. Os clientes precisam de uma resposta e a equipe tem registros incompletos do que foi alterado.',q:'Qual papel você assumiria com mais naturalidade?',options:[
    profileOption('retorno','Preparar uma atualização clara aos clientes, com o que já se sabe e o próximo retorno.','com','equ'),
    profileOption('reunir','Reunir quem participou das correções para reconstruir o ocorrido sem atribuir culpa.','equ','log'),
    profileOption('hipoteses','Cruzar os registros disponíveis e testar hipóteses sobre a causa da repetição.','log','tec'),
    profileOption('reproduzir','Reproduzir a falha em teste e preparar uma correção com uma forma de verificar o resultado.','tec','com')
  ]},
  {id:'evento',title:'Mudança de última hora',context:'O espaço de um evento ficou indisponível na véspera. Há um local menor, uma transmissão possível e participantes com necessidades diferentes.',q:'Onde você prefere concentrar sua energia inicial?',options:[
    profileOption('mensagem','Preparar uma comunicação que explique a mudança e oriente cada grupo de participantes.','com','tec'),
    profileOption('reorganizar','Combinar novos papéis com a equipe e negociar apoio para atender os participantes.','equ','com'),
    profileOption('capacidade','Comparar capacidade, acessibilidade, custo e prazo das alternativas antes de recomendar uma.','log','equ'),
    profileOption('conectar','Testar som, conexão e transmissão para saber o que é possível entregar de verdade.','tec','log')
  ]},
  {id:'melhoria',title:'Uma melhoria com pouco recurso',context:'Você ganhou duas horas por semana para melhorar uma rotina. O problema incomoda a equipe, mas não há orçamento para uma solução grande.',q:'Qual abordagem mais combina com sua iniciativa?',options:[
    profileOption('orientacao','Criar orientações simples para reduzir as dúvidas mais frequentes de quem usa a rotina.','com','log'),
    profileOption('escuta','Ouvir os envolvidos e organizar uma experiência de melhoria construída pelo grupo.','equ','tec'),
    profileOption('medir','Medir onde se perde mais tempo e escolher uma mudança com impacto verificável.','log','equ'),
    profileOption('automatizar','Construir uma automação pequena e testar se ela reduz o trabalho repetitivo.','tec','com')
  ]},
  {id:'aprendizado',title:'O próximo passo',context:'Depois de um projeto difícil, você pode dedicar uma tarde para aprender e compartilhar algo. Todas as opções abaixo seriam úteis para a equipe.',q:'O que você escolheria fazer?',options:[
    profileOption('apresentar','Preparar uma apresentação que torne as lições do projeto fáceis de entender e usar.','com','equ'),
    profileOption('trocar','Facilitar uma troca entre colegas para reconhecer contribuições e combinar melhorias.','equ','com'),
    profileOption('estudar','Estudar os resultados e estruturar um plano para evitar os principais problemas.','log','tec'),
    profileOption('construir','Experimentar uma ferramenta e construir um exemplo que a equipe possa reutilizar.','tec','log')
  ]}
];

const KNOWLEDGE_QUIZ = [
  {id:'escuta',area:'Comunicação',context:'Uma cliente diz: “Preciso de um livro fácil para meu pai. Ele abandonou o último porque se cansava lendo.”',q:'Qual pergunta reduz melhor a incerteza antes da indicação?',explanation:'A dificuldade pode estar no tema, no tamanho da letra ou na extensão do texto. Esclarecer a barreira evita recomendar algo apenas por suposição.',o:[
    ['O que o cansava: o assunto, a letra ou o tamanho do texto?',{correct:true}],
    ['Qual é o menor livro que ele já conseguiu terminar?',{comment:'O tamanho pode importar, mas essa pergunta já presume que ele é a causa. Primeiro esclareça a barreira.'}],
    ['Ele prefere levar o livro mais vendido ou o mais barato?',{comment:'Preço e popularidade não esclarecem por que a leitura foi difícil.'}],
    ['Podemos começar por um livro infantil, que é mais simples?',{comment:'Essa sugestão antecipa uma solução sem conhecer a necessidade e os interesses dele.'}]
  ]},
  {id:'prioridade',area:'Planejamento',context:'Pedido A: entrega às 14h, preparo de 20 minutos. Pedido B: entrega às 13h30, preparo de 15 minutos. Agora são 13h10; só uma pessoa pode preparar os pedidos.',q:'Qual sequência atende aos dois prazos?',explanation:'Preparar B primeiro leva até 13h25; preparar A em seguida termina às 13h45. Ambos ficam prontos antes do prazo.',o:[
    ['Preparar B primeiro e depois A.',{correct:true}],
    ['Preparar A primeiro, pois exige mais tempo.',{comment:'A termina às 13h30 e B às 13h45, quinze minutos depois do prazo de B.'}],
    ['Alternar cinco minutos em cada pedido até terminar.',{comment:'Ao alternar, B termina depois das 13h30. Começá-lo e concluí-lo primeiro preserva seu prazo.'}],
    ['Pedir que os dois clientes retirem às 14h.',{comment:'É possível atender aos horários originais; não é necessário mudar os dois compromissos.'}]
  ]},
  {id:'percentual',area:'Análise de dados',context:'Na semana passada houve 8 erros em 100 entregas. Nesta semana houve 12 erros em 200 entregas.',q:'O que os dados permitem concluir?',explanation:'A quantidade de erros cresceu, mas a taxa caiu de 8% para 6%. Para comparar períodos com volumes diferentes, use a proporção.',o:[
    ['A taxa de erro caiu de 8% para 6%, embora o total de erros tenha aumentado.',{correct:true}],
    ['A qualidade piorou 50%, pois os erros passaram de 8 para 12.',{comment:'O total de entregas dobrou. Comparar apenas a contagem de erros ignora a diferença de volume.'}],
    ['A taxa de erro caiu pela metade porque as entregas dobraram.',{comment:'12/200 equivale a 6%, não a 4%. O número de erros também mudou.'}],
    ['A taxa de erro foi igual, pois os dois períodos tiveram mais de 90% de acertos.',{comment:'Estar acima de 90% de acertos não torna as taxas iguais: elas foram 8% e 6% de erro.'}]
  ]},
  {id:'responsabilidade',area:'Colaboração',context:'Lia está etiquetando as caixas. Ravi começou a etiquetar as mesmas caixas, mas ninguém confere os itens; a retirada começa em dez minutos.',q:'Qual ação resolve melhor a sobreposição?',explanation:'Definir em voz alta quem etiqueta e quem confere cobre as duas etapas. Uma checagem conjunta no final reduz o risco de itens faltando.',o:[
    ['Combinar que Lia etiqueta e Ravi confere, com uma checagem final dos dois.',{correct:true}],
    ['Deixar os dois etiquetando para terminar essa etapa mais depressa.',{comment:'A etiquetagem pode acelerar, mas a conferência continua sem responsável.'}],
    ['Pedir que Ravi espere Lia terminar para decidir o que fazer.',{comment:'A conferência poderia começar agora; esperar consome o prazo disponível.'}],
    ['Escolher por sorteio quem faz tudo, para evitar discordância.',{comment:'Concentrar as duas tarefas em uma pessoa desperdiça o apoio disponível e não resolve a coordenação.'}]
  ]},
  {id:'validacao',area:'Verificação técnica',context:'Uma alteração deve impedir o envio de um formulário sem telefone. A página continua com a mesma aparência.',q:'Qual verificação oferece evidência mais completa da alteração?',explanation:'Teste o caminho inválido e o válido: sem telefone, o envio deve ser bloqueado com uma mensagem; com dados válidos, deve funcionar. Aparência não comprova validação.',o:[
    ['Tentar enviar sem telefone e depois com um telefone válido, verificando bloqueio e sucesso.',{correct:true}],
    ['Conferir se o botão de envio manteve a cor prevista.',{comment:'A cor verifica apresentação, mas não mostra se o campo obrigatório bloqueia o envio.'}],
    ['Preencher tudo corretamente e observar se o envio funciona.',{comment:'Isso testa o caminho válido, mas não verifica se a ausência do telefone é bloqueada.'}],
    ['Tentar enviar sem telefone e encerrar o teste se bloquear.',{comment:'O bloqueio é necessário, mas também é preciso verificar se um cadastro válido continua funcionando.'}]
  ]},
  {id:'divergencia',area:'Comunicação',context:'Um colega afirma que o pedido está pronto; a planilha marca “aguardando”. O cliente está no balcão e você ainda não conferiu os produtos.',q:'Qual resposta evita prometer algo sem confirmação?',explanation:'Informar o que será verificado e combinar um retorno preserva clareza sem afirmar uma disponibilidade ainda incerta.',o:[
    ['Vou conferir o pedido com a equipe e volto com uma posição em cinco minutos.',{correct:true}],
    ['Seu pedido está pronto; a planilha deve estar desatualizada.',{comment:'Você tomou uma das fontes como certa sem conferir a divergência.'}],
    ['O sistema diz que não está pronto; será preciso voltar outro dia.',{comment:'A informação também está em disputa. Confirme antes de adiar a retirada.'}],
    ['Há um erro de alguém da equipe, mas vou tentar resolver.',{comment:'Atribuir culpa não esclarece o status. Informe a verificação e o próximo retorno.'}]
  ]},
  {id:'estoque',area:'Planejamento',context:'Ana precisa de 4 unidades até as 15h. Beto precisa de 3 até as 17h. Há 5 em estoque, e mais 4 chegam às 16h.',q:'Qual plano atende aos dois pedidos sem prometer estoque inexistente?',explanation:'Separe 4 para Ana. Restará 1 unidade; com a chegada de 4 às 16h, haverá 5 para atender às 3 de Beto antes das 17h.',o:[
    ['Separar 4 para Ana agora e montar o pedido de Beto após a reposição das 16h.',{correct:true}],
    ['Entregar 3 para Beto agora e deixar Ana para a reposição.',{comment:'Ana precisaria esperar até as 16h, uma hora depois do prazo dela.'}],
    ['Dividir as 5 unidades proporcionalmente e considerar os dois pedidos atendidos.',{comment:'Entregas parciais não atendem às quantidades combinadas sem um novo acordo.'}],
    ['Esperar a reposição para separar os dois pedidos juntos.',{comment:'A reposição chega depois do prazo de Ana, embora já exista estoque para atendê-la.'}]
  ]},
  {id:'causa',area:'Análise de dados',context:'Depois da troca de sistema, as reclamações dobraram. No mesmo período, o volume de atendimentos triplicou e um novo produto começou a ser vendido.',q:'Qual é o próximo passo mais fundamentado?',explanation:'A coincidência de datas não prova causa. Compare taxas e separe grupos por sistema, produto e período para investigar as hipóteses.',o:[
    ['Comparar reclamações por atendimento e separar os dados por produto e período.',{correct:true}],
    ['Concluir que o sistema novo causou o aumento e voltar imediatamente ao anterior.',{comment:'Há outras mudanças simultâneas. A relação temporal, sozinha, não identifica a causa.'}],
    ['Concluir que não existe problema, já que os atendimentos triplicaram.',{comment:'A taxa geral pode ter caído e ainda esconder um problema concentrado em um produto ou grupo.'}],
    ['Perguntar apenas a quem reclamou se a culpa foi do sistema.',{comment:'A percepção dos clientes ajuda, mas precisa ser cruzada com volume, grupos e registros.'}]
  ]},
  {id:'acordo',area:'Colaboração',context:'Uma equipe quer entregar o lote inteiro às 16h. Outra precisa de 10 peças às 14h e aceita receber o restante depois. Há capacidade para preparar essas 10 peças até as 13h50.',q:'Qual acordo atende melhor à necessidade apresentada?',explanation:'Uma entrega parcial combinada atende à retirada das 14h sem impedir o preparo do restante. A decisão usa a necessidade e a capacidade informadas.',o:[
    ['Combinar a entrega das 10 peças às 14h e definir o prazo do restante com as equipes.',{correct:true}],
    ['Manter o lote inteiro às 16h para tratar todas as peças da mesma forma.',{comment:'A uniformidade do lote não atende à necessidade de 10 peças às 14h.'}],
    ['Prometer o lote inteiro às 14h para encerrar a discussão.',{comment:'Só foi confirmada capacidade para 10 peças até esse horário; prometer o lote todo extrapola a evidência.'}],
    ['Deixar a equipe que fala mais alto decidir o horário.',{comment:'A força da argumentação não substitui os critérios de necessidade, prazo e capacidade.'}]
  ]},
  {id:'reproducao',area:'Verificação técnica',context:'Uma falha aparece às vezes ao salvar um arquivo. Um colega sugere alterar três configurações de uma vez e observar se melhora.',q:'Qual procedimento ajuda mais a descobrir a causa?',explanation:'Registrar as condições e alterar uma variável por vez permite relacionar o resultado a uma mudança. Repetir o teste ajuda a lidar com uma falha intermitente.',o:[
    ['Registrar quando ocorre, reproduzir o problema e testar uma alteração por vez.',{correct:true}],
    ['Alterar as três configurações e considerar resolvido se o primeiro teste funcionar.',{comment:'Um sucesso isolado não elimina uma falha intermitente, e três mudanças juntas dificultam identificar a causa.'}],
    ['Reinstalar tudo antes de registrar as condições da falha.',{comment:'A reinstalação pode apagar pistas importantes e não mostra qual condição causava o problema.'}],
    ['Pedir aos usuários que tentem novamente sempre que falhar.',{comment:'Isso contorna o efeito, mas não produz uma investigação da causa nem valida uma correção.'}]
  ]}
];

function scoreProfile(answers) {
  const keys=Object.keys(PROFILE_AXES),totals=Object.fromEntries(keys.map(key=>[key,0]));
  const counts=Object.fromEntries(keys.map(key=>[key,{most:0,least:0}]));
  const seen=new Set();
  for(const answer of answers){
    const scenario=PROFILE_CASES.find(item=>item.id===answer.caseId);
    const most=scenario?.options.find(option=>option.id===answer.most);
    const least=scenario?.options.find(option=>option.id===answer.least);
    if(!most||!least||most===least||seen.has(scenario.id))throw Error('Escolhas de perfil inválidas');
    seen.add(scenario.id);
    keys.forEach(key=>totals[key]+=3+(most.weights[key]||0)-(least.weights[key]||0));
    counts[most.axis].most++;counts[least.axis].least++;
  }
  const sum=Object.values(totals).reduce((a,b)=>a+b,0);
  const ranked=keys.map(key=>({key,...PROFILE_AXES[key],points:totals[key],share:sum?totals[key]/sum:0,...counts[key]})).sort((a,b)=>b.points-a.points);
  ranked.forEach(axis=>axis.percent=Math.floor(axis.share*100));
  const rounding=[...ranked].sort((a,b)=>(b.share*100-b.percent)-(a.share*100-a.percent));
  if(sum)for(let n=0,left=100-ranked.reduce((total,axis)=>total+axis.percent,0);n<left;n++)rounding[n].percent++;
  const soft=sum?keys.filter(key=>PROFILE_AXES[key].kind==='s').reduce((n,key)=>n+totals[key],0)/sum:.5;
  return {ranked,soft,hard:1-soft,kind:Math.abs(soft-.5)<=.06?'b':soft>.5?'s':'h',total:answers.length};
}

function startProfileChallenge(){
  clr();nav(menu);S.mode='Descubra o seu perfil';S.ph=-1;practiceScreen('quick');
  const cases=sh(PROFILE_CASES),answers=[];
  app.innerHTML=`<section class="practice-shell assessment-intro">${practiceHeader('Descubra o seu perfil','Oito situações para explorar seu jeito de agir.','4–6 minutos')}<p>Em cada situação, marque o que <strong>mais</strong> e o que <strong>menos</strong> combina com sua primeira reação. Todas as alternativas são possíveis; você vai comparar prioridades.</p><p>Responda pensando no que costuma fazer. Você pode rever as escolhas antes de concluir.</p><button class="quiz-next" id="profile-start">Começar <span aria-hidden="true">→</span></button></section>`;
  $('#profile-start').onclick=()=>step(0);
  function step(index){
    if(index===cases.length)return profileResult(answers);
    const scenario=cases[index],options=sh(scenario.options),saved=answers[index];
    let most=saved?.most,least=saved?.least,advanced=false;
    app.innerHTML=`<section class="practice-shell profile-scenario">${practiceHeader('Descubra o seu perfil','Escolha duas prioridades diferentes.',`Situação ${index+1} de ${cases.length}`)}<div class="assessment-progress" role="progressbar" aria-label="Situações respondidas" aria-valuemin="0" aria-valuemax="${cases.length}" aria-valuenow="${index}"><i style="width:${index/cases.length*100}%"></i></div><section class="quiz-card"><p class="quiz-kicker">${esc(scenario.title)}</p><p class="quiz-context">${esc(scenario.context)}</p><h2 id="profile-question" tabindex="-1">${esc(scenario.q)}</h2><p class="quiz-help" id="rank-help">Marque uma opção em “Mais me representa” e outra em “Menos me representa”.</p><div class="profile-options">${options.map((option,j)=>`<article class="profile-option"><p id="rank-${j}">${esc(option.text)}</p><div role="group" aria-labelledby="rank-${j}" aria-describedby="rank-help"><button type="button" data-rank="most" data-option="${option.id}" aria-pressed="false">Mais me representa</button><button type="button" data-rank="least" data-option="${option.id}" aria-pressed="false">Menos me representa</button></div></article>`).join('')}</div><p class="rank-status" role="status" aria-live="polite"></p><div class="assessment-actions"><button class="intro-link" id="profile-back" ${index===0?'hidden':''}>Voltar à situação anterior</button><button class="quiz-next" id="rank-next" disabled>${index===cases.length-1?'Ver meu perfil':'Próxima situação'} <span aria-hidden="true">→</span></button></div></section></section>`;
    const sync=()=>{
      app.querySelectorAll('[data-rank]').forEach(button=>{
        const selected=(button.dataset.rank==='most'?most:least)===button.dataset.option;
        button.setAttribute('aria-pressed',String(selected));
      });
      $('#rank-next').disabled=!most||!least;
      $('.rank-status').textContent=most&&least?'Duas escolhas marcadas. Você pode alterar antes de continuar.':most?'Agora marque a opção que menos representa você.':least?'Agora marque a opção que mais representa você.':'Nenhuma escolha marcada.';
    };
    app.querySelectorAll('[data-rank]').forEach(button=>button.onclick=()=>{
      const id=button.dataset.option;
      if(button.dataset.rank==='most'){most=most===id?undefined:id;if(least===most)least=undefined;}
      else{least=least===id?undefined:id;if(most===least)most=undefined;}
      sync();
    });
    const remember=()=>{answers[index]={caseId:scenario.id,most,least};};
    $('#profile-back').onclick=()=>{remember();step(index-1);};
    $('#rank-next').onclick=()=>{if(advanced||!most||!least)return;advanced=true;remember();step(index+1);};
    sync();$('#profile-question').focus({preventScroll:true});window.scrollTo(0,0);
  }
}

function profileResult(answers){
  clr();nav(menu);S.mode='Descubra o seu perfil';S.ph=-1;
  const report=scoreProfile(answers),[first,second]=report.ranked;
  const combined=first.share-second.share<.035;
  const title=combined?'Perfil combinado':`Tendência ${first.profile}`;
  const soft=Math.round(report.soft*100),evidence=answers.filter(answer=>PROFILE_CASES.find(item=>item.id===answer.caseId).options.find(option=>option.id===answer.most).axis===first.key).slice(0,2);
  practiceScreen('quick');
  app.innerHTML=`<section class="practice-shell profile-result">${practiceHeader('Seu perfil nas escolhas',`${answers.length} situações · ${answers.length*2} prioridades comparadas`)}<header class="profile-summary"><p class="quiz-kicker">${{s:'Preferência por relações e comunicação',h:'Preferência por análise e execução',b:'Preferências distribuídas entre pessoas e técnica'}[report.kind]}</p><h2 tabindex="-1">${esc(title)}</h2><p>Suas escolhas deram mais espaço a <strong>${esc(first.name.toLowerCase())}</strong> e <strong>${esc(second.name.toLowerCase())}</strong>. Você priorizou ${esc(first.description)}.</p></header><h2>Distribuição das preferências</h2><p class="assessment-note">Os percentuais comparam as prioridades escolhidas; não medem quanto você domina cada habilidade.</p><div class="profile-balance"><span>Soft skills <b>${soft}%</b></span><span>Hard skills <b>${100-soft}%</b></span><div class="balance-track" role="img" aria-label="Preferências: ${soft}% soft skills e ${100-soft}% hard skills"><i style="width:${soft}%"></i></div></div><ol class="profile-dimensions">${report.ranked.map(axis=>`<li><div><strong>${esc(axis.name)}</strong><span>${axis.percent}%</span></div><div class="dimension-track"><i style="width:${axis.share*100}%"></i></div><small>Mais: ${axis.most} vezes · Menos: ${axis.least} vezes</small></li>`).join('')}</ol>${evidence.length?`<section><h2>Como isso apareceu</h2><ul class="profile-evidence">${evidence.map(answer=>{const scenario=PROFILE_CASES.find(item=>item.id===answer.caseId),option=scenario.options.find(item=>item.id===answer.most);return `<li><strong>${esc(scenario.title)}</strong><p>${esc(option.text)}</p></li>`;}).join('')}</ul></section>`:''}<section class="profile-practice"><h2>Uma experiência para ampliar seu repertório</h2><p>${esc(report.ranked.at(-1).practice)}</p><p class="assessment-note">Uma preferência menos escolhida pode depender do contexto; ela não significa falta de capacidade.</p></section><p class="assessment-note">Este é um retrato das suas respostas neste jogo, não uma avaliação profissional validada.</p><div class="assessment-actions"><button class="quiz-next" id="profile-retry">Responder novamente</button><button class="intro-link" id="assessment-menu">Voltar aos modos</button></div></section>`;
  $('#profile-retry').onclick=startProfileChallenge;$('#assessment-menu').onclick=menu;
  $('.profile-summary h2').focus({preventScroll:true});window.scrollTo(0,0);
}

function startKnowledgeQuiz(){
  clr();nav(menu);S.mode='Quiz';S.ph=-1;practiceScreen('training');
  const questions=sh(KNOWLEDGE_QUIZ),answers=[];
  const quizBrand='<div class="quiz-brand"><img src="assets/branding/senac-cover.png" alt="Senac"></div>';
  function step(){
    const index=answers.length;
    if(index===questions.length)return review();
    const task=questions[index];
    app.innerHTML=`<section class="practice-shell knowledge-quiz">${quizBrand}${practiceHeader('Quiz Skills','Leia o cenário e escolha a ação mais adequada.',`Questão ${index+1} de ${questions.length}`)}<div class="assessment-progress" role="progressbar" aria-label="Questões respondidas" aria-valuemin="0" aria-valuemax="${questions.length}" aria-valuenow="${index}"><i style="--progress-from:${Math.max(0,index-1)/questions.length*100}%;width:${index/questions.length*100}%"></i></div><div id="q"></div></section>`;
    question(task,$('#q'),choice=>{answers.push({task,choice});step();},index===questions.length-1?'Ver revisão':'Próxima questão');
    window.scrollTo(0,0);
  }
  function review(){
    const correct=answers.filter(answer=>answer.choice[1].correct).length;
    const weak=[...new Set(answers.filter(answer=>!answer.choice[1].correct).map(answer=>answer.task.area))];
    app.innerHTML=`<section class="practice-shell knowledge-review">${quizBrand}${practiceHeader('Resultado do Quiz Skills',`${correct} acertos em ${questions.length} questões`)}<p>${correct===questions.length?'Você resolveu todos os cenários. Releia as explicações para consolidar o raciocínio.':`Para revisar: ${weak.map(esc).join(', ')}. Veja abaixo a resposta de cada cenário e o motivo.`}</p><ol class="knowledge-answers">${answers.map(({task,choice})=>`<li data-correct="${!!choice[1].correct}"><p class="quiz-kicker">${esc(task.area)} · ${choice[1].correct?'Acertou':'Para revisar'}</p><h2>${esc(task.q)}</h2><p><b>Sua resposta:</b> ${esc(choice[0])}</p>${!choice[1].correct?`<p><b>Resposta correta:</b> ${esc(task.o.find(([,meta])=>meta.correct)[0])}</p>`:''}<p>${esc(task.explanation)}</p></li>`).join('')}</ol><div class="assessment-actions"><button class="quiz-next" id="quiz-retry">Refazer Quiz Skills</button><button class="intro-link" id="assessment-menu">Voltar aos modos</button></div></section>`;
    $('#quiz-retry').onclick=startKnowledgeQuiz;$('#assessment-menu').onclick=menu;
    $('.knowledge-review h1').tabIndex=-1;$('.knowledge-review h1').focus({preventScroll:true});window.scrollTo(0,0);
  }
  step();
}

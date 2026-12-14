const $ = s => document.querySelector(s);
const app = $("#app");
const state = {
  step:0, player:{name:"",surname:"",age:15,city:"",height:190,position:"Meneur",hand:"Droite",personality:"Déterminé",style:"Créateur",strength:"Vision du jeu"},
  school:{name:"",city:"",colors:"Bleu nuit & argent",mascot:"Le Corbeau"},
  week:1, day:1, chapter:1, energy:85, morale:70, reputation:0, wins:0, losses:0, training:0, money:0,
  stats:{tir:55,passe:60,dribble:60,defense:55,vitesse:60,endurance:65,detente:55},
  roster:[], relationships:{}, log:[], opponentIndex:0, lastMatch:null, storyFlags:{}
};
const opponents=[
 {name:"Lycée Seirin",strength:69,star:"Équipe en pleine ascension",players:["Tetsuya Kuroko","Taiga Kagami","Junpei Hyuga","Shun Izuki"]},
 {name:"Lycée Kaijō",strength:76,star:"L'équipe de Ryōta Kise",players:["Ryōta Kise","Yukio Kasamatsu","Yoshitaka Moriyama"]},
 {name:"Lycée Shūtoku",strength:78,star:"L'équipe de Shintarō Midorima",players:["Shintarō Midorima","Kazunari Takao","Taisuke Ōtsubo"]},
 {name:"Lycée Tōō",strength:84,star:"L'équipe de Daiki Aomine",players:["Daiki Aomine","Shōichi Imayoshi","Ryō Sakurai"]},
 {name:"Lycée Yōsen",strength:82,star:"L'équipe de Atsushi Murasakibara",players:["Atsushi Murasakibara","Tatsuya Himuro"]},
 {name:"Lycée Rakuzan",strength:91,star:"L'équipe de Seijūrō Akashi",players:["Seijūrō Akashi","Reo Mibuchi","Kotaro Hayama"]}
];
const firstRoster=[
 {name:"Renji Sato",position:"Arrière",ovr:64,role:"Capitaine",personality:"Exigeant"},
 {name:"Daichi Moriyama",position:"Ailier",ovr:61,role:"Titulaire",personality:"Blagueur"},
 {name:"Kenta Fujii",position:"Ailier fort",ovr:63,role:"Titulaire",personality:"Discret"},
 {name:"Shōta Minami",position:"Pivot",ovr:66,role:"Titulaire",personality:"Protecteur"},
 {name:"Yuto Kanzaki",position:"Meneur",ovr:58,role:"Remplaçant",personality:"Nerveux"},
 {name:"Haruki Endo",position:"Arrière",ovr:57,role:"Remplaçant",personality:"Travailleur"},
 {name:"Toma Ishikawa",position:"Pivot",ovr:55,role:"Remplaçant",personality:"Timide"}
];
function header(kicker,title,desc){return `<div class="page-head"><div><div class="section-kicker">${kicker}</div><h2>${title}</h2><p>${desc}</p></div><div class="step">ÉTAPE ${state.step+1} / 5</div></div>`}
function button(label,fn,secondary=false){return `<button class="${secondary?'secondary-btn':'primary-btn'}" data-action="${fn}">${label}</button>`}
function render(){
 $("#season-label").textContent=`SAISON 1 · SEMAINE ${state.week}`;
 $("#phase-label").textContent=state.step<5?"CRÉATION DE CARRIÈRE":"CARRIÈRE EN COURS";
 if(state.step===0){app.innerHTML=`<section class="hero-screen"><div class="hero-copy"><p class="eyebrow">UNE NOUVELLE HISTOIRE COMMENCE</p><h1>MY<br><em>PLAYER.</em></h1><p class="hero-description">La Génération des Miracles a marqué le basket japonais. Une nouvelle équipe s'apprête à bouleverser l'équilibre. Écris ton propre chapitre.</p>${button('COMMENCER LA CARRIÈRE →','create') }<p class="micro-copy">HISTOIRE ORIGINALE · PERSONNAGE INÉDIT · CHOIX & CONSÉQUENCES</p></div><div class="hero-art"><div class="court-lines"></div><div class="ball">◉</div><div class="hero-number">01</div><div class="hero-caption">YOUR<br>LEGACY<br>STARTS HERE</div></div></section>`}
 if(state.step===1) renderPlayer();
 if(state.step===2) renderSchool();
 if(state.step===3) renderIntro();
 if(state.step===4) renderDashboard();
 if(state.step===5) renderStory();
}
function renderPlayer(){app.innerHTML=header("CRÉATION DU JOUEUR","QUI ES-TU ?","Ton parcours commence avant même ton premier entraînement.")+`
<div class="panel"><h3>IDENTITÉ</h3><div class="form-grid">
<div class="field"><label>Prénom</label><input id="p-name" maxlength="18" placeholder="Ex. Haruto" value="${esc(state.player.name)}"></div>
<div class="field"><label>Nom</label><input id="p-surname" maxlength="18" placeholder="Ex. Takahashi" value="${esc(state.player.surname)}"></div>
<div class="field"><label>Âge</label><select id="p-age">${[15,16,17].map(n=>`<option ${state.player.age==n?'selected':''}>${n}</option>`).join('')}</select></div>
<div class="field"><label>Ville d'origine</label><input id="p-city" placeholder="Ex. Yokohama" value="${esc(state.player.city)}"></div>
<div class="field"><label>Taille (cm)</label><input id="p-height" type="number" min="155" max="220" value="${state.player.height}"></div>
<div class="field"><label>Main dominante</label><select id="p-hand">${['Droite','Gauche','Ambidextre'].map(x=>`<option ${state.player.hand===x?'selected':''}>${x}</option>`).join('')}</select></div>
</div></div>
<div class="panel"><h3>TON POSTE</h3><div class="option-grid">${[['Meneur','Organise le jeu et crée les occasions.'],['Arrière','Un scoreur capable de tirer de loin.'],['Ailier','Polyvalent, capable d'attaquer et défendre.'],['Ailier fort','Puissance, rebonds et présence physique.'],['Pivot','Protège la raquette et domine près du panier.']].map(([a,b])=>choice(a,b,state.player.position)).join('')}</div></div>
<div class="panel"><h3>PERSONNALITÉ</h3><div class="option-grid">${[['Déterminé','Ne renonce jamais.'],['Calme','Garde la tête froide.'],['Provocateur','Aime les défis et les duels.'],['Sociable','Fédère facilement le groupe.'],['Réservé','Observe avant de parler.'],['Ambitieux','Veut atteindre le sommet.']].map(([a,b])=>choice(a,b,state.player.personality)).join('')}</div></div>
<div class="panel"><h3>STYLE DE JEU</h3><div class="option-grid">${[['Créateur','Lecture du jeu et passes.'],['Shooteur','Adresse et tirs difficiles.'],['Slasher','Vitesse et pénétration.'],['Défenseur','Pression et interceptions.'],['Intérieur','Rebonds et jeu près du cercle.'],['Polyvalent','Un peu de tout.']].map(([a,b])=>choice(a,b,state.player.style)).join('')}</div></div>
<div class="panel"><h3>POINT FORT NATUREL</h3><div class="option-grid">${[['Vision du jeu','Repère les espaces et les déplacements.'],['Détente','Explosivité verticale.'],['Précision','Geste de tir régulier.'],['Vitesse','Premier pas très rapide.'],['Endurance','Tient l'intensité longtemps.'],['Technique','Maîtrise du ballon.']].map(([a,b])=>choice(a,b,state.player.strength)).join('')}</div></div>
<div class="actions">${button('RETOUR','home',true)}${button('CONTINUER →','saveplayer')}</div>`}
function choice(a,b,selected){return `<button class="choice-btn ${a===selected?'selected':''}" data-choice="${a}"><strong>${a}</strong><small>${b}</small></button>`}
function renderSchool(){app.innerHTML=header("CRÉATION DE TON LYCÉE","UNE NOUVELLE ÉQUIPE","Ton établissement sera inédit. Son identité et son histoire compteront dans le monde du basket.")+`
<div class="story-card"><div class="chapter">DOSSIER DE RECRUTEMENT · TOKYO, AVRIL</div><h2>Une place à prendre.</h2><p>Un établissement récemment promu dans le circuit inter-lycées souhaite reconstruire son club de basket. Son équipe possède du potentiel, mais elle n'a encore jamais atteint les phases nationales. C'est ici que ton histoire commence.</p></div>
<div class="panel"><h3>IDENTITÉ DE L'ÉTABLISSEMENT</h3><div class="form-grid">
<div class="field full"><label>Nom du lycée</label><input id="s-name" placeholder="Ex. Lycée Hoshinomiya" value="${esc(state.school.name)}"></div>
<div class="field"><label>Ville</label><input id="s-city" placeholder="Ex. Tokyo" value="${esc(state.school.city)}"></div>
<div class="field"><label>Couleurs de l'équipe</label><select id="s-colors">${['Bleu nuit & argent','Rouge & noir','Blanc & bleu ciel','Vert & or','Violet & blanc','Noir & or'].map(x=>`<option ${state.school.colors===x?'selected':''}>${x}</option>`).join('')}</select></div>
<div class="field full"><label>Emblème / mascotte</label><select id="s-mascot">${['Le Corbeau','Le Loup','Le Faucon','Le Dragon','La Panthère','Le Renard','L’Aigle'].map(x=>`<option ${state.school.mascot===x?'selected':''}>${x}</option>`).join('')}</select></div>
</div></div>
<div class="panel"><h3>TON ÉQUIPE DE DÉPART</h3><p class="notice">Ces joueurs sont des personnages originaux. Ils auront chacun leur personnalité, leur niveau, leur rôle et une évolution au fil de la saison.</p><div class="roster">${firstRoster.map(p=>`<div class="player-card"><span class="ovr">${p.ovr}</span><strong>${p.name}</strong><small>${p.position} · ${p.role}</small></div>`).join('')}</div></div>
<div class="actions">${button('← RETOUR','backplayer',true)}${button('FONDER LE CLUB →','saveschool')}</div>`}
function renderIntro(){app.innerHTML=header("CHAPITRE 1 · AVRIL","LE PREMIER JOUR","L'histoire commence au printemps, à la rentrée des classes.")+`
<div class="story-card"><div class="chapter">CHAPITRE 01 · LE CLUB AUX PORTES FERMÉES</div><h2>Un gymnase presque vide.</h2>
<p>Le printemps vient de commencer à ${esc(state.school.city)}. Dans les couloirs du lycée ${esc(state.school.name)}, les élèves découvrent leurs nouvelles classes. Tu connais peu de monde ici. Ton inscription au club de basket a été validée, mais tu ignores encore ce qui t'attend.</p>
<p>Après les cours, tu pousses la porte du gymnase. Quelques ballons rebondissent sur le parquet. Un garçon aux cheveux sombres ramasse les ballons près du banc. Il lève les yeux vers toi.</p>
<p class="dialogue">Renji Sato — « Tu es le nouveau ? On m'a dit qu'un joueur arrivait aujourd'hui. Je suis Renji, le capitaine. Tu jouais dans quel club avant ? »</p>
<p>Avant que tu répondes, l'entraîneuse entre dans le gymnase, un dossier sous le bras.</p>
<p class="dialogue">Coach Akiyama — « On fera les présentations après. Je veux d'abord voir comment tu joues. Ici, personne n'a sa place simplement grâce à sa réputation. »</p></div>
<div class="panel"><h3>COMMENT RÉAGIS-TU ?</h3><div class="option-grid">
${[['Rester humble','Tu préfères écouter et gagner leur confiance.'],['Afficher tes ambitions','Tu annonces clairement que tu veux devenir titulaire.'],['Observer le groupe','Tu prends le temps de comprendre les forces de chacun.'],['Proposer un défi','Tu demandes à commencer par un duel amical.']].map(([a,b])=>choice(a,b,'')).join('')}</div>
<div class="actions">${button('ENTRER DANS LE CLUB →','begin')}</div></div>`}
function renderDashboard(){const p=state.player;app.innerHTML=`
<div class="page-head"><div><div class="section-kicker">SAISON 1 · SEMAINE ${state.week}</div><h2>${esc(p.name)} ${esc(p.surname)}</h2><p>${esc(state.school.name)} · ${esc(state.school.city)} · ${p.position}</p></div><span class="pill">${state.school.mascot.toUpperCase()}</span></div>
<div class="dashboard-grid"><div>
<div class="panel"><h3>PROFIL DU JOUEUR</h3><div class="stat-list">${Object.entries(state.stats).map(([k,v])=>`<div class="stat"><span>${statName(k)}</span><strong>${v}</strong><div class="bar"><i style="width:${v}%"></i></div></div>`).join('')}</div></div>
<div class="panel"><h3>PROCHAINE ÉTAPE</h3><div class="story-card"><div class="chapter">CHAPITRE ${state.chapter} · SEMAINE ${state.week}</div><h2>${nextStoryTitle()}</h2><p>${nextStoryDesc()}</p></div>${button(nextStoryButton(),'nextstory')}</div>
<div class="panel"><h3>SAISON EN COURS</h3><div class="stat-list"><div class="stat"><span>VICTOIRES</span><strong>${state.wins}</strong></div><div class="stat"><span>DÉFAITES</span><strong>${state.losses}</strong></div><div class="stat"><span>RÉPUTATION</span><strong>${state.reputation}</strong></div><div class="stat"><span>ÉNERGIE</span><strong>${state.energy}%</strong></div></div></div>
</div><div>
<div class="panel"><h3>TON ÉQUIPE</h3><p class="notice">${esc(state.school.name)} · ${esc(state.school.colors)}</p><div class="roster">${state.roster.map(x=>`<div class="player-card"><span class="ovr">${x.ovr}</span><strong>${x.name}</strong><small>${x.position} · ${x.role}</small></div>`).join('')}</div></div>
<div class="panel"><h3>CARNET DE BORD</h3><div class="event-log">${state.log.slice(-6).reverse().map(x=>`<div>— ${x}</div>`).join('')||'Ton aventure vient de commencer.'}</div></div>
<div class="panel"><h3>MENU CARRIÈRE</h3><div class="option-grid">${[['training','Entraînement'],['match','Calendrier'],['team','Vestiaire']].map(([a,b])=>`<button class="choice-btn" data-action="${a}"><strong>${b}</strong><small>Ouvrir cette section</small></button>`).join('')}</div></div>
</div></div>`}
function renderStory(){let title,body,choices;
if(state.chapter===1){title="Le test de la coach";body=`Coach Akiyama pose un ballon au centre du terrain. « Je ne cherche pas le joueur le plus spectaculaire. Je cherche quelqu'un qui comprend ce que l'équipe doit faire. Montre-moi ce que tu sais apporter. » Renji observe depuis la ligne de touche.`;choices=[['Faire une démonstration individuelle','Tu veux montrer tes qualités techniques.'],['Jouer avec les autres','Tu privilégies les automatismes et le collectif.'],['Demander un exercice défensif','Tu veux prouver ton sérieux sans ballon.']]}
else if(state.chapter===2){title="Le vestiaire";body=`Après l'entraînement, Renji te rejoint près des casiers. « On a du travail. Le club n'a pas beaucoup de moyens et les autres lycées nous prennent de haut. Mais on peut construire quelque chose. » Daichi lance depuis le fond du vestiaire : « Tant qu'on ne nous demande pas de courir des marathons ! » Quelques joueurs rient.`;choices=[['Proposer un objectif collectif','Tu veux rassembler le groupe.'],['Discuter seul avec Renji','Tu veux comprendre les difficultés du club.'],['Rester pour tirer','Tu préfères laisser parler ton travail.']]}
else{title="Le premier adversaire";body=`Le calendrier du tournoi de préparation vient d'être affiché. Votre premier adversaire sera un lycée local, avant une possible confrontation avec des établissements bien plus réputés. La coach rassemble l'équipe : « Ce match ne décidera pas de notre saison. Mais il montrera qui nous sommes. »`;choices=[['Étudier les adversaires','Préparer un plan de jeu.'],['Motiver les titulaires','Créer une dynamique de groupe.'],['Demander un rôle important','Tu veux prendre tes responsabilités.']]}
app.innerHTML=header(`CHAPITRE ${state.chapter} · HISTOIRE`,"UNE CARRIÈRE À ÉCRIRE","Les relations et les décisions font évoluer ton parcours.")+`<div class="story-card"><div class="chapter">LYCÉE ${esc(state.school.name).toUpperCase()}</div><h2>${title}</h2><p>${body}</p></div><div class="panel"><h3>QUE FAIS-TU ?</h3><div class="option-grid">${choices.map(([a,b])=>choice(a,b,'')).join('')}</div><div class="actions">${button('CONFIRMER','storychoice')}</div></div>`}
function nextStoryTitle(){return state.chapter===1?'Le test de la coach':state.chapter===2?'Le vestiaire':'Le premier adversaire'}
function nextStoryDesc(){return state.chapter===1?'La coach veut découvrir ton niveau et ta manière de jouer.':state.chapter===2?'Tu commences à trouver ta place dans le groupe.':'Votre premier match de préparation approche.'}
function nextStoryButton(){return state.chapter===3?'PRÉPARER LE PREMIER MATCH →':'CONTINUER L’HISTOIRE →'}
function renderTraining(){app.innerHTML=header("DÉVELOPPEMENT","À L'ENTRAÎNEMENT","Choisis une séance. Chaque entraînement consomme de l'énergie.")+`<div class="panel"><h3>SÉANCES DISPONIBLES</h3><div class="option-grid">${[['tir','Adresse au tir','Travail de mécanique et tirs en sortie de dribble.'],['dribble','Maniement de balle','Contrôle, changements de direction et protection.'],['passe','Vision collective','Lecture du jeu et qualité de passe.'],['defense','Défense individuelle','Déplacements, placement et anticipation.'],['vitesse','Préparation physique','Vitesse, détente et endurance.'],['team','Systèmes collectifs','Automatismes et communication avec les coéquipiers.']].map(([id,n,d])=>`<button class="choice-btn" data-train="${id}"><strong>${n}</strong><small>${d}</small></button>`).join('')}</div><p class="notice">Énergie actuelle : ${state.energy}%. Une séance coûte 18 points d'énergie. Tu peux te reposer pour récupérer.</p><div class="actions">${button('SE REPOSER (+25 ÉNERGIE)','rest',true)}${button('RETOUR AU CAMPUS','dashboard')}</div></div>`}
function renderTeam(){app.innerHTML=header("VESTIAIRE","LA VIE DU GROUPE","Apprends à connaître tes coéquipiers.")+`<div class="panel"><h3>LES JOUEURS</h3><div class="roster">${state.roster.map((x,i)=>`<div class="player-card"><span class="ovr">${x.ovr}</span><strong>${x.name}</strong><small>${x.position} · ${x.role}<br>Caractère : ${x.personality}</small><button class="secondary-btn" style="margin-top:10px;width:100%;font-size:10px" data-talk="${i}">DISCUTER</button></div>`).join('')}</div><div class="actions">${button('RETOUR','dashboard')}</div></div>`}
function renderMatch(){const o=opponents[state.opponentIndex%opponents.length];app.innerHTML=header("CALENDRIER","MATCH DE PRÉPARATION","Le résultat sera simulé selon le niveau des équipes, ta forme et tes choix.")+`<div class="panel"><span class="pill">MATCH ${state.opponentIndex+1} · AMICAL</span><div class="match-score"><div><div class="team-name">${esc(state.school.name)}</div><small>DOMICILE</small></div><div class="score">VS</div><div><div class="team-name">${o.name}</div><small>${o.star}</small></div></div><p class="notice">Adversaire : ${o.name}. Niveau estimé : ${o.strength}/100. Leur effectif comprend ${o.players.join(', ')}.</p><h3>PLAN DE MATCH</h3><div class="option-grid">${[['balanced','Jeu équilibré','Trouver le bon rythme.'],['fast','Jeu rapide','Multiplier les transitions.'],['defensive','Défense solide','Protéger la raquette.'],['outside','Jeu extérieur','Créer des tirs à distance.']].map(([a,b,c])=>`<button class="choice-btn" data-plan="${a}"><strong>${b}</strong><small>${c}</small></button>`).join('')}</div><div class="actions">${button('RETOUR','dashboard',true)}${button('SIMULER LE MATCH →','simulatematch')}</div></div>`}
function renderResult(){let m=state.lastMatch;app.innerHTML=header("RÉSULTAT","LE COUP DE SIFFLET FINAL","Chaque match fait évoluer la réputation du lycée.")+`<div class="panel"><div class="match-score"><div><div class="team-name">${esc(state.school.name)}</div><small>TON ÉQUIPE</small></div><div class="score">${m.ours} — ${m.theirs}</div><div><div class="team-name">${m.opponent}</div><small>ADVERSAIRE</small></div></div><h3 style="margin-top:22px">${m.win?'VICTOIRE !':'DÉFAITE.'}</h3><p class="notice">${m.summary}</p><div class="stat-list"><div class="stat"><span>POINTS</span><strong>${m.points}</strong></div><div class="stat"><span>PASSES DÉCISIVES</span><strong>${m.assists}</strong></div><div class="stat"><span>REBONDS</span><strong>${m.rebounds}</strong></div><div class="stat"><span>ÉVALUATION</span><strong>${m.grade}</strong></div></div><h3 style="margin-top:22px">TEMPS FORTS</h3>${m.events.map(e=>`<div class="match-event">${e}</div>`).join('')}<div class="actions">${button('RETOUR AU CAMPUS →','aftermatch')}</div></div>`}
function statName(k){return ({tir:'TIR',passe:'PASSES',dribble:'DRIBBLE',defense:'DÉFENSE',vitesse:'VITESSE',endurance:'ENDURANCE',detente:'DÉTENTE'})[k]||k}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let selectedChoice='',selectedPlan='balanced';
function savePlayer(){for(const id of ['name','surname','city'])state.player[id]=$('#p-'+id).value.trim();state.player.age=+$('#p-age').value;state.player.height=+$('#p-height').value;state.player.hand=$('#p-hand').value;if(!state.player.name||!state.player.surname){alert('Renseigne ton prénom et ton nom.');return}if(state.player.height<155||state.player.height>220){alert('Choisis une taille comprise entre 155 et 220 cm.');return}state.step=2;render()}
function saveSchool(){state.school.name=$('#s-name').value.trim();state.school.city=$('#s-city').value.trim();state.school.colors=$('#s-colors').value;state.school.mascot=$('#s-mascot').value;if(!state.school.name||!state.school.city){alert('Renseigne le nom du lycée et sa ville.');return}state.roster=firstRoster.map(x=>({...x}));state.step=3;render()}
function log(s){state.log.push(s)}
function startCareer(){state.step=1;render()}
function begin(){if(!selectedChoice){alert('Choisis une réaction avant de continuer.');return}state.storyFlags.intro=selectedChoice;state.step=4;state.chapter=1;log(`Premier jour au lycée ${state.school.name}.`);if(selectedChoice==='Afficher tes ambitions')state.reputation+=2;if(selectedChoice==='Rester humble')state.morale+=5;render()}
function storyChoice(){if(!selectedChoice){alert('Choisis une réponse.');return}if(state.chapter===1){if(selectedChoice==='Faire une démonstration individuelle')state.stats.dribble+=3;if(selectedChoice==='Jouer avec les autres'){state.stats.passe+=3;state.morale+=5}if(selectedChoice==='Demander un exercice défensif')state.stats.defense+=3;log('Tu as passé le test de la coach.')}
else if(state.chapter===2){if(selectedChoice==='Proposer un objectif collectif')state.morale+=8;if(selectedChoice==='Discuter seul avec Renji')state.relationships.Renji=10;if(selectedChoice==='Rester pour tirer')state.stats.tir+=3;log('Tu as commencé à trouver ta place dans le vestiaire.')}
else{if(selectedChoice==='Étudier les adversaires')state.reputation+=2;if(selectedChoice==='Motiver les titulaires')state.morale+=8;if(selectedChoice==='Demander un rôle important')state.reputation+=4;log('Le premier match de préparation est programmé.')}
state.chapter++;if(state.chapter>3){state.chapter=3;state.step=4;state.storyFlags.prepared=true}else state.step=5;render()}
function simulateMatch(){let o=opponents[state.opponentIndex%opponents.length],team=state.roster.reduce((a,x)=>a+x.ovr,0)/state.roster.length;let playerAvg=Object.values(state.stats).reduce((a,b)=>a+b,0)/7;let planBonus={balanced:0,fast:state.player.style==='Slasher'?4:0,defensive:state.player.style==='Défenseur'?5:0,outside:state.player.style==='Shooteur'?5:0}[selectedPlan];let form=(state.energy-60)*.12+(state.morale-60)*.08;let strength=team*.65+playerAvg*.35+planBonus+form;let margin=Math.round((strength-o.strength)*.42+(Math.random()*14-7));let ours=Math.max(42,Math.round(68+margin/2+Math.random()*13)),theirs=Math.max(40,Math.round(68-margin/2+Math.random()*13));if(ours===theirs)ours++;let win=ours>theirs;let points=Math.max(2,Math.round(ours*.19+(state.stats.tir-55)*.12+Math.random()*5));let assists=Math.max(0,Math.round((state.stats.passe-35)/10+Math.random()*3));let rebounds=Math.max(0,Math.round((state.player.position==='Pivot'?5:2)+Math.random()*4));let events=[`<b>1er quart-temps</b> — ${state.roster[0].name} donne le ton en défense.`,`<b>2e quart-temps</b> — ${state.player.name} ${state.player.surname} trouve progressivement son rythme.`,`<b>3e quart-temps</b> — ${o.name} tente d'accélérer le jeu.`,`<b>Dernier quart-temps</b> — Le collectif doit tenir jusqu'au bout.`];if(win){state.wins++;state.reputation+=5;state.morale=Math.min(100,state.morale+8)}else{state.losses++;state.morale=Math.max(10,state.morale-6);state.reputation+=1}state.energy=Math.max(15,state.energy-25);state.opponentIndex++;state.lastMatch={opponent:o.name,ours,theirs,win,points,assists,rebounds,grade:Math.min(10,Math.max(4,Math.round((points+assists*2+rebounds)/3)/2)).toFixed(1),summary:win?'Votre équipe a su répondre à la pression et décroche une victoire encourageante.':'Votre équipe s'incline, mais ce match révèle des axes de progression importants.',events};log(`${win?'Victoire':'Défaite'} contre ${o.name} (${ours}-${theirs}).`);renderResult()}
function afterMatch(){state.week++;state.chapter=3;state.step=4;state.storyFlags.prepared=false;render()}
function train(id){if(state.energy<18){alert('Tu es trop fatigué. Repose-toi avant de reprendre.');return}state.energy-=18;state.training++;let map={tir:'tir',dribble:'dribble',passe:'passe',defense:'defense',vitesse:'vitesse',team:'passe'};let key=map[id];state.stats[key]=Math.min(99,state.stats[key]+(id==='team'?2:3));if(id==='vitesse')state.stats.endurance=Math.min(99,state.stats.endurance+1);log(`Séance terminée : ${id}. ${statName(key)} progresse.`);alert(`Entraînement terminé ! ${statName(key)} +${id==='team'?2:3}.`);renderTraining()}
function talk(i){let p=state.roster[i];state.relationships[p.name]=(state.relationships[p.name]||0)+5;state.morale=Math.min(100,state.morale+2);alert(`${p.name} : « Ça fait plaisir que tu viennes discuter. On va faire de cette équipe quelque chose de spécial. »\n\nRelation avec ${p.name} : ${state.relationships[p.name]}`)}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.choice!==undefined){selectedChoice=b.dataset.choice;document.querySelectorAll('[data-choice]').forEach(x=>x.classList.toggle('selected',x===b));return}
 if(b.dataset.plan){selectedPlan=b.dataset.plan;document.querySelectorAll('[data-plan]').forEach(x=>x.classList.toggle('selected',x===b));return}
 if(b.dataset.train){train(b.dataset.train);return}
 if(b.dataset.talk!==undefined){talk(+b.dataset.talk);return}
 const a=b.dataset.action;if(!a)return;
 if(a==='create')startCareer();
 if(a==='home'){state.step=0;render()}
 if(a==='backplayer'){state.step=1;render()}
 if(a==='saveplayer')savePlayer();
 if(a==='saveschool')saveSchool();
 if(a==='begin')begin();
 if(a==='storychoice')storyChoice();
 if(a==='nextstory'){if(state.chapter===3){state.step=4;renderMatch()}else{state.step=5;render()}}
 if(a==='dashboard'){state.step=4;render()}
 if(a==='training')renderTraining();
 if(a==='team')renderTeam();
 if(a==='match')renderMatch();
 if(a==='rest'){state.energy=Math.min(100,state.energy+25);log('Repos au calme : énergie récupérée.');renderTraining()}
 if(a==='simulatematch')simulateMatch();
 if(a==='aftermatch')afterMatch();
});
render();

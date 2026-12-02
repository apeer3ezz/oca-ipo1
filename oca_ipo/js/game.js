const TOKENS = [
  {name:"Estrella",icon:"★",color:"#397fda"},
  {name:"Rayo",icon:"⚡",color:"#e5a92e"},
  {name:"Cohete",icon:"🚀",color:"#e36c57"},
  {name:"Gato",icon:"♟",color:"#8c63c7"}
];
const CATEGORY_SHORT = ["DERECHOS","RIESGOS","DAÑOS","PREVENCIÓN","SEÑALES"];
const CATEGORY_ICONS = ["⚖","!","✚","✦","↗"];
const $ = id => document.getElementById(id);
let players = [], current = 0, busy = false, gameOver = false, questionCount = 0;
let usedQuestions = CATEGORIES.map(() => []);
const diceFaces = ["⚀","⚁","⚂","⚃","⚄","⚅"];

function makePlayerField(index) {
  const row = document.createElement("div");
  row.className = "player-row";
  row.innerHTML = `<input type="text" maxlength="18" aria-label="Nombre del jugador ${index+1}" placeholder="Jugador ${index+1}" value="${index===0?"Jugador 1":index===1?"Jugador 2":""}"><select aria-label="Ficha del jugador ${index+1}">${TOKENS.map((t,i)=>`<option value="${i}" ${i===index?"selected":""}>${t.icon} ${t.name}</option>`).join("")}</select>`;
  $("player-fields").appendChild(row);
  updatePlayerCount();
}
function updatePlayerCount(){
  const n = $("player-fields").children.length;
  $("players-count").textContent = `${n} / 4`;
  $("add-player").classList.toggle("hidden",n>=4);
}
function showCategories(){
  $("category-chips").innerHTML = CATEGORIES.map((c,i)=>`<span class="category-chip"><i style="background:${c.color}"></i>${c.name}</span>`).join("");
}
function startGame(){
  const rows = [...$("player-fields").children];
  if(rows.length<2){alert("Añade al menos 2 jugadores.");return;}
  const chosen = new Set();
  players = rows.map((row,i)=>{
    const name = row.querySelector("input").value.trim() || `Jugador ${i+1}`;
    const tokenIndex = Number(row.querySelector("select").value);
    if(chosen.has(tokenIndex)) return null;
    chosen.add(tokenIndex);
    return {name,token:TOKENS[tokenIndex],position:0,points:0,finished:false};
  });
  if(players.some(p=>!p)){alert("Cada jugador debe elegir una ficha diferente.");return;}
  current=0;busy=false;gameOver=false;questionCount=0;usedQuestions=CATEGORIES.map(()=>[]);
  $("setup-screen").classList.add("hidden");$("game-screen").classList.remove("hidden");
  buildBoard();renderAll();setMessage("¡Mucha suerte! Tira el dado para empezar.");
  window.scrollTo({top:0,behavior:"smooth"});
}
function tileCategory(index){return Math.floor((index-1)/2)%5;}
function buildBoard(){
  const board=$("board");board.innerHTML="";
  for(let n=1;n<=40;n++){
    const zero=n-1,row=Math.floor(zero/8),within=zero%8;
    const col=row%2===0?within:7-within;
    const tile=document.createElement("div");
    tile.className="tile"+(n===1?" start":"")+(n===40?" finish":"");
    tile.dataset.tile=n;
    tile.style.gridRow=String(row+1);tile.style.gridColumn=String(col+1);
    if(n===1){tile.innerHTML=`<span class="tile-number">INICIO</span><span class="tile-name">¡SALIDA!</span><div class="tokens"></div>`;}
    else if(n===40){tile.innerHTML=`<span class="tile-number">40</span><span class="tile-name">META</span><div class="tokens"></div>`;}
    else{
      const ci=tileCategory(n),cat=CATEGORIES[ci];
      tile.style.setProperty("--tile-color",cat.color);
      tile.innerHTML=`<span class="tile-number">${String(n).padStart(2,"0")}</span><span class="tile-name">${CATEGORY_SHORT[ci]}</span><div class="tokens"></div>`;
      tile.title=cat.name;
    }
    board.appendChild(tile);
  }
  $("category-key").innerHTML=CATEGORIES.map(c=>`<span class="key-item"><i style="background:${c.color}"></i>${c.name}</span>`).join("");
}
function renderAll(){
  document.querySelectorAll(".tile .tokens").forEach(el=>el.innerHTML="");
  players.forEach((p,i)=>{
    const tile=document.querySelector(`.tile[data-tile="${p.position+1}"] .tokens`);
    if(tile){const token=document.createElement("span");token.className="token";token.style.background=p.token.color;token.textContent=p.token.icon;token.title=p.name;tile.appendChild(token);}
  });
  const p=players[current];
  $("current-player").innerHTML=`<span class="player-avatar" style="background:${p.token.color}">${p.token.icon}</span>${escapeHtml(p.name)}`;
  $("score-list").innerHTML=players.map((pl,i)=>`<div class="score-row"><span class="score-token" style="background:${pl.token.color}">${pl.token.icon}</span><span><span class="score-name">${escapeHtml(pl.name)}</span><span class="score-position">Casilla ${pl.position+1} de 40</span></span><span class="score-points">${pl.points} pts</span></div>`).join("");
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function setMessage(message){$("turn-message").textContent=message;}
function rollDice(){
  if(busy||gameOver)return;
  busy=true;$("roll-dice").disabled=true;
  let ticks=0;
  const anim=setInterval(()=>{
    $("dice-face").textContent=diceFaces[Math.floor(Math.random()*6)];
    ticks++;
    if(ticks>=10){
      clearInterval(anim);
      const roll=Math.floor(Math.random()*6)+1;
      $("dice-face").textContent=diceFaces[roll-1];
      $("dice-title").textContent=`Has sacado un ${roll}`;
      $("dice-help").textContent=`Avanzas ${roll} ${roll===1?"casilla":"casillas"}`;
      movePlayer(roll);
    }
  },85);
}
function movePlayer(roll){
  const p=players[current],target=p.position+roll;
  let steps=[];
  if(target<=39){for(let i=p.position+1;i<=target;i++)steps.push(i);}
  else{
    // Llegada exacta: si se pasa de la meta, la ficha rebota hacia atrás.
    for(let i=p.position+1;i<=39;i++)steps.push(i);
    const excess=target-39;
    for(let i=1;i<=excess;i++)steps.push(39-i);
  }
  let k=0;
  const timer=setInterval(()=>{
    if(k<steps.length){p.position=steps[k++];renderAll();}
    else{
      clearInterval(timer);
      if(p.position===39){p.finished=true;finishGame(p);return;}
      const catIndex=tileCategory(p.position+1);
      askQuestion(catIndex);
    }
  },210);
}
function getQuestion(catIndex){
  const pool=CATEGORIES[catIndex].questions;
  if(usedQuestions[catIndex].length===pool.length)usedQuestions[catIndex]=[];
  const available=pool.map((q,i)=>({q,i})).filter(x=>!usedQuestions[catIndex].includes(x.i));
  const pick=available[Math.floor(Math.random()*available.length)];
  usedQuestions[catIndex].push(pick.i);
  return pick.q;
}
function askQuestion(catIndex){
  const cat=CATEGORIES[catIndex],q=getQuestion(catIndex);
  questionCount++;
  $("question-category").textContent=cat.name;
  $("question-category").style.background=cat.color+"18";
  $("question-category").style.color=cat.color;
  $("question-number").textContent=`PREGUNTA ${questionCount}`;
  $("question-progress-bar").style.width=`${(questionCount%15||15)/15*100}%`;
  $("question-title").textContent=q.question;
  $("answer-feedback").className="answer-feedback hidden";
  $("answer-feedback").textContent="";
  $("continue-turn").classList.add("hidden");
  $("answer-options").innerHTML="";
  q.options.forEach((option,i)=>{
    const btn=document.createElement("button");btn.type="button";btn.className="answer-option";
    btn.innerHTML=`<span class="letter">${"ABC"[i]}</span><span>${escapeHtml(option)}</span>`;
    btn.addEventListener("click",()=>chooseAnswer(i,q,catIndex));
    $("answer-options").appendChild(btn);
  });
  $("question-modal").classList.remove("hidden");
}
function chooseAnswer(selected,q,catIndex){
  const buttons=[...$("answer-options").querySelectorAll("button")];
  buttons.forEach((b,i)=>{b.disabled=true;if(i===q.answer)b.classList.add("correct");if(i===selected&&selected!==q.answer)b.classList.add("wrong");});
  const p=players[current],feedback=$("answer-feedback");
  if(selected===q.answer){
    p.points++;
    feedback.className="answer-feedback good";
    feedback.textContent="¡Correcto! Muy bien. Has conseguido 1 punto.";
    setMessage(`${p.name} ha acertado. ¡Sigue así!`);
  }else{
    feedback.className="answer-feedback bad";
    feedback.textContent=`No es correcto. La respuesta correcta era ${"ABC"[q.answer]}. ¡A por la siguiente!`;
    setMessage(`${p.name} no ha acertado esta vez.`);
  }
  $("score-list").innerHTML=players.map(pl=>`<div class="score-row"><span class="score-token" style="background:${pl.token.color}">${pl.token.icon}</span><span><span class="score-name">${escapeHtml(pl.name)}</span><span class="score-position">Casilla ${pl.position+1} de 40</span></span><span class="score-points">${pl.points} pts</span></div>`).join("");
  $("continue-turn").classList.remove("hidden");
}
function continueTurn(){
  $("question-modal").classList.add("hidden");
  if(gameOver)return;
  current=(current+1)%players.length;
  busy=false;$("roll-dice").disabled=false;
  $("dice-title").textContent="¡Tira el dado!";
  $("dice-help").textContent="Pulsa el dado para avanzar";
  $("dice-face").textContent="⚄";
  renderAll();setMessage(`Turno de ${players[current].name}. ¡A jugar!`);
}
function finishGame(winner){
  gameOver=true;busy=true;$("roll-dice").disabled=true;
  $("question-modal").classList.add("hidden");
  $("winner-line").textContent=`${winner.name} ha llegado a la casilla 40 y gana la partida.`;
  const sorted=[...players].sort((a,b)=>b.points-a.points);
  $("final-ranking").innerHTML=sorted.map((p,i)=>`<div class="final-row"><span>${i+1}. ${p.token.icon} ${escapeHtml(p.name)}</span><span>${p.points} puntos</span></div>`).join("");
  $("finish-modal").classList.remove("hidden");
}
function resetToSetup(){
  $("finish-modal").classList.add("hidden");$("game-screen").classList.add("hidden");$("setup-screen").classList.remove("hidden");
  $("dice-face").textContent="⚄";window.scrollTo({top:0,behavior:"smooth"});
}
$("add-player").addEventListener("click",()=>{if($("player-fields").children.length<4)makePlayerField($("player-fields").children.length);});
$("start-game").addEventListener("click",startGame);
$("roll-dice").addEventListener("click",rollDice);
$("continue-turn").addEventListener("click",continueTurn);
$("new-game").addEventListener("click",resetToSetup);
$("play-again").addEventListener("click",resetToSetup);
makePlayerField(0);makePlayerField(1);showCategories();

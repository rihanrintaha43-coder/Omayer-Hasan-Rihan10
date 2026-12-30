(() => {
 const questions=[
  {tag:"OCEAN / SCIENCE",q:"Which ocean is the largest on Earth?",a:["Atlantic Ocean","Indian Ocean","Pacific Ocean","Arctic Ocean"],correct:2,why:"The Pacific Ocean is the largest and deepest ocean on Earth."},
  {tag:"LOGIC / RIDDLE",q:"The more you take, the more you leave behind. What are they?",a:["Photographs","Footsteps","Memories","Waves"],correct:1,why:"Every step you take leaves another footprint behind."},
  {tag:"NATURE / KNOWLEDGE",q:"What is the deepest known part of the world's oceans?",a:["Mariana Trench","Java Trench","Tonga Trench","Puerto Rico Trench"],correct:0,why:"The Challenger Deep lies within the Mariana Trench."},
  {tag:"PATTERNS / THINKING",q:"What comes next in this sequence: 2, 4, 8, 16, ...?",a:["18","24","30","32"],correct:3,why:"Each number is doubled, so the next number is 32."},
  {tag:"ENIGMA / FINAL TEST",q:"Which principle means keeping your effort steady over time?",a:["Clarity","Consistency","Competition","Curiosity"],correct:1,why:"Consistency means continuing with steady effort and commitment."}
 ];
 let index=0,score=0,locked=false;
 const $=id=>document.getElementById(id);
 function showQuestion(){
  const q=questions[index];locked=false;
  $("eq-count").textContent="QUESTION "+String(index+1).padStart(2,"0")+" / 05";
  $("eq-score").textContent=score+" CORRECT";$("eq-progress").style.width=(index/5*100)+"%";
  $("eq-category").textContent=q.tag;$("eq-question").textContent=q.q;$("eq-feedback").textContent="";
  $("eq-next").style.display="none";
  $("eq-answers").innerHTML=q.a.map((v,i)=>'<button type="button" class="eq-answer" data-choice="'+i+'"><b>'+String.fromCharCode(65+i)+'.</b> '+v+'</button>').join("");
  $("eq-answers").querySelectorAll("button").forEach(btn=>btn.addEventListener("click",()=>choose(Number(btn.dataset.choice))));
 }
 function choose(choice){
  if(locked)return;locked=true;const q=questions[index],buttons=[...$("eq-answers").querySelectorAll("button")];
  if(choice===q.correct){score++;$("eq-feedback").textContent="✓ Correct! "+q.why;}else{$("eq-feedback").textContent="Not quite. "+q.why;}
  buttons.forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===choice)b.classList.add("wrong");});
  $("eq-score").textContent=score+" CORRECT";$("eq-next").textContent=index===4?"VIEW MY BADGE ↗":"NEXT QUESTION ↗";$("eq-next").style.display="inline-block";
 }
 function drawBadge(){
  const c=$("eq-badge"),ctx=c.getContext("2d"),w=c.width,h=c.height;
  const tiers=[{name:"FIRST VOYAGE",sub:"EVERY MYSTERY STARTS HERE",color:"#c2d2dd"},{name:"BRAVE BEGINNER",sub:"KEEP DISCOVERING",color:"#c2d2dd"},{name:"ENIGMA EXPLORER",sub:"THE JOURNEY BEGINS",color:"#c2d2dd"},{name:"SIGNAL SEEKER",sub:"CURIOUS MIND AWARD",color:"#9bd4b6"},{name:"OCEAN SAGE",sub:"EXPERT ENIGMA SOLVER",color:"#9fe2e9"},{name:"ENIGMA LEGEND",sub:"MASTER OF THE BLUE",color:"#e7ca83"}];
  const t=tiers[score];ctx.clearRect(0,0,w,h);
  const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,"#061b2c");bg.addColorStop(.55,"#0b3b50");bg.addColorStop(1,"#071522");ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  ctx.strokeStyle="#d6b76a";ctx.lineWidth=7;ctx.strokeRect(20,20,w-40,h-40);ctx.strokeStyle="rgba(214,183,106,.45)";ctx.lineWidth=2;ctx.strokeRect(36,36,w-72,h-72);
  ctx.textAlign="center";ctx.fillStyle="#d6b76a";ctx.font="bold 25px Arial";ctx.fillText("OHR PRESENTS",w/2,75);
  ctx.fillStyle="#effaff";ctx.font="bold 58px Arial";ctx.fillText("EVER BLUE ENIGMA",w/2,165);
  const logo=new Image();logo.onload=()=>{ctx.save();ctx.beginPath();ctx.arc(w/2,285,91,0,Math.PI*2);ctx.clip();ctx.drawImage(logo,w/2-92,193,184,184);ctx.restore();finishText();};logo.onerror=finishText;logo.src="blue-enigma-mark.svg";
  function finishText(){
   ctx.textAlign="center";ctx.fillStyle=t.color;ctx.font="bold 39px Arial";ctx.fillText(t.name,w/2,430);
   ctx.fillStyle="#f5fbff";ctx.font="bold 46px Arial";ctx.fillText(($("eq-player-name").value.trim()||"PLAYER").toUpperCase().slice(0,36),w/2,515);
   ctx.fillStyle="#c5dce5";ctx.font="26px Arial";ctx.fillText("has completed the Blue Enigma challenge",w/2,570);
   ctx.fillStyle="#e4c77f";ctx.font="bold 36px Arial";ctx.fillText(score+" / 5 CORRECT ANSWERS",w/2,650);
   ctx.fillStyle="#c5dce5";ctx.font="22px Arial";ctx.fillText(t.sub+"  •  BLUE ENIGMA",w/2,710);
   ctx.fillStyle="#9db9c5";ctx.font="18px Arial";ctx.fillText("AWARDED BY OHR • BLUE ENIGMA",w/2,770);
  }
 }
 function finish(){
  $("eq-play").style.display="none";$("eq-result").style.display="block";$("eq-progress").style.width="100%";
  const ranks=["First Voyage","Brave Beginner","Enigma Explorer","Signal Seeker","Ocean Sage","Enigma Legend"];
  $("eq-rank").textContent=ranks[score];$("eq-summary").textContent="You answered "+score+" out of 5 questions correctly. Your personal badge is ready to download.";
  $("eq-badge").style.display="none";$("eq-download").style.display="none";$("eq-make-badge").style.display="inline-block";$("eq-player-name").value="";
 }
 $("eq-next").addEventListener("click",()=>{if(index<4){index++;showQuestion();}else finish();});
 $("eq-make-badge").addEventListener("click",()=>{const name=$("eq-player-name").value.trim();if(!name){$("eq-player-name").focus();$("eq-summary").textContent="Please enter your name to create your badge.";return;}drawBadge();$("eq-badge").style.display="block";$("eq-download").style.display="inline-block";$("eq-make-badge").style.display="none";});
 $("eq-download").addEventListener("click",()=>{const link=document.createElement("a");const safe=($("eq-player-name").value.trim()||"Player").replace(/[^a-z0-9-]+/gi,"-");link.download="Ever-Blue-Enigma-Badge-"+safe+".png";link.href=$("eq-badge").toDataURL("image/png");link.click();});
 $("eq-restart").addEventListener("click",()=>{index=0;score=0;$("eq-result").style.display="none";$("eq-play").style.display="block";$("eq-badge").style.display="none";$("eq-download").style.display="none";$("eq-make-badge").style.display="inline-block";showQuestion();});
 showQuestion();
})();
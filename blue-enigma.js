(() => {
 const d=window.PORTFOLIO_DATA||{},signals=d.enigma||[],buttons=[...document.querySelectorAll("[data-signal]")];
 const title=document.getElementById("signal-title"),desc=document.getElementById("signal-description"),kicker=document.getElementById("signal-kicker"),prompt=document.getElementById("signal-prompt"),symbol=document.getElementById("signal-symbol");
 function activate(index){
  const item=signals[index];if(!item)return;
  buttons.forEach((b,i)=>{const on=i===index;b.classList.toggle("is-active",on);b.setAttribute("aria-selected",String(on));});
  [title,desc,kicker,prompt,symbol].forEach(el=>{if(el)el.classList.remove("signal-change");});
  requestAnimationFrame(()=>{
   if(title)title.textContent=item.title;if(desc)desc.textContent=item.description;
   if(kicker)kicker.textContent=`SIGNAL ${item.number} / ${item.name.toUpperCase()}`;
   if(prompt)prompt.textContent=item.prompt;if(symbol)symbol.textContent=item.number;
   [title,desc,kicker,prompt,symbol].forEach(el=>{if(el)el.classList.add("signal-change");});
  });
  document.querySelector(".signal-display")?.setAttribute("data-active",item.key);
 }
 buttons.forEach((b,i)=>{
  b.addEventListener("click",()=>activate(Number(b.dataset.signal??i)));
  b.addEventListener("keydown",e=>{
   let next=null;
   if(e.key==="ArrowRight"||e.key==="ArrowDown")next=(i+1)%buttons.length;
   else if(e.key==="ArrowLeft"||e.key==="ArrowUp")next=(i-1+buttons.length)%buttons.length;
   else if(e.key==="Home")next=0;
   else if(e.key==="End")next=buttons.length-1;
   if(next!==null){e.preventDefault();buttons[next].focus();activate(next);}
  });
 });
 if(buttons.length)activate(0);
})();
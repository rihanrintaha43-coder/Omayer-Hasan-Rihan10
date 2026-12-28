
const copyBtn=document.getElementById('copy-message');
if(copyBtn){copyBtn.addEventListener('click',async()=>{const name=document.getElementById('msg-name').value.trim();const message=document.getElementById('msg-text').value.trim();const output=`Name: ${name||'Not provided'}\\nMessage: ${message}`;try{await navigator.clipboard.writeText(output);document.getElementById('copy-status').textContent='Message copied. Paste it into your email or messaging app.';}catch(e){document.getElementById('copy-status').textContent=output;}});}

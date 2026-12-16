
(()=>{const tray=document.getElementById('proofTray'),buttons=tray.querySelectorAll('button'),words=tray.querySelector('#proofWords'),note=tray.querySelector('#proofNote'),marked=words.innerHTML,original=note.innerHTML;
document.addEventListener('DOMContentLoaded',()=>{tray.querySelector('img').src=pics[1]});
buttons.forEach((btn,i)=>btn.onclick=()=>{buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));tray.classList.toggle('clean',i===1);words.innerHTML=i?'two former hospital buildings':marked;note.innerHTML=i?'✓ &nbsp; Correction applied. Ready for your review.':original})})();

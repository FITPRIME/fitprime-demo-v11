
const modal=document.getElementById('loginModal');
function openLogin(){ if(modal) modal.style.display='flex'; }
function closeLogin(){ if(modal) modal.style.display='none'; }
function fakeLogin(){
  const email=document.getElementById('email').value.trim();
  const pass=document.getElementById('pass').value.trim();
  if(!email||!pass){ alert('Preencha e-mail e senha.'); return; }
  localStorage.setItem('fitprime_user', email);
  closeLogin();
  document.querySelectorAll('.need-auth').forEach(el=>{ el.style.display='inline-flex'; });
}
window.addEventListener('load', ()=>{
  if(localStorage.getItem('fitprime_user')){
    document.querySelectorAll('.need-auth').forEach(el=>{ el.style.display='inline-flex'; });
  }
});

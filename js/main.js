(function(){
  var f=document.getElementById('lead'),err=document.getElementById('err');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var nome=f.nome.value.trim(),tel=f.tel.value.replace(/\D/g,'');
    if(nome.length<2){err.textContent='Informe seu nome.';f.nome.focus();return}
    if(tel.length<10||tel.length>13){err.textContent='Informe um WhatsApp válido, com DDD.';f.tel.focus();return}
    err.textContent='';
    var t='Olá! Meu nome é '+nome+'.\n'
      +'Quem precisa de ajuda: '+f.quem.value+'.\n'
      +'Situação: '+f.motivo.value+'.\n'
      +'Meu WhatsApp: '+f.tel.value.trim()+'.'
      +(f.msg.value.trim()?'\n'+f.msg.value.trim():'')
      +'\n(Enviado pelo site)';
    window.open('https://wa.me/5581999340004?text='+encodeURIComponent(t),'_blank','noopener');
  });
})();

(function(){
  var box=document.getElementById('slider');if(!box)return;
  var sl=box.querySelectorAll('.slide'),dt=box.querySelectorAll('.dots button'),i=0,t;
  function go(n){sl[i].classList.remove('on');dt[i].classList.remove('on');i=(n+sl.length)%sl.length;sl[i].classList.add('on');dt[i].classList.add('on')}
  function start(){clearInterval(t);t=setInterval(function(){go(i+1)},15000)}
  dt.forEach(function(b,n){b.addEventListener('click',function(){go(n);start()})});
  start();
})();

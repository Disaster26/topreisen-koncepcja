(function(){
  var top=document.getElementById('top');
  var burger=document.getElementById('burger');
  var menu=document.getElementById('menu');

  function przewin(){top.classList.toggle('is-scroll',window.scrollY>40)}
  przewin();
  window.addEventListener('scroll',przewin,{passive:true});

  burger.addEventListener('click',function(){
    var otw=top.classList.toggle('is-open');
    burger.setAttribute('aria-expanded',otw);
    burger.setAttribute('aria-label',otw?'Zamknij menu':'Otwórz menu');
  });
  menu.addEventListener('click',function(e){
    if(e.target.tagName==='A'){top.classList.remove('is-open');burger.setAttribute('aria-expanded','false')}
  });

  // mapa Google dopiero po kliknieciu
  var mapaBtn=document.getElementById('mapaBtn');
  mapaBtn.addEventListener('click',function(){
    var f=document.createElement('iframe');
    f.src='https://www.google.com/maps?q=Centrum+Handlowe+M1+Pozna%C5%84+ul.+Szwajcarska+14&output=embed';
    f.title='Mapa dojazdu: Centrum Handlowe M1, ul. Szwajcarska 14, Poznań';
    f.loading='lazy';
    f.referrerPolicy='no-referrer-when-downgrade';
    var m=document.getElementById('mapa');
    m.innerHTML='';
    m.appendChild(f);
  });

  // karty: przesuwanie mysza i strzalkami
  var karty=document.getElementById('karty');
  var start=0,lewo=0,ciagnie=false,ruch=0;
  karty.addEventListener('pointerdown',function(e){
    if(e.pointerType!=='mouse'||karty.scrollWidth<=karty.clientWidth)return;
    ciagnie=true;ruch=0;start=e.clientX;lewo=karty.scrollLeft;
  });
  window.addEventListener('pointermove',function(e){
    if(!ciagnie)return;
    var d=e.clientX-start;ruch=Math.abs(d);
    if(ruch>4)karty.classList.add('is-drag');
    karty.scrollLeft=lewo-d;
  });
  window.addEventListener('pointerup',function(){
    if(!ciagnie)return;ciagnie=false;
    karty.classList.remove('is-drag');
  });
  document.querySelectorAll('.strz').forEach(function(b){
    b.addEventListener('click',function(){
      var k=karty.querySelector('.karta');
      karty.scrollBy({left:(k.offsetWidth+16)*Number(b.dataset.kier),behavior:'smooth'});
    });
  });

  // formularz pokazowy
  var form=document.getElementById('form');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    document.getElementById('formInfo').textContent='To podgląd strony: formularz zacznie wysyłać zapytania po wdrożeniu.';
  });
})();

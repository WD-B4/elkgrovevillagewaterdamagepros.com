(function(){
var mq=window.matchMedia('(max-width:900px)');
var btn=document.querySelector('.hamburger'),menu=document.getElementById('primary-menu');
if(btn&&menu){btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');btn.setAttribute('aria-label',o?'Close menu':'Open menu');});}
document.querySelectorAll('.navbtn').forEach(function(b){b.addEventListener('click',function(e){var li=b.parentNode;var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');if(!mq.matches){document.querySelectorAll('.navlinks>li.open').forEach(function(x){if(x!==li){x.classList.remove('open');}});}e.stopPropagation();});});
document.addEventListener('click',function(e){if(!e.target.closest('.navlinks')){document.querySelectorAll('.navlinks>li.open').forEach(function(x){x.classList.remove('open');});}});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.navlinks>li.open').forEach(function(x){x.classList.remove('open');});if(menu){menu.classList.remove('open');}}});
mq.addEventListener('change',function(){if(menu){menu.classList.remove('open');}document.querySelectorAll('.navlinks>li.open').forEach(function(x){x.classList.remove('open');});});
})();

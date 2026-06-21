/* ===== Bluepaint Studio — script comun ===== */
(function(){
  // an curent
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // header la scroll
  var head = document.getElementById('head');
  if (head){
    var onScroll = function(){ head.classList.toggle('scrolled', window.scrollY > 30); };
    onScroll(); window.addEventListener('scroll', onScroll, {passive:true});
  }

  // meniu mobil
  var burger = document.getElementById('burger');
  if (burger){
    burger.addEventListener('click', function(){ document.body.classList.toggle('menu-open'); });
    document.querySelectorAll('#mobileMenu a').forEach(function(a){
      a.addEventListener('click', function(){ document.body.classList.remove('menu-open'); });
    });
  }

  // reveal la scroll
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.reveal');
  if (reduce){ els.forEach(function(e){ e.classList.add('in'); }); }
  else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {threshold:.14});
    els.forEach(function(el,i){ el.style.transitionDelay = (i%3*70)+'ms'; io.observe(el); });
  }

  // program: ziua de azi
  var hours = document.getElementById('hours');
  if (hours){
    var d = new Date().getDay();
    var li = hours.querySelector('li[data-day="'+d+'"]');
    if (li){
      li.classList.add('today');
      if (!li.classList.contains('off')){
        var first = li.firstElementChild;
        if (first) first.innerHTML += ' <span class="tag">AZI</span>';
      }
    }
  }

  // parallax 3D pe hero-art (mouse) + float chips
  var art = document.querySelector('.hero-art');
  if (art && !reduce){
    var card = art.querySelector('.art-card');
    art.addEventListener('mousemove', function(e){
      var r = art.getBoundingClientRect();
      var px = (e.clientX - r.left)/r.width - .5;
      var py = (e.clientY - r.top)/r.height - .5;
      if (card) card.style.transform = 'rotateY('+(-12 + px*14)+'deg) rotateX('+(6 - py*12)+'deg)';
    });
    art.addEventListener('mouseleave', function(){
      if (card) card.style.transform = 'rotateY(-12deg) rotateX(6deg)';
    });
  }

  // formular înscriere -> WhatsApp (fără backend)
  var form = document.getElementById('enrollForm');
  if (form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var nume = (form.nume.value||'').trim();
      var email = (form.email.value||'').trim();
      var tel = (form.telefon.value||'').trim();
      var curs = form.curs.value;
      var data = form.data.value;
      var msg = 'Buna ziua! Doresc sa ma inscriu la Bluepaint Studio.%0A'
        + '%0A👤 Nume: ' + encodeURIComponent(nume)
        + '%0A✉️ Email: ' + encodeURIComponent(email)
        + '%0A📞 Telefon: ' + encodeURIComponent(tel)
        + '%0A🎨 Curs/Atelier: ' + encodeURIComponent(curs)
        + (data ? '%0A📅 Data dorita: ' + encodeURIComponent(data) : '');
      var ok = document.getElementById('formOk');
      if (ok) ok.style.display = 'block';
      window.open('https://wa.me/40723150278?text=' + msg, '_blank');
    });
  }
})();

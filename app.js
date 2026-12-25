(function(){
  var home=document.getElementById('home');
  var articles=document.querySelectorAll('.article');
  var titles={all:'كل التطبيقات والمقالات',islamic:'قسم إسلاميات',tools:'قسم أدوات',productivity:'قسم إنتاجية',games:'قسم ألعاب',articles:'قسم مقالات'};
  function comments(art,slug){
    if(art.querySelector('.fp-comments'))return;
    var h=document.createElement('h3');h.textContent='التعليقات';art.appendChild(h);
    var d=document.createElement('div');d.className='fp-comments';art.appendChild(d);
    var sc=document.createElement('script');sc.async=true;
    sc.src='https://feed-pulse.com/api/embed/threads.js?theme=transparent&accent=klein&mode=light&reactions=1&realtime=1&threading=1&markdown=1&lang=ar&thread='+encodeURIComponent(slug)+'&ph='+encodeURIComponent('اكتب تعليقك هنا…');
    d.appendChild(sc);
  }
  function showHome(){home.hidden=false;articles.forEach(function(a){a.hidden=true;});}
  function route(){
    var h=location.hash.replace('#','');
    var art=document.getElementById('art-'+h);
    if(art){home.hidden=true;articles.forEach(function(a){a.hidden=true;});art.hidden=false;comments(art,h);window.scrollTo(0,0);return;}
    showHome();
    if(h.indexOf('cat-')===0){
      var cat=h.slice(4);
      document.querySelectorAll('#allgrid .card').forEach(function(c){c.style.display=(cat==='all'||c.dataset.cat===cat)?'':'none';});
      document.getElementById('allttl').textContent=titles[cat]||titles.all;
      document.getElementById('allsec').scrollIntoView();
    }else if(['about','privacy','contact','custom'].indexOf(h)>=0){
      var el=document.getElementById(h); if(el) el.scrollIntoView();
    }
    document.querySelectorAll('header nav a').forEach(function(a){
      a.classList.toggle('active',('cat-'+a.dataset.filter)===h||(h===''&&a.dataset.filter==='all'));
    });
  }
  window.addEventListener('hashchange',route);
  route();
})();

(function(){
  var home=document.getElementById('home');
  var articles=document.querySelectorAll('.article');
  var titles={all:'كل التطبيقات والمقالات',islamic:'قسم إسلاميات',tools:'قسم أدوات',productivity:'قسم إنتاجية',games:'قسم ألعاب',articles:'قسم مقالات'};
  function showHome(){home.hidden=false;articles.forEach(function(a){a.hidden=true;});}
  function route(){
    var h=location.hash.replace('#','');
    var art=document.getElementById('art-'+h);
    if(art){home.hidden=true;articles.forEach(function(a){a.hidden=true;});art.hidden=false;window.scrollTo(0,0);return;}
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

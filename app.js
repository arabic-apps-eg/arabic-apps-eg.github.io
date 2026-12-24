(function(){
  var home=document.getElementById('home');
  var articles=document.querySelectorAll('.article');
  var titles={all:'كل التطبيقات والمقالات',islamic:'قسم إسلاميات',tools:'قسم أدوات',productivity:'قسم إنتاجية',games:'قسم ألعاب',articles:'قسم مقالات'};
  function comments(art,slug){
    if(art.querySelector('.giscus'))return;
    var h=document.createElement('h3');h.textContent='التعليقات';art.appendChild(h);
    var d=document.createElement('div');d.className='giscus';art.appendChild(d);
    var sc=document.createElement('script');
    sc.src='https://giscus.app/client.js';
    sc.setAttribute('data-repo','arabic-apps-eg/arabic-apps-eg.github.io');
    sc.setAttribute('data-repo-id','R_kgDOWcChIQ');
    sc.setAttribute('data-category','Announcements');
    sc.setAttribute('data-category-id','DIC_kwDOWcChIc4DOS-8');
    sc.setAttribute('data-mapping','specific');
    sc.setAttribute('data-term',slug);
    sc.setAttribute('data-strict','1');
    sc.setAttribute('data-reactions-enabled','1');
    sc.setAttribute('data-emit-metadata','0');
    sc.setAttribute('data-input-position','top');
    sc.setAttribute('data-theme','light');
    sc.setAttribute('data-lang','ar');
    sc.setAttribute('data-loading','lazy');
    sc.crossOrigin='anonymous';sc.async=true;
    art.appendChild(sc);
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

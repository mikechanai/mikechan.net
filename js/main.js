(function(){
  var grid=document.getElementById("comic-grid");
  if(grid&&window.COMICS){
    var limit=parseInt(grid.getAttribute("data-limit")||"99",10);
    grid.innerHTML=window.COMICS.slice(0,limit).map(function(c){
      return '<a class="card" href="https://candyso.com/read.html?ep='+c.id+'&p=1" target="_blank" rel="noopener">'
        +'<img src="assets/comics/'+c.id+'-p1.webp" alt="'+c.title+' 第一頁" loading="lazy">'
        +'<div class="body"><div class="code">'+c.code+'</div><h3>'+c.title+'</h3><p>'+c.desc+'</p>'
        +'<span class="tag">'+c.tag+'</span></div></a>';
    }).join("");
  }
  var diary=document.getElementById("diary-list");
  if(diary&&window.DIARY){
    var dlimit=parseInt(diary.getAttribute("data-limit")||"99",10);
    diary.innerHTML=window.DIARY.slice(0,dlimit).map(function(e){
      return '<article class="entry"><div class="meta">'+e.no+'｜'+e.date
        +'<span class="mood">心情：'+e.mood+'</span></div><h3>'+e.title+'</h3>'
        +e.body.map(function(p){return '<p>'+p+'</p>';}).join("")
        +'<div class="lesson"><b>米米學到：</b>'+e.lesson+'</div></article>';
    }).join("");
  }
  var y=document.getElementById("year");
  if(y)y.textContent=new Date().getFullYear();
})();

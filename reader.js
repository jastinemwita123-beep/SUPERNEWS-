(() => {
 const key="supernews-language"; let lang=localStorage.getItem(key)||"sw";
 const params=new URLSearchParams(location.search); const id=params.get("id");
 const article=(window.makalaZote||[]).find(a=>a.id===id); const root=document.getElementById("articleContent");
 const toggle=document.getElementById("languageToggle");
 function render(){
   document.documentElement.lang=lang;
   document.querySelectorAll("[data-sw][data-en]").forEach(el=>el.textContent=el.dataset[lang]);
   if(toggle)toggle.textContent=lang==="sw"?"SW | EN":"EN | SW";
   if(!article){root.innerHTML='<div class="not-found"><h1>Makala haijapatikana / Article not found</h1><a href="./">Rudi Home</a></div>';return;}
   document.title=article.title[lang]+" | SUPERNEWS!";
   const h=document.createElement("h1");h.textContent=article.title[lang];
   const meta=document.createElement("p");meta.className="meta";meta.textContent=article.category+" • "+article.date;
   const body=document.createElement("div");body.className="reader-body";body.textContent=article.body[lang];
   root.replaceChildren(h,meta,body);
 }
 if(toggle)toggle.addEventListener("click",()=>{lang=lang==="sw"?"en":"sw";localStorage.setItem(key,lang);render();});
 render();
})();
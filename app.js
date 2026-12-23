(() => {
  const langKey = "supernews-language";
  let language = localStorage.getItem(langKey) || "sw";
  const list = document.getElementById("articleList");
  const toggle = document.getElementById("languageToggle");
  const loadMore = document.getElementById("loadMore");
  let shown = 6;

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-sw][data-en]").forEach(el => {
      el.textContent = el.dataset[language];
    });
    if (toggle) toggle.textContent = language === "sw" ? "SW | EN" : "EN | SW";
    render();
  }
  function render() {
    if (!list) return;
    const articles = [...(window.makalaZote || [])].sort((a,b) => b.date.localeCompare(a.date));
    list.innerHTML = "";
    articles.slice(0, shown).forEach(article => {
      const card = document.createElement("article");
      card.className = "article-card";
      const image = document.createElement("img");
      image.src = article.image; image.alt = article.title[language]; image.loading = "lazy";
      const content = document.createElement("div"); content.className = "article-content";
      const category = document.createElement("div"); category.className = "category"; category.textContent = article.category;
      const heading = document.createElement("h3");
      const link = document.createElement("a"); link.href = `article.html?id=${encodeURIComponent(article.id)}`;
      link.textContent = article.title[language]; heading.appendChild(link);
      const summary = document.createElement("p"); summary.className = "summary"; summary.textContent = article.summary[language];
      const more = document.createElement("a"); more.className = "read-more"; more.href = link.href; more.textContent = language === "sw" ? "Soma zaidi →" : "Read more →";
      content.append(category, heading, summary, more); card.append(image, content); list.appendChild(card);
    });
    const empty = document.getElementById("emptyState");
    if (empty) empty.hidden = articles.length !== 0;
    if (loadMore) loadMore.hidden = shown >= articles.length;
  }
  if (toggle) toggle.addEventListener("click", () => {
    language = language === "sw" ? "en" : "sw";
    localStorage.setItem(langKey, language); applyLanguage();
  });
  if (loadMore) loadMore.addEventListener("click", () => { shown += 6; render(); });
  const year = document.getElementById("year"); if (year) year.textContent = new Date().getFullYear();
  applyLanguage();
})();
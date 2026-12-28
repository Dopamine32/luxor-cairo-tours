(() => {
  const labels = {
    en:{book:"Hello, I would like to enquire about ",date:"Date",guests:"Number of guests",area:"Hotel or meeting area in Cairo/Giza",photo:"Photo",of:"of",close:"Close gallery",prev:"Previous photo",next:"Next photo"},
    ar:{book:"مرحبًا، أود الاستفسار عن ",date:"تاريخ الرحلة",guests:"عدد الأشخاص",area:"مكان الإقامة أو الالتقاء في القاهرة أو الجيزة",photo:"الصورة",of:"من",close:"إغلاق المعرض",prev:"الصورة السابقة",next:"الصورة التالية"}
  };
  function savedLanguage() {
    try { return localStorage.getItem("tour-language")==="ar" ? "ar" : "en"; } catch { return "en"; }
  }
  const photos = [...document.querySelectorAll(".gallery img")];
  const dialog = document.getElementById("photo-viewer");
  const full = document.getElementById("viewer-image");
  const prev = document.getElementById("viewer-prev");
  const next = document.getElementById("viewer-next");
  const close = document.getElementById("viewer-close");
  let index=0, lang="en";
  function showPhoto() {
    const l=labels[lang];
    full.src=photos[index].src;
    full.alt=photos[index].alt;
    document.getElementById("viewer-count").textContent=l.photo+" "+(index+1)+" "+l.of+" "+photos.length;
    prev.setAttribute("aria-label",l.prev);
    next.setAttribute("aria-label",l.next);
    close.setAttribute("aria-label",l.close);
  }
  function change(delta) {
    index=(index+delta+photos.length)%photos.length;
    showPhoto();
  }
  function render(language) {
    lang=language;
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.querySelectorAll("[data-en][data-ar]").forEach(el=>{el.textContent=el.dataset[lang];});
    document.querySelectorAll("[data-alt-en][data-alt-ar]").forEach(el=>{el.alt=lang==="ar"?el.dataset.altAr:el.dataset.altEn;});
    document.querySelectorAll("[data-language]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.language===lang)));
    const title=document.getElementById("trip-title").textContent;
    document.title=title+" | "+(lang==="ar"?"رحلات القاهرة والجيزة":"Cairo & Giza Tours");
    const l=labels[lang];
    const msg=l.book+title+".\n"+l.date+": \n"+l.guests+": \n"+l.area+": ";
    document.querySelectorAll("[data-booking]").forEach(el=>{el.href="https://wa.me/201155321856?text="+encodeURIComponent(msg);});
    showPhoto();
  }
  document.querySelectorAll("[data-language]").forEach(el=>el.addEventListener("click",()=>{
    try {localStorage.setItem("tour-language",el.dataset.language);} catch {}
    render(el.dataset.language);
  }));
  document.querySelectorAll(".gallery button").forEach((el,i)=>el.addEventListener("click",()=>{
    index=i; showPhoto(); dialog.showModal();
  }));
  prev.addEventListener("click",()=>change(-1));
  next.addEventListener("click",()=>change(1));
  close.addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{if(e.target===dialog) dialog.close();});
  dialog.addEventListener("keydown",e=>{
    if(e.key==="ArrowLeft"){e.preventDefault();change(-1);}
    if(e.key==="ArrowRight"){e.preventDefault();change(1);}
  });
  render(savedLanguage());
})();

/* Fiches produit : lecture de la vidéo et choix de la photo */
document.querySelectorAll(".frame[data-yt] .play").forEach(b=>b.addEventListener("click",()=>{const f=b.parentNode;f.innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+f.dataset.yt+'?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';}));
document.querySelectorAll(".thumbs button").forEach(b=>b.addEventListener("click",()=>{document.getElementById("main").src=b.dataset.src;document.querySelectorAll(".thumbs button").forEach(x=>x.setAttribute("aria-pressed",x===b));}));
/* Vignette YouTube introuvable : on retire l’image */
document.querySelectorAll("img[data-vignette]").forEach(i=>{if(i.complete&&!i.naturalWidth)i.remove();else i.addEventListener("error",()=>i.remove());});

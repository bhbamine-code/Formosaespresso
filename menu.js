  (function(){
    const nav = document.getElementById("nav"), row = nav.querySelector(".cats-row");
    const prev = nav.querySelector(".cats-arr.prev"), next = nav.querySelector(".cats-arr.next");
    const rtl = () => getComputedStyle(row).direction === "rtl";
    function upd(){
      const max = row.scrollWidth - row.clientWidth, pos = Math.abs(row.scrollLeft);
      const s = max > 2 && pos > 2, e = max > 2 && pos < max - 2;
      prev.classList.toggle("on", s); next.classList.toggle("on", e);
      nav.classList.toggle("fade-s", s); nav.classList.toggle("fade-e", e);
    }
    nav.addEventListener("click", ev => { const b = ev.target.closest("[data-cats]"); if (!b) return; row.scrollBy({ left: +b.dataset.cats * (rtl() ? -1 : 1) * Math.max(160, row.clientWidth * .7), behavior: "smooth" }); });
    row.addEventListener("wheel", ev => {
      if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
      const max = row.scrollWidth - row.clientWidth; if (max < 2) return;
      const d = ev.deltaY * (rtl() ? -1 : 1), pos = row.scrollLeft;
      const atEdge = rtl() ? (d > 0 ? pos >= 0 : pos <= -max) : (d < 0 ? pos <= 0 : pos >= max);
      if (atEdge) return;
      ev.preventDefault(); row.scrollLeft += d;
    }, { passive: false });
    row.addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    new MutationObserver(upd).observe(document.documentElement, { attributes: true, attributeFilter: ["dir", "lang"] });
    upd(); setTimeout(upd, 400);
    let compact = false;
    const setC = c => { if (c === compact) return; compact = c; nav.classList.toggle("compact", c); upd(); };
    const onScroll = () => { const y = scrollY; if (!compact && y > 220) setC(true); else if (compact && y < 8) setC(false); };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  })();
  

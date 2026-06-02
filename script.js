/* ==========================================================================
   Bento Portfolio · 交互
   - 页脚年份
   - Hero 辉光跟随鼠标（细微）
   - 滚动入场（细微）
   无依赖，~1KB。
   ========================================================================== */

(() => {
  "use strict";

  /* ---------- 页脚年份 ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Hero 辉光跟随鼠标 ---------- */
  const hero = document.querySelector(".tile-hero");
  const glow = document.querySelector(".hero-glow");
  if (hero && glow && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    let raf = null;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 80;
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 80;
      if (!raf) raf = requestAnimationFrame(animate);
    });

    hero.addEventListener("mouseleave", () => {
      target.x = 0;
      target.y = 0;
      if (!raf) raf = requestAnimationFrame(animate);
    });

    function animate() {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;
      glow.style.transform = `translate(${current.x}px, ${current.y}px)`;
      if (Math.abs(target.x - current.x) > 0.5 || Math.abs(target.y - current.y) > 0.5) {
        raf = requestAnimationFrame(animate);
      } else {
        raf = null;
      }
    }
  }

  /* ---------- 滚动入场（轻微） ---------- */
  const tiles = document.querySelectorAll(".tile");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    tiles.forEach((tile, i) => {
      tile.style.opacity = "0";
      tile.style.transform = "translateY(8px)";
      tile.style.transition = `opacity 0.5s ease ${i * 30}ms, transform 0.5s ease ${i * 30}ms, border-color 0.2s ease, box-shadow 0.2s ease`;
      io.observe(tile);
    });
  }
})();

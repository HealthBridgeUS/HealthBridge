import { useEffect } from "react";

export default function GlobalEffects() {
  useEffect(() => {
    // ── Scroll progress bar ──
    const progress = document.createElement("div");
    progress.id = "hb-scroll-progress";
    document.body.appendChild(progress);

    const onScroll = () => {
      const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
      progress.style.width = Math.min(pct, 100) + "%";
      topBtn.classList.toggle("sc-visible", window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // ── Back to top ──
    const topBtn = document.createElement("button");
    topBtn.id = "hb-back-top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.innerHTML = "&#8593;";
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    document.body.appendChild(topBtn);

    // ── Grain overlay ──
    const grain = document.createElement("div");
    grain.id = "hb-grain";
    document.body.appendChild(grain);

    // ── Ambient orbs ──
    const orbDefs = [
      { size: 420, color: "rgba(200,149,108,0.11)", lag: 0.04 },
      { size: 320, color: "rgba(92,61,46,0.06)",    lag: 0.025 },
      { size: 260, color: "rgba(200,149,108,0.08)", lag: 0.07 },
    ];
    const orbs = orbDefs.map(({ size, color, lag }) => {
      const el = document.createElement("div");
      el.className = "hb-sc-orb";
      el.style.cssText = `width:${size}px;height:${size}px;background:${color};`;
      (el as any)._lag = lag;
      (el as any)._x = window.innerWidth / 2;
      (el as any)._y = window.innerHeight / 2;
      document.body.appendChild(el);
      return el;
    });
    const orbTimer = setTimeout(() => document.body.classList.add("sc-orbs-ready"), 800);

    // ── Custom cursor ──
    const dot = document.createElement("div");
    dot.id = "hb-cursor-dot";
    const ring = document.createElement("div");
    ring.id = "hb-cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mx = -100, my = -100, rx = -100, ry = -100;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top  = my + "px";
    };
    const onMouseLeave = () => { dot.style.opacity = "0"; ring.style.opacity = "0"; };
    const onMouseEnter = () => { dot.style.opacity = "1"; ring.style.opacity = "1"; };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    // Hover class for cursor expansion
    const interactives = "a, button, [role='button'], input, select, textarea, label";
    const onMouseOver = (e: MouseEvent) => {
      if ((e.target as Element)?.closest(interactives)) {
        document.body.classList.add("hb-hovering");
      }
    };
    const onMouseOut = (e: MouseEvent) => {
      if ((e.target as Element)?.closest(interactives)) {
        document.body.classList.remove("hb-hovering");
      }
    };
    document.addEventListener("mouseover", onMouseOver);
    document.addEventListener("mouseout", onMouseOut);

    // ── Click burst ──
    const onClick = (e: MouseEvent) => {
      const burst = document.createElement("div");
      burst.className = "hb-click-burst";
      burst.style.left = e.clientX + "px";
      burst.style.top  = e.clientY + "px";
      for (let i = 0; i < 3; i++) {
        const r = document.createElement("div"); r.className = "hb-br"; burst.appendChild(r);
      }
      for (let i = 0; i < 7; i++) {
        const p = document.createElement("div"); p.className = "hb-bp";
        p.style.setProperty("--ang", (i * (360 / 7)) + "deg");
        burst.appendChild(p);
      }
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 700);
    };
    document.addEventListener("click", onClick);

    // ── RAF loop: cursor ring lerp + orbs ──
    let rafId: number;
    const raf = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top  = ry + "px";

      orbs.forEach(orb => {
        const lag = (orb as any)._lag;
        (orb as any)._x += (mx - (orb as any)._x) * lag;
        (orb as any)._y += (my - (orb as any)._y) * lag;
        orb.style.left = ((orb as any)._x - parseFloat(orb.style.width) / 2) + "px";
        orb.style.top  = ((orb as any)._y - parseFloat(orb.style.height) / 2) + "px";
      });

      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(rafId);
      clearTimeout(orbTimer);
      progress.remove();
      topBtn.remove();
      grain.remove();
      dot.remove();
      ring.remove();
      orbs.forEach(o => o.remove());
      document.body.classList.remove("sc-orbs-ready", "hb-hovering");
    };
  }, []);

  return null;
}

(function () {
  "use strict";

  const list = document.getElementById("works-list");
  const tabs = document.querySelectorAll(".tabs [role=tab]");
  const detail = document.getElementById("detail");
  const media = document.getElementById("detail-media");
  const titleEl = document.getElementById("detail-title");
  const descEl = document.getElementById("detail-desc");
  const linkEl = document.getElementById("detail-link");
  const metaEl = document.getElementById("detail-meta");
  let currentTab = "uiux";
  let lastFocus = null;

  /* ---------- 이미지가 아직 없을 때: 파일 이름이 적힌 자리표시 ---------- */
  function placeholder(img) {
    const swap = () => {
      const box = document.createElement("div");
      box.className = "img-missing " + img.className;
      box.textContent = img.getAttribute("src");
      img.replaceWith(box);
    };
    // 스크립트보다 먼저 로드 실패한 이미지 처리
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) return swap(), img;
    img.addEventListener(
      "error",
      swap,
      { once: true }
    );
    return img;
  }
  document.querySelectorAll("img").forEach(placeholder);

  function makeImg(src, alt, className) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    img.loading = "lazy";
    if (className) img.className = className;
    return placeholder(img);
  }

  /* ---------- 카드 ---------- */
  function card(p) {
    // 상세 페이지가 없는 작업은 클릭되지 않는 카드로 표시
    const a = document.createElement(p.noDetail ? "div" : "a");
    a.className = "card" + (p.noDetail ? " is-static" : "");
    if (!p.noDetail) a.href = "#/work/" + p.id;
    const thumb = document.createElement("div");
    thumb.className = "card-thumb";
    thumb.appendChild(makeImg(p.thumb, p.title));
    const cap = document.createElement("div");
    cap.className = "card-caption";
    cap.innerHTML = `<span class="card-title"></span><span class="card-tag"></span>`;
    cap.children[0].textContent = p.title;
    cap.children[1].textContent = p.tag;
    a.append(thumb, cap);
    return a;
  }

  /* ---------- 탭 ---------- */
  function render(tab) {
    currentTab = tab;
    tabs.forEach((t) => t.setAttribute("aria-selected", String(t.dataset.tab === tab)));
    const items = PROJECTS.filter((p) => p.category === tab);
    list.innerHTML = "";
    list.className = "works-list " + (tab === "uiux" ? "is-rows" : "is-grid");

    items.forEach((p) => {
      if (tab === "uiux") {
        const row = document.createElement("div");
        row.className = "work-row";
        const intro = document.createElement("div");
        intro.className = "work-intro";
        if (p.titleImg) {
          const script = makeImg(p.titleImg, p.detail.title, "work-script");
          // 피그마 원본 폭(px) 기준으로 화면에 맞춰 줄어듭니다
          if (p.titleImgWidth) script.style.width = `calc(${p.titleImgWidth} * var(--u))`;
          intro.appendChild(script);
        }
        const s = document.createElement("p");
        s.textContent = p.summary || "";
        intro.appendChild(s);
        row.append(intro, card(p));
        list.appendChild(row);
      } else {
        list.appendChild(card(p));
      }
    });
  }
  tabs.forEach((t) => t.addEventListener("click", () => render(t.dataset.tab)));

  /* ---------- 상세 ---------- */
  function openDetail(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || p.noDetail) {
      if (location.hash.startsWith("#/work/")) history.replaceState(null, "", "#works");
      return closeDetail();
    }
    const d = p.detail || {};
    if (p.category !== currentTab) render(p.category);

    const images = d.images && d.images.length ? d.images : [p.thumb];
    media.innerHTML = "";
    media.className = "detail-media" + (images.length > 1 ? " is-grid" : "");
    detail.classList.toggle("is-inset", p.category === "editorial");
    images.forEach((src, i) => media.appendChild(makeImg(src, `${d.title || p.title} 이미지 ${i + 1}`)));

    titleEl.textContent = d.title || p.title;
    descEl.textContent = d.desc || "";
    descEl.hidden = !d.desc;
    // View Work 버튼: 피그마처럼 EDITORIAL 외 작업에 항상 표시
    linkEl.hidden = p.category === "editorial";
    if (d.link) {
      linkEl.href = d.link;
      linkEl.removeAttribute("aria-disabled");
    } else {
      linkEl.removeAttribute("href"); // 주소를 넣기 전에는 눌러도 이동하지 않음
      linkEl.setAttribute("aria-disabled", "true");
    }

    metaEl.innerHTML = (d.meta || [])
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");

    if (detail.hidden) lastFocus = document.activeElement;
    detail.hidden = false;
    detail.scrollTop = 0;
    document.body.classList.add("no-scroll");
    detail.querySelector(".detail-back").focus();
  }

  function closeDetail() {
    if (detail.hidden) return;
    detail.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  function route() {
    const m = location.hash.match(/^#\/work\/(.+)$/);
    if (m) openDetail(decodeURIComponent(m[1]));
    else closeDetail();
  }

  function goBack() {
    // 사이트 안에서 열었으면 뒤로가기, 링크로 바로 들어왔으면 목록으로
    if (history.state && history.state.fromList) history.back();
    else location.hash = "#works";
  }

  list.addEventListener("click", (e) => {
    const a = e.target.closest("a.card");
    if (!a) return;
    e.preventDefault();
    history.pushState({ fromList: true }, "", a.getAttribute("href"));
    route();
  });
  detail.querySelector(".detail-back").addEventListener("click", goBack);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !detail.hidden) goBack();
  });
  window.addEventListener("popstate", route);
  window.addEventListener("hashchange", route);

  /* ---------- Top 버튼 ---------- */
  const topBtn = document.querySelector(".top-btn");
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const toggleTop = () => topBtn.classList.toggle("is-visible", window.scrollY > window.innerHeight * 0.6);
  window.addEventListener("scroll", toggleTop, { passive: true });

  /* ---------- 시작 ---------- */
  render("uiux");
  toggleTop();
  route();
})();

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

  /* ---------- 피그마 좌표 배치 도우미 (데스크톱에서만 적용, CSS .pos 참고) ---------- */
  function place(el, x, y, w, h) {
    el.classList.add("pos");
    el.style.setProperty("--x", x);
    el.style.setProperty("--y", y);
    if (w != null) el.style.setProperty("--w", w);
    if (h != null) el.style.setProperty("--h", h);
    return el;
  }

  /* "\n" 위치에서 피그마와 똑같이 줄을 나눔 (모바일에서는 한 문단으로 이어짐) */
  function setLines(el, text) {
    el.textContent = "";
    String(text || "")
      .split("\n")
      .forEach((line) => {
        const s = document.createElement("span");
        s.textContent = line;
        el.appendChild(s);
      });
  }

  /* ---------- 이미지가 없을 때: 파일 이름이 적힌 자리표시 ---------- */
  function placeholder(img) {
    const swap = () => {
      const box = document.createElement("div");
      box.className = "img-missing " + img.className;
      box.style.cssText = img.style.cssText;
      box.textContent = img.getAttribute("src");
      img.replaceWith(box);
    };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute("src")) return swap(), img;
    img.addEventListener("error", swap, { once: true });
    return img;
  }
  document.querySelectorAll("img").forEach(placeholder);

  function makeImg(src, alt, className) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = alt || "";
    img.decoding = "async";
    if (className) img.className = className;
    return placeholder(img);
  }

  /* ---------- 카드 (835×470 이미지 + 21px 아래 캡션) ---------- */
  function card(p, x, y) {
    const a = document.createElement(p.noDetail ? "div" : "a");
    a.className = "card" + (p.noDetail ? " is-static" : "");
    if (!p.noDetail) a.href = "#/work/" + p.id;
    const thumb = document.createElement("div");
    thumb.className = "card-thumb";
    thumb.appendChild(makeImg(p.thumb, p.title));
    // 마우스를 올렸을 때 (피그마 '… 호버' 프레임): 흰색 75% + 가운데 제목·설명
    if (p.hover) {
      const hv = document.createElement("div");
      hv.className = "card-hover";
      hv.setAttribute("aria-hidden", "true");
      const box = document.createElement("div");
      box.className = "card-hover-box";
      box.style.setProperty("--w", p.hover.width);
      const t = document.createElement("p");
      t.className = "card-hover-title t-50 w-700";
      t.textContent = p.hover.title;
      const d = document.createElement("p");
      d.className = "card-hover-desc t-20 w-500 lh-16 lines";
      setLines(d, p.hover.desc);
      box.append(t, d);
      hv.appendChild(box);
      thumb.appendChild(hv);
    }
    const cap = document.createElement("div");
    cap.className = "card-caption";
    cap.innerHTML = `<span class="card-title t-25 w-600"></span><span class="card-tag t-20"></span>`;
    cap.children[0].textContent = p.title;
    cap.children[1].textContent = p.tag;
    a.append(thumb, cap);
    return place(a, x, y);
  }

  /* ---------- 탭: 피그마 main / web / editorial / video 프레임의 카드 위치 ----------
     y는 Works 목록 시작점(main 프레임 y=3659) 기준입니다. */
  const GRID_START = { web: 5, editorial: 4, video: 0 }; // 프레임마다 카드 시작 높이가 1~5px씩 다름
  const ROW_UIUX = [0, 797, 1593];
  const ROW_PITCH = 796;
  const CARD_H = 522;

  function render(tab) {
    currentTab = tab;
    tabs.forEach((t) => {
      const on = t.dataset.tab === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
    });
    const items = PROJECTS.filter((p) => p.category === tab);
    list.innerHTML = "";
    list.className = "stage works-list " + (tab === "uiux" ? "is-rows" : "is-grid");
    let bottom = 0;

    items.forEach((p, i) => {
      if (tab === "uiux") {
        const y = ROW_UIUX[i] != null ? ROW_UIUX[i] : ROW_UIUX[ROW_UIUX.length - 1] + ROW_PITCH * (i - ROW_UIUX.length + 1);
        const row = document.createElement("div");
        row.className = "work-row";
        const intro = place(document.createElement("div"), p.introX || 95, y);
        intro.className += " work-intro";
        const [iw, ih] = p.titleImgSize || [0, 0];
        if (p.titleImg) {
          const script = makeImg(p.titleImg, p.detail ? p.detail.title : p.title, "work-script");
          script.style.setProperty("--w", iw);
          script.style.setProperty("--h", ih);
          intro.appendChild(script);
        }
        const s = document.createElement("p");
        s.className = "t-20 lh-15 lines work-summary";
        s.style.setProperty("--gap", 41);
        setLines(s, p.summary);
        intro.appendChild(s);
        row.append(intro, card(p, 985, y));
        list.appendChild(row);
        bottom = y + CARD_H;
      } else {
        const y = (GRID_START[tab] || 0) + Math.floor(i / 2) * ROW_PITCH;
        list.appendChild(card(p, i % 2 ? 985 : 100, y));
        bottom = y + CARD_H;
      }
    });
    list.style.setProperty("--h", bottom);
  }
  tabs.forEach((t) => t.addEventListener("click", () => render(t.dataset.tab)));

  /* ---------- 상세 (피그마 *_상세 프레임) ---------- */
  const WIDE_ROWS = ["담당 역할", "수상 내역"]; // 피그마에서 행간 150%로 된 줄

  function openDetail(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p || p.noDetail || !p.detail) {
      if (location.hash.startsWith("#/work/")) history.replaceState(null, "", "#works");
      return closeDetail();
    }
    const d = p.detail;
    const editorial = p.category === "editorial";
    if (p.category !== currentTab) render(p.category);
    detail.classList.toggle("is-editorial", editorial);

    // 이미지
    media.innerHTML = "";
    media.style.background = d.mediaBg ? d.mediaBg[4] : ""; // 모바일용 배경색
    if (d.mediaBg) {
      const [bx, by, bw, bh, color] = d.mediaBg;
      const bg = place(document.createElement("div"), bx, by, bw, bh);
      bg.className += " media-bg";
      bg.style.background = color;
      media.appendChild(bg);
    }
    const [mx, my, mw, mh] = d.media;
    media.appendChild(place(makeImg(d.image || p.thumb, d.title), mx, my, mw, mh));
    // 상세 이미지를 누르면 View Work와 같은 링크로 (링크가 없으면 아무 일 없음, 호버 효과 없음)
    if (d.link) {
      const a = document.createElement("a");
      a.className = "media-link";
      a.href = d.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", `${d.title} 보러 가기 (새 탭)`);
      while (media.firstChild) a.appendChild(media.firstChild);
      media.appendChild(a);
    }

    // 글 (일반: x1378 / EDITORIAL: x1280)
    const infoX = editorial ? 1280 : 1378;
    const metaX = editorial ? 1281 : 1378;
    const titleY = editorial ? 150 : 180;
    place(titleEl, infoX, titleY);
    titleEl.textContent = d.title;
    place(descEl, infoX, titleY + 72, d.descWidth);
    setLines(descEl, d.desc);
    descEl.hidden = !d.desc;

    // View Work 버튼 (EDITORIAL에는 없음)
    linkEl.hidden = d.button == null;
    if (d.button != null) place(linkEl, 1378, d.button);
    if (d.link) {
      linkEl.href = d.link;
      linkEl.removeAttribute("aria-disabled");
    } else {
      linkEl.removeAttribute("href");
      linkEl.setAttribute("aria-disabled", "true");
    }

    // 프로젝트 정보 (라벨 x, 내용 x+147)
    metaEl.innerHTML = "";
    (d.meta || []).forEach(([label, value, y]) => {
      const row = document.createElement("div");
      row.className = "meta-row";
      const dt = place(document.createElement("dt"), metaX, y);
      dt.className += " t-20 w-700";
      dt.textContent = label;
      const dd = place(document.createElement("dd"), metaX + 147, y);
      dd.className += " t-20 lines" + (WIDE_ROWS.includes(label) ? " lh-15" : "");
      setLines(dd, value);
      row.append(dt, dd);
      metaEl.appendChild(row);
    });

    if (detail.hidden) lastFocus = document.activeElement;
    detail.hidden = false;
    detail.scrollTop = 0;
    document.body.classList.add("no-scroll");
    detail.querySelector(".detail-back").focus({ preventScroll: true });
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

  /* Little Spark 로고: 상세에서 누르면 첫 화면(맨 위)으로 */
  function goHome(e) {
    e.preventDefault();
    history.pushState(null, "", location.pathname + location.search);
    lastFocus = null;
    closeDetail();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  document.querySelectorAll("[data-home]").forEach((a) => a.addEventListener("click", goHome));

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

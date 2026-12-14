/* =========================================================
   BTS WORLD TOUR 'ARIRANG' IN JAPAN 2027 — 공용 가이드
   - 오늘 날짜 기준 "지금 해야 할 일" 자동 계산
   - 내 조건 필터 / FAQ 검색·탭·아코디언
   개인정보 없음 · 로그인 없음 · 순수 정적 페이지
   ========================================================= */
(function () {
  "use strict";

  var DAY = 86400000;
  var now = new Date();

  /* ---------- helpers ---------- */
  function d(iso) { return new Date(iso); }

  function daysUntil(target) {
    return Math.ceil((target.getTime() - now.getTime()) / DAY);
  }

  function ddayText(target) {
    var n = daysUntil(target);
    if (n > 1) return "D-" + n;
    if (n === 1) return "D-1";
    if (n === 0) return "D-DAY";
    return "종료";
  }

  function remainText(target) {
    var n = daysUntil(target);
    if (n > 1) return "마감 D-" + n;
    if (n === 1) return "내일 마감";
    if (n === 0) return "오늘 마감";
    return "마감 지남";
  }

  function todayText() {
    try {
      return new Intl.DateTimeFormat("ko-KR", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit",
        weekday: "short"
      }).format(now);
    } catch (e) { return ""; }
  }

  /* ---------- 일정 데이터 (모두 일본 시간 기준) ---------- */
  var EVENTS = [
    {
      id: "e1",
      kind: "open",
      short: "① CD 구매자 선행 응모",
      start: "2027-01-07T13:00:00+09:00",
      end: "2027-01-14T23:59:00+09:00",
      startText: "2027-01-07(목) 13:00",
      endText: "2027-01-14(목) 23:59",
      prep: [
        "JPFC 유료 가입 — 2027-01-14 23:59까지 완료 (1/15 06:00 기준 유효해야 함)",
        "대상 CD 구매 — Weverse Shop 일본배송 또는 UNIVERSAL MUSIC STORE, 3,410엔~",
        "결제 후 나온 주문번호 캡처해 두기 (응모 때 입력)",
        "동행인과 누가 대표로 넣을지 미리 정하기"
      ]
    },
    {
      id: "e1pay",
      kind: "pay",
      short: "① 당첨 발표·입금",
      start: "2027-01-29T18:00:00+09:00",
      end: "2027-02-01T23:00:00+09:00",
      startText: "2027-01-29(금) 18:00",
      endText: "2027-02-01(월) 23:00",
      prep: [
        "일본 로손·미니스톱에서 입금해 줄 사람 확정 (다른 결제 수단 없음)",
        "입금 마감이 짧으니 1/30~31 안에 끝내기"
      ]
    },
    {
      id: "e2",
      kind: "open",
      short: "② JPFC 회원 선행 응모",
      start: "2027-01-27T13:00:00+09:00",
      end: "2027-02-01T23:59:00+09:00",
      startText: "2027-01-27(수) 13:00",
      endText: "2027-02-01(월) 23:59",
      prep: [
        "JPFC 유효기간 확인 — 2027-02-02 06:00 기준 유효해야 함",
        "CD 없이 응모 가능 (①에서 떨어져도 이 차수에 다시 도전)",
        "입금은 역시 일본 로손·미니스톱 매장만"
      ]
    },
    {
      id: "e2pay",
      kind: "pay",
      short: "② 당첨 발표·입금",
      start: "2027-02-12T18:00:00+09:00",
      end: "2027-02-15T23:00:00+09:00",
      startText: "2027-02-12(금) 18:00",
      endText: "2027-02-15(월) 23:00",
      prep: ["로손·미니스톱 입금 마감 2/15 23:00"]
    },
    {
      id: "e3",
      kind: "open",
      short: "③ JAPAN MOBILE 선행 응모",
      start: "2027-02-10T13:00:00+09:00",
      end: "2027-02-15T23:59:00+09:00",
      startText: "2027-02-10(수) 13:00",
      endText: "2027-02-15(월) 23:59",
      prep: ["일본 모바일 회원만 대상 (해외 거주자는 보통 대상 아님)"]
    },
    {
      id: "e4sign",
      kind: "open",
      short: "④ GLOBAL/US 위버스 사전 신청",
      start: "2027-02-15T13:00:00+09:00",
      end: "2027-02-18T23:59:00+09:00",
      startText: "2027-02-15(월) 13:00",
      endText: "2027-02-18(목) 23:59",
      prep: [
        "위버스 앱에서 사전 신청 (이걸 안 하면 로손 응모 불가)",
        "GLOBAL/US 멤버십 2027-02-18 23:59 기준 유효해야 함"
      ]
    },
    {
      id: "e4entry",
      kind: "open",
      short: "④ GLOBAL/US 로손티켓 응모",
      start: "2027-02-25T13:00:00+09:00",
      end: "2027-02-28T23:59:00+09:00",
      startText: "2027-02-25(목) 13:00",
      endText: "2027-02-28(일) 23:59",
      prep: [
        "1공연 1인 1장 — 여러 날 응모하려면 날짜별로 따로",
        "해외 발급 카드로 결제 가능"
      ]
    },
    {
      id: "e3pay",
      kind: "pay",
      short: "③ 당첨 발표·입금",
      start: "2027-02-26T18:00:00+09:00",
      end: "2027-02-28T23:00:00+09:00",
      startText: "2027-02-26(금) 18:00",
      endText: "2027-02-28(일) 23:00",
      prep: ["로손·미니스톱 입금 마감 2/28 23:00"]
    },
    {
      id: "e4result",
      kind: "result",
      short: "④ GLOBAL/US 당첨 발표",
      start: "2027-03-04T18:00:00+09:00",
      end: { raw: "2027-04-28T23:59:00+09:00" },
      startText: "2027-03-04(목) 18:00",
      endText: "입금 마감은 로손티켓 안내 확인",
      prep: [
        "당첨 화면·메일 출력본 준비 (현장 티켓 발급에 필요)",
        "멤버십 유효기간이 공연일까지 남아 있는지 확인"
      ]
    }
  ];

  // 종료값이 객체로 들어온 항목 보정
  EVENTS.forEach(function (ev) {
    if (ev.end && typeof ev.end === "object") ev.end = ev.end.raw;
  });

  var SHOWS = [
    { at: "2027-03-27T17:00:00+09:00", name: "삿포로돔 1일차" },
    { at: "2027-03-28T16:00:00+09:00", name: "삿포로돔 2일차" },
    { at: "2027-04-08T18:00:00+09:00", name: "도쿄 1일차" },
    { at: "2027-04-10T18:00:00+09:00", name: "도쿄 2일차" },
    { at: "2027-04-11T18:00:00+09:00", name: "도쿄 3일차" },
    { at: "2027-04-24T18:00:00+09:00", name: "도쿄 4일차" },
    { at: "2027-04-25T18:00:00+09:00", name: "도쿄 5일차" },
    { at: "2027-04-27T18:00:00+09:00", name: "도쿄 6일차" },
    { at: "2027-04-28T16:00:00+09:00", name: "도쿄 7일차" }
  ];

  /* ---------- 1. 지금 해야 할 일 배너 ---------- */
  function renderAction() {
    var mainEl = document.getElementById("action-main");
    var detailEl = document.getElementById("action-detail");
    var prepEl = document.getElementById("action-prep");
    var stampEl = document.getElementById("action-stamp");
    if (!mainEl) return;

    if (stampEl) stampEl.textContent = todayText() + " 기준 자동 계산";

    // 진행 중인 기간 찾기
    var active = null;
    EVENTS.forEach(function (ev) {
      var s = d(ev.start).getTime();
      var e = d(ev.end).getTime();
      if (now.getTime() >= s && now.getTime() <= e) active = ev;
    });

    // 다음 일정 찾기 (시작이 아직 안 온 것 중 가장 가까운 것 + 종료가 가장 가까운 것)
    var candidates = [];
    EVENTS.forEach(function (ev) {
      if (d(ev.start).getTime() > now.getTime()) {
        candidates.push({ ev: ev, when: d(ev.start).getTime(), type: "start" });
      }
      if (typeof ev.end === "string" && d(ev.end).getTime() > now.getTime()) {
        candidates.push({ ev: ev, when: d(ev.end).getTime(), type: "end" });
      }
    });
    candidates.sort(function (a, b) { return a.when - b.when; });
    var next = candidates.length ? candidates[0] : null;

    var lastShow = d(SHOWS[SHOWS.length - 1].at);
    if (now.getTime() > lastShow.getTime() + 6 * 3600000) {
      mainEl.textContent = "전 일정이 모두 끝났습니다 🎉";
      detailEl.textContent = "다음 투어 소식은 BTS 공식 사이트에서 확인하세요.";
      if (prepEl) prepEl.hidden = true;
      return;
    }

    if (active) {
      var ev = active;
      var endAt = d(ev.end);
      var dd = document.createElement("span");
      dd.className = "dday" + (daysUntil(endAt) <= 1 ? " is-urgent" : " is-open");
      dd.textContent = remainText(endAt);

      mainEl.textContent = "지금 진행 중 · " + ev.short + " ";
      mainEl.appendChild(dd);
      detailEl.textContent = ev.startText + " ~ " + ev.endText;
      renderPrep(ev.prep);
      return;
    }

    if (next) {
      var nEv = next.ev;
      var target = new Date(next.when);
      var dd2 = document.createElement("span");
      dd2.className = "dday" + (daysUntil(target) <= 3 ? " is-urgent" : "");
      dd2.textContent = ddayText(target);

      if (next.type === "end") {
        mainEl.textContent = nEv.short + " 마감까지 ";
        mainEl.appendChild(dd2);
        detailEl.textContent = "마감 " + nEv.endText;
      } else {
        mainEl.textContent = nEv.short + (nEv.kind === "result" ? "까지 " : " 시작까지 ");
        mainEl.appendChild(dd2);
        detailEl.textContent = nEv.startText + " 시작 · 마감 " + nEv.endText;
      }
      renderPrep(nEv.prep);
      return;
    }

    mainEl.textContent = "공식 공지를 확인해 주세요";
    detailEl.textContent = "";
    if (prepEl) prepEl.hidden = true;
  }

  function renderPrep(items) {
    var prepEl = document.getElementById("action-prep");
    if (!prepEl) return;
    prepEl.innerHTML = "";
    if (!items || !items.length) { prepEl.hidden = true; return; }
    items.forEach(function (t) {
      var li = document.createElement("li");
      li.textContent = t;
      prepEl.appendChild(li);
    });
    prepEl.hidden = false;
  }

  /* ---------- 2. 타임라인 상태 표시 ---------- */
  function kstDate(dt) {
    try {
      return new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit"
      }).format(dt);
    } catch (e) { return dt.toDateString(); }
  }

  function renderTimeline() {
    var items = Array.prototype.slice.call(document.querySelectorAll("#tl .tl__item"));
    var nextMarked = false;
    var todayStr = kstDate(now);

    items.forEach(function (li) {
      var when = li.getAttribute("data-when");
      if (!when) return;
      var dt = d(when);
      var t = dt.getTime();
      li.classList.remove("is-past", "is-next", "is-today");

      if (kstDate(dt) === todayStr) {
        li.classList.add("is-today");
        return;
      }
      if (t < now.getTime()) {
        li.classList.add("is-past");
      } else if (!nextMarked) {
        li.classList.add("is-next");
        nextMarked = true;
      }
    });
  }

  /* ---------- 3. 내 조건 필터 ---------- */
  var state = { jpfc: false, cd: false, global: false };

  function renderCheck() {
    var cards = Array.prototype.slice.call(document.querySelectorAll(".way"));
    var resultEl = document.getElementById("check-result");
    var any = state.jpfc || state.cd || state.global;

    if (!any) {
      cards.forEach(function (c) { c.classList.remove("is-match", "is-dim"); });
      resultEl.innerHTML = "조건을 선택하면 결과가 여기에 표시됩니다.";
      return;
    }

    var eligible = [];
    if (state.jpfc && state.cd) eligible.push({ no: "①", name: "CD 구매자 선행", why: "JPFC + CD 구매 이력 완료" });
    if (state.jpfc) eligible.push({ no: "②", name: "JPFC 회원 선행", why: "CD 없이 응모 가능" });
    if (state.global) eligible.push({ no: "④", name: "GLOBAL/US 선행", why: "위버스 사전 신청 → 로손 응모" });

    var map = { "1": !!(state.jpfc && state.cd), "2": !!state.jpfc, "3": false, "4": !!state.global };

    cards.forEach(function (c) {
      var key = c.getAttribute("data-way");
      var ok = map[key];
      c.classList.toggle("is-match", !!ok);
      c.classList.toggle("is-dim", !ok);
    });

    var html = "";
    if (eligible.length) {
      html += "<b>지금 도전 가능한 선행 " + eligible.length + "가지</b> — 아래 카드가 보라색으로 표시됐어요.";
      html += '<span class="res-list">';
      eligible.forEach(function (e) {
        html += "<span>" + e.no + " " + e.name + "</span>";
      });
      html += "</span>";
    } else {
      html += "<b>아직 응모 가능한 선행이 없어요.</b> JPFC 유료 가입(①·②)이나 GLOBAL/US 멤버십(④) 중 하나가 필요합니다.";
    }

    if (state.cd && !state.jpfc) {
      html += '<span class="warn">⚠ CD만으로는 ①에 응모할 수 없습니다. JPFC 유료 회원이 함께 필요해요.</span>';
    }
    if (state.jpfc && !state.cd) {
      html += '<span class="warn">① CD 구매자 선행은 대상 CD 구매(주문번호)가 있어야 응모됩니다.</span>';
    }

    resultEl.innerHTML = html;
  }

  function bindCheck() {
    var chips = Array.prototype.slice.call(document.querySelectorAll(".chip[data-key]"));
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var key = chip.getAttribute("data-key");
        state[key] = !state[key];
        chip.setAttribute("aria-pressed", state[key] ? "true" : "false");
        renderCheck();
      });
    });

    var reset = document.getElementById("check-reset");
    if (reset) {
      reset.addEventListener("click", function () {
        state = { jpfc: false, cd: false, global: false };
        chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        renderCheck();
      });
    }
  }

  /* ---------- 4. FAQ ---------- */
  function bindFaq() {
    var list = document.getElementById("faq-list");
    if (!list) return;
    var items = Array.prototype.slice.call(list.querySelectorAll(".faq-item"));
    var search = document.getElementById("faq-search");
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".faq-tab"));
    var empty = document.getElementById("faq-empty");
    var cat = "all";

    // 아코디언
    items.forEach(function (item) {
      var btn = item.querySelector(".faq-q");
      if (!btn) return;
      btn.addEventListener("click", function () {
        var open = item.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    });

    function apply() {
      var q = (search && search.value ? search.value : "").trim().toLowerCase();
      var shown = 0;

      items.forEach(function (item) {
        var itemCat = item.getAttribute("data-cat") || "";
        var catOk = cat === "all" || itemCat === cat;
        var text = (item.textContent || "").toLowerCase();
        var textOk = !q || text.indexOf(q) !== -1;

        if (catOk && textOk) {
          item.hidden = false;
          shown++;
          // 검색 중이면 첫 결과를 자동으로 열어 답이 바로 보이게
          if (q && shown === 1 && !item.classList.contains("is-open")) {
            item.classList.add("is-open");
            var b = item.querySelector(".faq-q");
            if (b) b.setAttribute("aria-expanded", "true");
          }
        } else {
          item.hidden = true;
        }
      });

      if (empty) empty.hidden = shown !== 0;
    }

    if (search) {
      search.addEventListener("input", apply);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) {
          t.classList.remove("is-active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("is-active");
        tab.setAttribute("aria-selected", "true");
        cat = tab.getAttribute("data-cat") || "all";
        apply();
      });
    });
  }

  /* ---------- 5. 기타 ---------- */
  function init() {
    renderAction();
    renderTimeline();
    bindCheck();
    renderCheck();
    bindFaq();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* Giao diện ngân hàng câu hỏi: lọc, tìm kiếm, đánh dấu đã thuộc. Cần nạp js/questions.js trước. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
let known = new Set();
try { known = new Set(JSON.parse(localStorage.getItem("ktcs-known") || "[]")); } catch (e) {}
const saveKnown = () => { try { localStorage.setItem("ktcs-known", JSON.stringify([...known])); } catch (e) {} };
const state = { topics: new Set(), q: "", kind: "all", star: false, hideKnown: false, openAll: false };

const kindSel = $("#kind");
Object.entries(KINDS).forEach(([k, v]) => { const o = document.createElement("option"); o.value = k; o.textContent = v; kindSel.appendChild(o); });

for (const [key, [label, fam]] of Object.entries(TOPICS)) {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = label.split(" · ")[0]; b.title = label;
  b.setAttribute("aria-pressed", "false");
  b.addEventListener("click", () => {
    state.topics.has(key) ? state.topics.delete(key) : state.topics.add(key);
    b.setAttribute("aria-pressed", state.topics.has(key)); render();
  });
  $(fam === "p1" ? "#chips-p1" : "#chips-p2").appendChild(b);
}

function matches(x) {
  if (state.topics.size && !state.topics.has(x.t)) return false;
  if (state.kind !== "all" && x.k !== state.kind) return false;
  if (state.star && !x.star) return false;
  if (state.hideKnown && known.has(x.id)) return false;
  if (state.q) {
    const hay = (x.id + " " + x.q + " " + x.a.join(" ") + " " + (x.sg || "") + " " + (x.trap || "")).toLowerCase();
    if (!hay.includes(state.q)) return false;
  }
  return true;
}
function topicCount(key) {
  const all = QS.filter(x => x.t === key);
  return all.filter(x => known.has(x.id)).length + "/" + all.length + " đã thuộc";
}
function updateProgress() {
  const n = QS.filter(x => known.has(x.id)).length, total = QS.length;
  $("#pbar").style.width = (n / total * 100) + "%";
  $("#ptext").textContent = "Đã thuộc " + n + "/" + total + " câu";
  document.querySelectorAll(".topic[data-topic]").forEach(s => { s.querySelector("h3 small").textContent = topicCount(s.dataset.topic); });
}
function setKnown(id, on) {
  on ? known.add(id) : known.delete(id);
  saveKnown();
  /* Một câu có thể hiện ở cả ngân hàng câu hỏi và mục Ôn tập: đồng bộ dấu "Đã thuộc" ở mọi nơi */
  document.querySelectorAll('details.q[data-id="' + id + '"], .qi[data-id="' + id + '"]').forEach(d => {
    d.dataset.known = on ? "1" : "0"; d.querySelector(".known input").checked = on;
  });
  updateProgress();
  markOnTapDone();
}
function card(x, open) {
  const d = document.createElement("details"); d.className = "q"; d.dataset.id = x.id; d.dataset.known = known.has(x.id) ? "1" : "0";
  if (open) d.open = true;
  d.innerHTML =
    '<summary><span class="qid">' + x.id + '</span><span class="qtext">' + esc(x.q) +
    (x.star ? '<span class="star" title="Dễ ra thi">★</span>' : '') +
    '</span><span class="ltag">' + KINDS[x.k] + '</span></summary>' +
    '<div class="qbody"><ul>' + x.a.map(s => '<li>' + esc(s) + '</li>').join("") + '</ul>' +
    (x.sg ? '<p class="sg"><b>Gợi ý:</b> ' + esc(x.sg) + '</p>' : '') +
    (x.trap ? '<p class="trap"><b>Bẫy:</b> ' + esc(x.trap) + '</p>' : '') +
    '<label class="known"><input type="checkbox"' + (known.has(x.id) ? ' checked' : '') + '> Đã thuộc</label></div>';
  d.querySelector(".known input").addEventListener("change", e => setKnown(x.id, e.target.checked));
  return d;
}
function render() {
  const bank = $("#bank"); bank.innerHTML = "";
  const shown = QS.filter(matches);
  $("#count").textContent = shown.length + " câu";
  if (!shown.length) { bank.innerHTML = '<p class="empty">Không có câu nào khớp bộ lọc. Hãy bỏ bớt điều kiện lọc.</p>'; updateProgress(); return; }
  for (const key of Object.keys(TOPICS)) {
    const items = shown.filter(x => x.t === key);
    if (!items.length) continue;
    const sec = document.createElement("div"); sec.className = "topic"; sec.dataset.topic = key;
    sec.innerHTML = '<h3>' + esc(TOPICS[key][0]) + '<small></small></h3>';
    for (const x of items) sec.appendChild(card(x, state.openAll));
    bank.appendChild(sec);
  }
  updateProgress();
}
/* ---------- Mục "Ôn tập" (js/on-tap.js): mỗi ý trên slide là một dòng, bấm vào mở nội dung tại chỗ ---------- */
function inline(x) {
  const d = document.createElement("div"); d.className = "qi"; d.dataset.id = x.id;
  d.innerHTML =
    '<p class="qq"><span class="qid">' + x.id + '</span> ' + esc(x.q) + '</p>' +
    '<ul>' + x.a.map(s => '<li>' + esc(s) + '</li>').join("") + '</ul>' +
    (x.sg ? '<p class="sg"><b>Gợi ý:</b> ' + esc(x.sg) + '</p>' : '') +
    (x.trap ? '<p class="trap"><b>Bẫy:</b> ' + esc(x.trap) + '</p>' : '') +
    '<label class="known"><input type="checkbox"' + (known.has(x.id) ? ' checked' : '') + '> Đã thuộc</label>';
  d.querySelector(".known input").addEventListener("change", e => setKnown(x.id, e.target.checked));
  return d;
}
function markOnTapDone() {
  document.querySelectorAll("details.oti[data-ids]").forEach(d => {
    d.dataset.done = d.dataset.ids.split(",").every(id => known.has(id)) ? "1" : "0";
  });
}
const bullets = a => '<ul>' + a.map(s => '<li>' + esc(s) + '</li>').join("") + '</ul>';
function otItem(it) {
  const d = document.createElement("details"); d.className = "oti";
  if (it.ids) d.dataset.ids = it.ids.join(",");
  const chip = it.add ? '<span class="st add">Bổ sung</span>' : it.ch ? '<span class="st ok">Có trong Chương ' + it.ch + '</span>' : '';
  d.innerHTML = '<summary><span class="ot">' + esc(it.t) + '</span>' + chip + '</summary>';
  const body = document.createElement("div"); body.className = "otbody";
  if (it.html) body.insertAdjacentHTML("beforeend", it.html);
  if (it.a) body.insertAdjacentHTML("beforeend", bullets(it.a));
  (it.ids || []).forEach(id => { const x = QS.find(y => y.id === id); if (x) body.appendChild(inline(x)); });
  if (it.ch) body.insertAdjacentHTML("beforeend", '<a class="golink" href="#chuong-' + it.ch + '">Học kỹ ở Chương ' + it.ch + ' →</a>');
  d.appendChild(body);
  return d;
}
function otSituation(s, n) {
  const d = document.createElement("details"); d.className = "oti th";
  d.innerHTML = '<summary><span class="ot">' + n + '. ' + esc(s.q) + '</span></summary>' +
    '<div class="otbody"><p class="muted"><b>Dàn ý gợi ý</b> (sổ tay soạn để luyện, không phải đáp án của GV)</p>' + bullets(s.a) +
    (s.sg ? '<p class="sg"><b>Liên hệ:</b> ' + esc(s.sg) + '</p>' : '') +
    (s.trap ? '<p class="trap"><b>Lưu ý:</b> ' + esc(s.trap) + '</p>' : '') + '</div>';
  return d;
}
function otChapter(c, withHeads) {
  const box = document.createElement("div"); box.className = "otch";
  box.insertAdjacentHTML("beforeend", "<h4>" + esc(c.title) + ":</h4>");
  if (withHeads) box.insertAdjacentHTML("beforeend", "<h5>Lý thuyết</h5>");
  for (const it of c.ly) {
    if (it.group) {
      const g = document.createElement("div"); g.className = "otgroup";
      g.innerHTML = "<p>" + esc(it.group) + "</p>";
      const sub = document.createElement("div"); sub.className = "otsub";
      it.items.forEach(x => sub.appendChild(otItem(x)));
      g.appendChild(sub); box.appendChild(g);
    } else box.appendChild(otItem(it));
  }
  if (c.th && c.th.length) {
    box.insertAdjacentHTML("beforeend", "<h5>Tình huống</h5>");
    c.th.forEach((s, i) => box.appendChild(otSituation(s, i + 1)));
  }
  return box;
}
const otBody = $("#on-tap-body");
if (otBody && typeof ON_TAP !== "undefined") {
  otBody.insertAdjacentHTML("beforeend",
    '<div class="otde"><span class="eyebrow">Ôn tập</span><p>Cơ cấu điểm: ' + esc(ON_TAP_DE.diem) + '</p>' +
    ON_TAP_DE.dang.map((x, i) => '<p>Dạng ' + (i + 1) + ': ' + esc(x) + '</p>').join("") + '</div>');
  const p1 = document.createElement("div"); p1.className = "otpart";
  p1.innerHTML = "<h3>Ôn tập chương 1, 2, 3</h3>";
  ON_TAP.filter(c => !c.th).forEach(c => p1.appendChild(otChapter(c, false)));
  otBody.appendChild(p1);
  const p2 = document.createElement("div"); p2.className = "otpart";
  p2.innerHTML = "<h3>Ôn tập chương 4, 5, 6</h3>";
  ON_TAP.filter(c => c.th).forEach(c => p2.appendChild(otChapter(c, true)));
  otBody.appendChild(p2);
  markOnTapDone();
  const tog = $("#ot-toggle");
  tog.addEventListener("click", () => {
    const open = tog.textContent === "Mở hết";
    otBody.querySelectorAll("details.oti").forEach(d => { d.open = open; });
    tog.textContent = open ? "Thu gọn" : "Mở hết";
  });
}

$("#q").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });
kindSel.addEventListener("change", e => { state.kind = e.target.value; render(); });
$("#onlyStar").addEventListener("change", e => { state.star = e.target.checked; render(); });
$("#hideKnown").addEventListener("change", e => { state.hideKnown = e.target.checked; render(); });
$("#openAll").addEventListener("change", e => { state.openAll = e.target.checked; render(); });
render();
}

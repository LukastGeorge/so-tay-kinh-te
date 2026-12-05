/* Giao diện ngân hàng câu hỏi: lọc, tìm kiếm, đánh dấu đã thuộc. Cần nạp js/questions.js trước. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
let known = new Set();
try { known = new Set(JSON.parse(localStorage.getItem("ktcs-known") || "[]")); } catch (e) {}
const saveKnown = () => { try { localStorage.setItem("ktcs-known", JSON.stringify([...known])); } catch (e) {} };
const state = { topics: new Set(), q: "", kind: "all", star: false, gv: false, hideKnown: false, openAll: false };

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
  if (state.gv && !x.gv) return false;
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
/* Một câu hỏi có thể hiện ở cả mục "Yêu cầu GV" và ngân hàng câu hỏi: đồng bộ dấu "Đã thuộc" ở mọi nơi */
function setKnown(id, on) {
  on ? known.add(id) : known.delete(id);
  saveKnown();
  document.querySelectorAll('details.q[data-id="' + id + '"]').forEach(d => {
    d.dataset.known = on ? "1" : "0"; d.querySelector(".known input").checked = on;
  });
  updateProgress();
}
function card(x, open) {
  const d = document.createElement("details"); d.className = "q"; d.dataset.id = x.id; d.dataset.known = known.has(x.id) ? "1" : "0";
  if (open) d.open = true;
  d.innerHTML =
    '<summary><span class="qid">' + x.id + '</span><span class="qtext">' + esc(x.q) +
    (x.star ? '<span class="star" title="Dễ ra thi">★</span>' : '') +
    (x.gv ? '<span class="gvtag" title="Nằm trong danh sách ôn tập GV yêu cầu">GV</span>' : '') +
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
/* Tình huống GV: hiện ngay trong mục "Yêu cầu GV" */
const gvBox = $("#gv-th");
if (gvBox) GV_TH.forEach(id => { const x = QS.find(y => y.id === id); if (x) gvBox.appendChild(card(x, false)); });
const gvBtn = $("#gv-filter");
if (gvBtn) gvBtn.addEventListener("click", () => { const c = $("#onlyGV"); c.checked = true; state.gv = true; render(); });

$("#q").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });
kindSel.addEventListener("change", e => { state.kind = e.target.value; render(); });
$("#onlyStar").addEventListener("change", e => { state.star = e.target.checked; render(); });
$("#onlyGV").addEventListener("change", e => { state.gv = e.target.checked; render(); });
$("#hideKnown").addEventListener("change", e => { state.hideKnown = e.target.checked; render(); });
$("#openAll").addEventListener("change", e => { state.openAll = e.target.checked; render(); });
render();
}

"use strict";
const $ = id => document.getElementById(id);
const tool = document.body.dataset.tool;
const C = JSON.parse($("copy").textContent);
const table = $("results"), report = $("report"), notice = $("notice"), headline = $("counts");
let result = [];
function describe(group) {
  return group.map(i => (i.name || C.emptyName) + " (" + i.position + ")").join(" / ");
}
function csvRows() {
  if (tool === "headers") return [["status", "left_header", "right_header", "left_positions", "right_positions"],
    ...result.map(r => [r.status, r.left.map(x => x.name).join(" / "), r.right.map(x => x.name).join(" / "),
      r.left.map(x => x.position).join(" / "), r.right.map(x => x.position).join(" / ")])];
  return [["task", "owner_role", "offset_calendar_days", "due_date", "timing"],
    ...result.map(r => [r.task, r.owner, r.offset, r.deadline, r.timing])];
}
function download(content, name, media) {
  const anchor = document.createElement("a");
  const object = URL.createObjectURL(new Blob([content], { type: media }));
  anchor.href = object;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(object), 1000);
}
function edit() {
  result = [];
  report.hidden = true;
  $("export").disabled = true;
  if ($("markdown")) $("markdown").disabled = true;
  notice.textContent = "";
}
function render() {
  const entries = result.map(r => tool === "headers"
    ? [C.states[r.status], describe(r.left) || "—", describe(r.right) || "—"]
    : [r.task, r.owner, r.deadline, C.states[r.timing]]);
  const counts = {};
  for (const text of entries.map(row => row[tool === "headers" ? 0 : 3])) counts[text] = (counts[text] || 0) + 1;
  headline.textContent = Object.entries(counts).map(([label,n]) => label + " " + n).join(" · ");
  table.replaceChildren(...entries.map(row => {
    const tr = document.createElement("tr");
    for (const value of row) {
      const td = document.createElement("td");
      td.textContent = value;
      tr.append(td);
    }
    return tr;
  }));
  report.hidden = false;
  $("export").disabled = false;
  if ($("markdown")) $("markdown").disabled = false;
}
function run() {
  edit();
  try {
    result = tool === "headers" ? compareHeaders($("left").value, $("right").value)
      : checklist($("start").value, $("review").value, $("tasks").value);
    render();
  } catch (error) {
    notice.textContent = C.errors[error.message] || C.errors.limit;
  }
}
$("run").addEventListener("click", run);
$("sample").addEventListener("click", () => {
  if (tool === "headers") {
    $("left").value = C.sample[0];
    $("right").value = C.sample[1];
  } else {
    $("start").value = "2026-12-07";
    $("review").value = "2026-12-07";
    $("tasks").value = C.sample.join("\n");
  }
  run();
});
for (const field of document.querySelectorAll("textarea,input")) field.addEventListener("input", edit);
$("export").addEventListener("click", () => {
  if (result.length) download(csv(csvRows()), tool === "headers" ? "header-comparison.csv" : "onboarding-checklist.csv", "text/csv;charset=utf-8");
});
if ($("markdown")) $("markdown").addEventListener("click", () => {
  if (!result.length) return;
  const safeMd = text => text.replace(/[\\|*_\[\]\x60<>!]/gu, "\\$&");
  const text = result.map(r => "- [ ] " + safeMd(r.task) + " — " + safeMd(r.owner) + " — " + r.deadline).join("\n");
  download("# " + C.title + "\n\n" + text + "\n", "onboarding-checklist.md", "text/plain;charset=utf-8");
});

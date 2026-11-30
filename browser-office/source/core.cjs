"use strict";
function oneRow(text, maximum = 128) {
  const line = String(text).replace(/^\uFEFF/u, "").replace(/\r?\n$/u, "");
  if (!line.trim()) throw new Error("empty");
  if (/[\r\n\u0000-\u0008\u000b-\u001f\u007f]/u.test(line) || line.length > 16384) throw new Error("row");
  let quoted = false, tabs = 0;
  for (const c of line) {
    if (c === '"') quoted = !quoted;
    if (!quoted && c === "\t") tabs += 1;
  }
  const delimiter = tabs ? "\t" : ",";
  const cells = [];
  let textCell = "", state = "start";
  for (const c of line) {
    if (state === "quoted") {
      if (c === '"') state = "closed";
      else textCell += c;
    } else if (state === "closed" && c === '"') {
      textCell += '"';
      state = "quoted";
    } else if (c === delimiter) {
      cells.push(textCell.trim());
      textCell = "";
      state = "start";
    } else if (state === "closed") {
      throw new Error("quote");
    } else if (c === '"') {
      if (state !== "start") throw new Error("quote");
      state = "quoted";
    } else {
      textCell += c;
      state = "plain";
    }
  }
  if (state === "quoted") throw new Error("quote");
  cells.push(textCell.trim());
  if (cells.length > maximum || cells.some(c => c.length > 160)) throw new Error("limit");
  return cells;
}
function indexed(headers) {
  const result = new Map();
  headers.forEach((name, index) => {
    const key = name ? "key:" + name.normalize("NFKC").toLowerCase().replace(/\s+/gu, " ").trim()
      : "blank:" + index;
    if (!result.has(key)) result.set(key, []);
    result.get(key).push({ name, position: index + 1 });
  });
  return result;
}
function compareHeaders(left, right) {
  const a = indexed(oneRow(left)), b = indexed(oneRow(right));
  const keys = new Set([...a.keys(), ...b.keys()]);
  return [...keys].map(key => {
    const x = a.get(key) || [], y = b.get(key) || [];
    const status = key.startsWith("blank:") ? "blank"
      : x.length > 1 || y.length > 1 ? "duplicate"
      : x.length && y.length ? "matched" : x.length ? "left" : "right";
    return { status, left: x, right: y };
  });
}
function isoDay(text) {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(text) || text < "1900-01-01" || text > "2099-12-31") {
    throw new Error("date");
  }
  const day = new Date(text + "T00:00:00Z");
  if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== text) throw new Error("date");
  return day;
}
function checklist(start, review, taskLines) {
  const origin = isoDay(start);
  isoDay(review);
  if (String(taskLines).length > 18000) throw new Error("limit");
  const lines = String(taskLines).split(/\r?\n/u).filter(line => line.trim());
  if (!lines.length || lines.length > 60) throw new Error("tasks");
  return lines.map((line, sequence) => {
    const row = oneRow(line, 3);
    if (row.length !== 3 || !row[0] || !row[1] || !/^-?\d{1,3}$/u.test(row[2])) throw new Error("taskRow");
    const offset = Number(row[2]);
    if (offset < -30 || offset > 180) throw new Error("offset");
    const due = new Date(origin);
    due.setUTCDate(due.getUTCDate() + offset);
    const deadline = due.toISOString().slice(0, 10);
    const timing = deadline < review ? "earlier" : deadline === review ? "today" : "later";
    return { task: row[0], owner: row[1], offset, deadline, timing, sequence };
  }).sort((x,y) => x.deadline.localeCompare(y.deadline) || x.sequence - y.sequence);
}
function csv(records) {
  return "\uFEFF" + records.map(row => row.map(value => {
    let s = String(value ?? "");
    if (typeof value === "string" && /^[\s\uFEFF]*[=+\-@]/u.test(s)) s = "'" + s;
    return '"' + s.replace(/"/gu, '""') + '"';
  }).join(",")).join("\r\n") + "\r\n";
}
if (typeof module === "object") module.exports = { oneRow, compareHeaders, checklist, csv };

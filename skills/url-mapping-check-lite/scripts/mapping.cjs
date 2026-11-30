/* Original, offline URL-mapping checks shared by the CLI and browser edition. */
(function (root) {
  "use strict";
  const maxBytes = 1024 * 1024;
  const maxRows = 2000;
  const secretKey = /(?:token|secret|password|passwd|credential|signature|session|api[_-]?key|authorization|x-amz-|x-goog-)/i;
  const rules = {
    MISSING_OLD: ["旧网址为空", "补上旧网址。"],
    MISSING_NEW: ["新网址为空", "确认目标后补齐新网址。"],
    INVALID_OLD: ["旧网址格式有误", "使用完整的 http 或 https 地址。"],
    INVALID_NEW: ["新网址格式有误", "使用完整的 http 或 https 地址。"],
    PRIVATE_OLD: ["旧网址含敏感字段", "移除用户信息或签名参数，再核对。"],
    PRIVATE_NEW: ["新网址含敏感字段", "移除用户信息或签名参数，再核对。"],
    SELF_MAP: ["旧新网址相同", "核对这行是否需要迁移。"],
    DUPLICATE_OLD: ["旧网址重复", "保留一条经确认的映射。"],
    CONFLICTING_TARGET: ["同一旧址有多个目标", "请负责人确认唯一去向。"],
    MERGE_REVIEW: ["多个旧址指向同一目标", "核对是否为有意的页面合并。"]
  };
  function csvRows(text, delimiter) {
    const rows = [];
    let row = [], field = "", quoted = false, closed = false;
    function finish() {
      row.push(field);
      if (row.length > 32) throw Error("每行最多 32 列。");
      field = ""; closed = false;
    }
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i++; }
          else { quoted = false; closed = true; }
        } else field += c;
      } else if (c === delimiter) {
        finish();
      } else if (c === "\r" || c === "\n") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        finish(); rows.push(row); row = [];
        if (rows.length > 10000) throw Error("空白行过多，请精简文件。");
      } else if (closed || (c === '"' && field !== "")) {
        throw Error("CSV 引号或分隔符有误。");
      } else if (c === '"') {
        quoted = true;
      } else {
        field += c;
      }
    }
    if (quoted) throw Error("CSV 引号没有闭合。");
    if (row.length || field || closed) { finish(); rows.push(row); }
    return rows;
  }
  function normalizeHeader(v) {
    return v.trim().toLowerCase().normalize("NFKC").replace(/[\s_-]/g, "");
  }
  const aliases = {
    old: new Set(["旧网址","旧地址","旧url","原网址","oldurl","sourceurl","from"]),
    next: new Set(["新网址","新地址","新url","目标网址","预期新网址","newurl","targeturl","to"])
  };
  function getTable(raw) {
    if (typeof raw !== "string" || !raw.trim()) throw Error("请粘贴带表头的 CSV。");
    if (new TextEncoder().encode(raw).length > maxBytes) throw Error("CSV 超过 1 MiB。");
    const text = raw.replace(/^\uFEFF/, "");
    const head = text.split(/[\r\n]/, 1)[0];
    let chosen = null;
    for (const sep of [",", "\t", ";"]) {
      // The header can contain quoted field names; only data records may span lines.
      let list;
      try { list = csvRows(head, sep)[0] || []; } catch { continue; }
      const headers = list.map(normalizeHeader);
      const oi = [], ni = [];
      headers.forEach((v, i) => { if (aliases.old.has(v)) oi.push(i); if (aliases.next.has(v)) ni.push(i); });
      if (oi.length > 1 || ni.length > 1) throw Error("旧网址或新网址表头重复。");
      if (oi.length === 1 && ni.length === 1) { chosen = [sep, oi[0], ni[0], headers.length]; break; }
    }
    if (!chosen) throw Error("需要“旧网址、新网址”或“Old URL,New URL”两栏表头。");
    const [sep, old, next, width] = chosen;
    const records = csvRows(text, sep).slice(1);
    const result = [];
    records.forEach((r, i) => {
      if (r.length === 1 && !r[0].trim()) return;
      if (r.length !== width) throw Error("第 " + (i + 2) + " 条 CSV 记录的列数与表头不符。");
      if (result.length >= maxRows) throw Error("每次最多 2,000 条映射。");
      result.push([i + 2, r[old], r[next]]);
    });
    if (!result.length) throw Error("只有表头；请至少加入一条映射。");
    return result;
  }
  function address(raw, side) {
    const v = raw.trim();
    if (!v) return { value: "", key: null, issue: "MISSING_" + side };
    if (v.length > 4096 || /[<>"|]/.test(v) || /%(?![0-9a-f]{2})/i.test(v) || /[\s\\\u0000-\u001f\u007f]/.test(v) || !/^https?:\/\//i.test(v))
      return { value: "（格式无效）", key: null, issue: "INVALID_" + side };
    try {
      const u = new URL(v);
      const authority = v.match(/^https?:\/\/([^/?#]*)/i)[1];
      if (!authority || !u.hostname) throw Error();
      const fragmentParams = new URLSearchParams(u.hash.slice(1).replace(/^.*?\?/, ""));
      if (authority.includes("@") || [...u.searchParams.keys(), ...fragmentParams.keys()].some(k => secretKey.test(k)))
        return { value: "（已隐藏）", key: null, issue: "PRIVATE_" + side };
      // Keep the submitted path, query, and fragment literal. Do not assume a server's routing rules.
      const tail = v.slice(v.indexOf(authority, v.indexOf("//") + 2) + authority.length);
      const key = u.protocol.toLowerCase() + "//" + u.host.toLowerCase() + (tail.startsWith("/") ? tail : "/" + tail);
      return { value: v, key, issue: null };
    } catch { return { value: "（格式无效）", key: null, issue: "INVALID_" + side }; }
  }
  function group(rows, field) {
    const map = new Map();
    for (const row of rows) {
      const key = row[field].key;
      if (!key) continue;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(row);
    }
    return map;
  }
  function analyze(text) {
    const rows = getTable(text).map(([line, old, next]) => {
      const a = address(old, "OLD"), b = address(next, "NEW");
      return { line, a, b, flags: [a.issue,b.issue].filter(Boolean) };
    });
    for (const r of rows) if (r.a.key && r.a.key === r.b.key) r.flags.push("SELF_MAP");
    for (const list of group(rows, "a").values()) {
      if (list.length < 2) continue;
      const targets = new Set(list.map(r => r.b.key).filter(Boolean));
      for (const r of list) r.flags.push(targets.size > 1 ? "CONFLICTING_TARGET" : "DUPLICATE_OLD");
    }
    for (const list of group(rows, "b").values()) {
      const sources = new Set(list.map(r => r.a.key).filter(Boolean));
      if (sources.size > 1) for (const r of list) if (r.a.key) r.flags.push("MERGE_REVIEW");
    }
    const counts = { total: rows.length, fix: 0, review: 0, clear: 0 };
    const records = rows.map(r => {
      const status = r.flags.some(f => f !== "MERGE_REVIEW") ? "FIX" : r.flags.length ? "REVIEW" : "CLEAR";
      counts[{FIX:"fix",REVIEW:"review",CLEAR:"clear"}[status]]++;
      return { record: r.line, old_url: r.a.value, new_url: r.b.value, status, issues: r.flags };
    });
    return { version: "1.0.0", counts, records };
  }
  function csv(report) {
    const escape = s => '"' + String(s).replace(/"/g, '""') + '"';
    const rows = [["CSV记录","旧网址","新网址","状态","问题码","复核动作"]];
    for (const r of report.records) rows.push([r.record,r.old_url,r.new_url,r.status,r.issues.join(" | "),r.issues.map(k => rules[k][1]).join(" ")]);
    return "\uFEFF" + rows.map(r => r.map(escape).join(",")).join("\r\n") + "\r\n";
  }
  const api = Object.freeze({ analyze, csv, rules });
  if (typeof module === "object" && module.exports) module.exports = api; else root.MapAuditLite = api;
})(globalThis);


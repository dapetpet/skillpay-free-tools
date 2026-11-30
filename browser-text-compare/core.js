
function count(items) {
  const result = new Map();
  for (const item of items) result.set(item, (result.get(item) || 0) + 1);
  return result;
}
function compareLists(before, after, ignoreCase = false) {
  const keys = text => text.split(/\r\n|\n|\r/).map(item => item.trim()).filter(Boolean)
    .map(item => ignoreCase ? item.toLowerCase() : item);
  const a = count(keys(before));
  const b = count(keys(after));
  return Array.from(new Set([...a.keys(), ...b.keys()]), key => {
    const oldCount = a.get(key) || 0;
    const newCount = b.get(key) || 0;
    return [key, oldCount, newCount, newCount - oldCount];
  }).filter(row => row[3] !== 0);
}
function readCsv(raw) {
  const input = raw.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [], field = '', state = 'start', line = 1, rowLine = 1;
  const endField = () => { row.push(field); field = ''; state = 'start'; };
  const endRow = () => { endField(); rows.push({line: rowLine, values: row}); row = []; };
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const newline = ch === '\n' || ch === '\r';
    if (state === 'quoted') {
      if (ch === '"' && input[i+1] === '"') { field += '"'; i++; continue; }
      if (ch === '"') { state = 'closed'; continue; }
      if (newline) {
        if (ch === '\r' && input[i+1] === '\n') i++;
        field += '\n'; line++; continue;
      }
      field += ch;
      continue;
    }
    if (ch === ',') { endField(); continue; }
    if (newline) {
      endRow();
      if (ch === '\r' && input[i+1] === '\n') i++;
      line++; rowLine = line; continue;
    }
    if (state === 'closed') throw new Error('syntax:' + line);
    if (ch === '"') {
      if (state !== 'start') throw new Error('syntax:' + line);
      state = 'quoted'; continue;
    }
    field += ch; state = 'plain';
  }
  if (state === 'quoted') throw new Error('syntax:' + line);
  if (row.length || field || state !== 'start') endRow();
  return rows;
}
function duplicateRows(raw, headers, ignoreCase = false) {
  const rows = readCsv(raw).filter(row => row.values.length > 1 || row.values[0].trim() !== '');
  if (rows.length < 2) throw new Error('data');
  const names = rows.shift().values.map(v => v.trim());
  if (new Set(names).size !== names.length || names.some(name => !name)) throw new Error('header');
  const indices = headers.map(name => names.indexOf(name));
  if (!indices.length || new Set(indices).size !== indices.length || indices.includes(-1)) throw new Error('key');
  const groups = new Map();
  const incomplete = [];
  for (const {line, values} of rows) {
    if (values.length !== names.length) throw new Error('width:' + line);
    const parts = indices.map(i => values[i].trim()).map(v => ignoreCase ? v.toLowerCase() : v);
    if (parts.some(value => value === '')) { incomplete.push(line); continue; }
    const key = JSON.stringify(parts);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(line);
  }
  const duplicates = [];
  for (const [key, lines] of groups) {
    if (lines.length > 1) duplicates.push([...JSON.parse(key), lines.length, lines.join(' / ')]);
  }
  return {duplicates, incomplete};
}
function csvSafe(value) {
  const raw = String(value);
  const sanitized = typeof value === 'string' && (/^[\s\uFEFF]*[=+\-@]/.test(raw) || /^[\t\r\n]/.test(raw)) ? "'" + raw : raw;
  return '"' + sanitized.replaceAll('"', '""') + '"';
}
if (typeof module !== 'undefined') module.exports = {compareLists, readCsv, duplicateRows, csvSafe};


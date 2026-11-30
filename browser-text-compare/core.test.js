
const assert = require('node:assert/strict');
const test = require('node:test');
const {compareLists,readCsv,duplicateRows,csvSafe} = require('./core');
test('quantity deltas and leading zeros', () => {
  assert.deepEqual(compareLists('A-10\r\nA-20\r\nA-20\n01','A-10\nA-20\nA-30\n1'),[
    ['A-20',2,1,-1],['01',1,0,-1],['A-30',0,1,1],['1',0,1,1]
  ]);
});
test('empty, stable and case fold',()=>{
  assert.deepEqual(compareLists(' Alice\r\n\nBC ', 'ALICE\rBC',true),[]);
  assert.deepEqual(compareLists(' ','\n'),[]);
  assert.deepEqual(compareLists('__proto__',''),[['__proto__',1,0,-1]]);
});
test('quoted CSV line positions and escaped quotes',()=>{
  assert.deepEqual(readCsv('\uFEFFa,b\r\n"Hi,\r\nx","two ""words"""\r\nz,y'),[
    {line:1,values:['a','b']},{line:2,values:['Hi,\nx','two "words"']},{line:4,values:['z','y']}
  ]);
});
test('final empty quoted field and trailing delimiter',()=>{
  assert.deepEqual(readCsv('""'),[{line:1,values:['']}]);
  assert.deepEqual(readCsv('a,'),[{line:1,values:['a','']}]);
});
test('composite keys, leading zeros, empty',()=>{
  assert.deepEqual(duplicateRows('id,sku,note\r\n01,A,foo\r\n01,a,"hey\nthere"\r\n1,A,x\r\n01,,x',['id','sku'],true),
    {duplicates:[['01','a',2,'2 / 3']], incomplete:[6]});
});
test('key tuples cannot collide',()=>{
  assert.deepEqual(duplicateRows('a,b\n"x,b",y\nx,"b,y"',['a','b']),{duplicates:[],incomplete:[]});
});
test('reject unsafe sheet structure or keys',()=>{
  assert.throws(()=>duplicateRows('id,id\n1,2',['id']),/header/);
  assert.throws(()=>duplicateRows('id,n\n1,2',['other']),/key/);
  assert.throws(()=>duplicateRows('id,n\n1,2',['id','id']),/key/);
  assert.throws(()=>duplicateRows('id,n\n1',['id']),/width:2/);
  assert.throws(()=>readCsv('id\n"1'),/syntax:2/);
  assert.throws(()=>readCsv('id\n"1" bad'),/syntax:2/);
});
test('CSV downloads neutralize text formulas and preserve signed numeric deltas',()=>{
  assert.equal(csvSafe('=2+2'),'"\'=2+2"');
  assert.equal(csvSafe('   @SUM(1)'),'"\'   @SUM(1)"');
  assert.equal(csvSafe(-1),'"-1"');
  assert.equal(csvSafe('a"b'),'"a""b"');
});


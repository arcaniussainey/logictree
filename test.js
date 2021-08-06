var assert = require('assert');
var parser = new (require('./Parser.js').Parser)();
var table = require('./Table.js').truth_table;
assert.strictEqual(parser.parse('1|0&0').getValue({}), true);
assert.strictEqual(parser.parse('(1|0)&0').getValue({}), false);
assert.strictEqual(parser.parse('!!a').getValue({a:true}), true);
assert.strictEqual(parser.parse('1^1^1').getValue({}), true);
assert.deepStrictEqual(table(parser.parse('a^b')).map(r=>r.val), [false,true,true,false]);
assert.strictEqual(table(parser.parse('1'))[0].val, true);
for (var str of ['','a&','(a','a)','a b']){assert.throws(()=>parser.parse(str))}

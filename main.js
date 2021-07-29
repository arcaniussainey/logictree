const exp = require('./Expression.js');

var x = new exp.Expression('|',
    new exp.Expression('&', 'a', 'b'),
    new exp.Expression('!', 'c'));

// eventually we want to produce this object from the string itself.
var env = {a: true, b: false, c: false};
console.log(x.getValue(env));
env.c = true;
console.log(x.getValue(env));

var parser = new (require('./Parser.js').Parser)();
console.log(parser.parse('(a & b) | !c').getValue(env));
console.log(parser.parse('1 | 0 & 0').getValue({})); // should be true

console.log(require('./Table.js').truth_table(parser.parse('a ^ b')));

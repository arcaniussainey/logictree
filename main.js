const exp = require('./Expression.js');

var x = new exp.Expression('|',
    new exp.Expression('&', 'a', 'b'),
    new exp.Expression('!', 'c'));

// eventually we want to produce this object from the string itself.
var env = {a: true, b: false, c: false};
console.log(x.getValue(env));
env.c = true;
console.log(x.getValue(env));

var Expression = require('./Expression.js').Expression;

function get_vars(o, refs){
    if (o instanceof Expression){
        get_vars(o.a, refs);
        get_vars(o.b, refs);
    } else if (typeof o === 'string' && refs.indexOf(o) === -1){refs.push(o)}
}

function truth_table(o){
    var refs = [];
    get_vars(o, refs);
    if (refs.length > 16){throw new RangeError("Too many variables")}
    var rows = [];
    // our row index is itself a representation of the values of all our vars
    for (var i=0; i<(1 << refs.length); i++){
        var env = Object.create(null);
        for (var j=0; j<refs.length; j++){
            env[refs[j]] = (i & (1 << j)) !== 0;
        }
        rows.push({env: env, val: o instanceof Expression ? o.getValue(env) : typeof o === 'boolean' ? o : env[o]});
    }
    return rows;
}
module.exports = {truth_table};

var Expression = require('./Expression.js').Expression;

class Parser{
    parse(str){
        this.str = str.replace(/\s/g, '');
        this.ptr = 0;
        var ret = this._expr(0);
        if (this.ptr != this.str.length){throw new SyntaxError("Unexpected char at " + this.ptr)}
        return ret;
    }

    _literal(){
        var c = this.str[this.ptr++];
        if (c === '!'){return new Expression('!', this._literal())}
        if (c === '('){
            var ret = this._expr(0);
            if (this.str[this.ptr++] !== ')'){throw new SyntaxError("Expected )")}
            return ret;
        }
        if (c === '1' || c === '0'){return c === '1'}
        if (c == null || !/[a-z]/i.test(c)){throw new SyntaxError("Expected variable")}
        return c;
    }

    /*
        Given a | b & c, b & c must become an operand of | rather than
        the other way around. So when getting the right hand operand
        we allow it to consume operators of greater precedence only.
        Equal precedence operators will be handled by our own call.
    */
    _expr(min){
        var prec = {'|': 1, '^': 2, '&': 3};
        var a = this._literal();
        while (this.ptr < this.str.length){
            var op = this.str[this.ptr];
            if (op === ')'){break}
            if (prec[op] == null){throw new SyntaxError("Invalid operator")}
            if (prec[op] < min){break}
            this.ptr++;
            a = new Expression(op, a, this._expr(prec[op]+1));
        }
        return a;
    }
}
module.exports = {Parser};

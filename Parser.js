var Expression = require('./Expression.js').Expression;

class Parser{
    parse(str){
        this.str = str.replace(/\s/g, '');
        this.ptr = 0;
        var ret = this._expr();
        if (this.ptr != this.str.length){throw new SyntaxError("Unexpected char at " + this.ptr)}
        return ret;
    }

    _literal(){
        var c = this.str[this.ptr++];
        if (c === '!'){return new Expression('!', this._literal())}
        if (c === '('){
            var ret = this._expr();
            if (this.str[this.ptr++] !== ')'){throw new SyntaxError("Expected )")}
            return ret;
        }
        if (c === '1' || c === '0'){return c === '1'}
        if (c == null || !/[a-z]/i.test(c)){throw new SyntaxError("Expected variable")}
        return c;
    }

    _expr(){
        var a = this._literal();
        while (this.ptr < this.str.length){
            var op = this.str[this.ptr];
            if (op === ')'){break}
            if ('&|^'.indexOf(op) === -1){throw new SyntaxError("Invalid operator")}
            this.ptr++;
            a = new Expression(op, a, this._literal());
        }
        return a;
    }
}
module.exports = {Parser};

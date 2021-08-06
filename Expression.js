class Expression{
    constructor(op, a, b = null){
        this.op = op;
        this.a = a;
        this.b = b;
    }

    getValue(ENV){
        // get the value of a, whether it be a literal, variable, or another expression
        var a = this._literal(this.a, ENV);
        switch (this.op){
            case '!':
                return !a;
            case '&':
                return a && this._literal(this.b, ENV);
            case '|':
                return a || this._literal(this.b, ENV);
            case '^':
                return a !== this._literal(this.b, ENV);
        }
        throw new SyntaxError("Unknown operation")
    }

    _literal(o, ENV){
        if (o instanceof Expression){return o.getValue(ENV)}
        if (typeof o === 'boolean'){return o}
        if (typeof ENV[o] === 'boolean'){return ENV[o]}
        throw new Error("Undefined variable: " + o);
    }
}

module.exports = {Expression};

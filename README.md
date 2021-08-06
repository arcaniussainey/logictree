# Logic Trees

Rather than storing an expression as a string we can store each
    operation as an object containing its operands. The operands may
    themselves be operations, so we can recursively get a value.

        (a & b) | !c
                |
           &         !
         a   b       c

    For the moment these are all boolean operations. We could use the
    same structure for numeric expressions, just not the same evaluator.

The parser constructs these from strings (variables are single chars for now). ! has precedence over &, which has precedence over ^ and |, in that order.

For the truth table we treat each row as a binary number, ie: for 3 vars there are 2^3 rows, and each bit can represent the value of one variable.

`node main.js` to see some examples, `node test.js` to check the parser.

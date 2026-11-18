# Logic Trees

```text
1 | 0 & 0        (1 | 0) & 0

    |                 &
   / \               / \
  1   &             |   0
     / \           / \
    0   0         1   0

   true             false
```

The same three constants occur in the same order. What changed is
which operation we perform last.

1. [Parser.js](Parser.js) decides the grouping. From tightest to loosest,
   the operators are `!`, `&`, `^` and `|`. Parentheses override that order.
2. [Expression.js](Expression.js) evaluates the resulting tree. With
   `(a & b) | !c` we can keep the tree and change the value of `c`
   between calls to `getValue`.
3. [Table.js](Table.js) supplies every assignment. If we number the rows
   from zero, the bits of the row number already give us the values of
   the variables. Even a constant has a truth table with one row.

Run `node main.js` to compare a hand-built tree with a parsed one.
The pair above opens [the test suite](test.js). Run `node test.js` to
check both readings, the XOR table and malformed expressions such as
`a b`, where a parser might otherwise accept the first variable and stop.

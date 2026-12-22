// A small arithmetic grammar. Expressions are never executed as JavaScript.
export function evaluate(s) {
  const list =
    s.toLowerCase().match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[^\s]/g) ||
    [];
  const functions = {
    sqrt: Math.sqrt,
    abs: Math.abs,
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    log: Math.log10,
    ln: Math.log,
    exp: Math.exp,
  };
  const bad = () => {
    throw Error("Check your expression. Try sqrt(16) + 2^3.");
  };
  if (list.length > 400) bad();
  let i = 0;
  function term(min) {
    let x = list[i++],
      v;
    if (x === "+" || x === "-") v = (x === "-" ? -1 : 1) * term(3);
    else if (x === "pi") v = Math.PI;
    else if (x === "e") v = Math.E;
    else if (x === "(" || Object.hasOwn(functions, x)) {
      if (x !== "(" && list[i++] !== "(") bad();
      v = term(0);
      if (list[i++] !== ")") bad();
      if (x !== "(") v = functions[x](v);
    } else if (Number.isFinite(+x)) v = +x;
    else bad();
    for (;;) {
      let op = list[i],
        level = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 }[op];
      if (!Number.isInteger(level) || level < min) break;
      i++;
      let y = term(level + (op === "^" ? 0 : 1));
      v =
        op === "+"
          ? v + y
          : op === "-"
            ? v - y
            : op === "*"
              ? v * y
              : op === "/"
                ? v / y
                : v ** y;
    }
    return v;
  }
  let result = term(0);
  if (i !== list.length) bad();
  return result;
}

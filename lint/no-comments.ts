import type { RuleTester } from "oxlint/plugins-dev";

type Rule = Parameters<RuleTester["run"]>[1];

export const noComments: Rule = {
  meta: { type: "suggestion", fixable: "code" },
  create(context) {
    const jsxHoles: [number, number][] = [];
    return {
      JSXExpressionContainer(node) {
        if (node.expression.type === "JSXEmptyExpression") jsxHoles.push([node.range[0], node.range[1]]);
      },
      "Program:exit"() {
        const { text } = context.sourceCode;
        for (const comment of context.sourceCode.getAllComments()) {
          if (comment.type === "Shebang") continue;
          const hole = jsxHoles.find(([from, to]) => from < comment.range[0] && comment.range[1] < to);
          const [start, end] = hole ?? comment.range;
          const indent = /[ \t]*$/.exec(text.slice(0, start))![0].length;
          const lineEnd = /^[ \t]*(\r?\n|$)/.exec(text.slice(end));
          const startsLine = start === indent || text[start - indent - 1] === "\n";
          context.report({
            loc: comment.loc,
            message: "Comments are not allowed. Make the code say it, or write it in a doc.",
            fix(fixer) {
              if (lineEnd) return fixer.removeRange([start - indent, startsLine ? end + lineEnd[0].length : end]);
              if (hole) return fixer.removeRange([start, end]);
              return fixer.replaceTextRange([start, end], comment.value.includes("\n") ? "\n" : " ");
            },
          });
        }
      },
    };
  },
};

export default { meta: { name: "club" }, rules: { "no-comments": noComments } };

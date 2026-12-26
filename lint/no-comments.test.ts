import test from "node:test";
import { RuleTester } from "oxlint/plugins-dev";
import { noComments } from "./no-comments.ts";

RuleTester.describe = (_name, run) => run();
RuleTester.it = (name, run) => void test(name, run);

const tester = new RuleTester({ languageOptions: { parserOptions: { lang: "tsx" } } });
tester.run("no-comments", noComments, {
  valid: ['"use client";\nconst url = "https://example.com/*x*/";', "const a = <p>// text</p>;"],
  invalid: [
    { code: "// why\nconst a = 1;\n", output: "const a = 1;\n", errors: 1 },
    { code: "const a = 1; // why\nconst b = 2;\n", output: "const a = 1;\nconst b = 2;\n", errors: 1 },
    { code: "const a = /* why */ 1;\n", output: "const a =   1;\n", errors: 1 },
    { code: "try { a(); } catch { /* why */ }\n", output: "try { a(); } catch {   }\n", errors: 1 },
    { code: "const a = (\n  <p>\n    {/* why */}\n    hi\n  </p>\n);\n", output: "const a = (\n  <p>\n    hi\n  </p>\n);\n", errors: 1 },
    { code: "const f = () => { return/* why */1; };\n", output: "const f = () => { return 1; };\n", errors: 1 },
    { code: "const a = 1 /* why\n*/ const b = 2;\n", output: "const a = 1 \n const b = 2;\n", errors: 1 },
    { code: "const a = <p>one{/* why */}two</p>;\n", output: "const a = <p>onetwo</p>;\n", errors: 1 },
  ],
});

import { test } from "node:test";
import assert from "node:assert/strict";
import { highlight } from "../src/lib/highlight.js";

test("英文大小寫不分標示，保留原始大小寫", () => {
  assert.equal(highlight("AI 與 ai", ["ai"]), "<mark>AI</mark> 與 <mark>ai</mark>");
  assert.equal(highlight("Ai", ["AI"]), "<mark>Ai</mark>");
});

test("重疊關鍵字完整標示，不受輸入順序影響", () => {
  assert.equal(highlight("書法之美", ["書", "書法"]), "<mark>書法</mark>之美");
  assert.equal(highlight("書法之美", ["書法", "書"]), "<mark>書法</mark>之美");
});

test("搜尋 mark 不破壞已插入的標籤", () => {
  assert.equal(
    highlight("書法 mark", ["書法", "mark"]),
    "<mark>書法</mark> <mark>mark</mark>"
  );
});

test("HTML 特殊字元 escaping 保留，不引入 XSS", () => {
  assert.equal(
    highlight('<script>alert("x")</script>', ["script"]),
    '&lt;<mark>script</mark>&gt;alert(&quot;x&quot;)&lt;/<mark>script</mark>&gt;'
  );
  assert.equal(highlight("a & b", ["&"]), "a <mark>&amp;</mark> b");
});

test("正規表示式特殊字元以字面比對", () => {
  assert.equal(highlight("a+b 與 aab", ["a+b"]), "<mark>a+b</mark> 與 aab");
  assert.equal(highlight("價格 (100)", ["(100)"]), "價格 <mark>(100)</mark>");
});

test("無匹配或空關鍵字回傳 escaping 後原文", () => {
  assert.equal(highlight("<b>書法</b>", ["不存在"]), "&lt;b&gt;書法&lt;/b&gt;");
  assert.equal(highlight("書法", [""]), "書法");
  assert.equal(highlight("書法", []), "書法");
});

test("toLowerCase 展開字元（İ）不造成標示位移", () => {
  assert.equal(highlight("İ AI", ["AI"]), "İ <mark>AI</mark>");
});

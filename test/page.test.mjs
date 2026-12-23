import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const html = read("index.html");
const WORDS_A_MINUTE = 240;
const STOPS = [["5 seconds", 5], ["20 seconds", 20], ["1 minute", 60], ["2 minutes", 120]];

const plain = (markup) => markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const passages = [...html.matchAll(/<(p|section)\b[^>]*data-at="(\d)"[^>]*>([\s\S]*?)<\/\1>/g)]
  .map(([, , at, body]) => ({ at: Number(at), text: plain(body) }));
const main = plain(html.match(/<main[\s\S]*<\/main>/)[0]);

test("every passage is read, and nothing in main sits outside one", () => {
  assert.equal(passages.length, html.match(/data-at="/g).length);
  assert.equal(passages.map((passage) => passage.text).join(" "), main);
});

STOPS.forEach(([label, seconds], index) => {
  test(`the text at ${label} can be read in ${label}`, () => {
    const words = passages.filter((passage) => passage.at <= index + 1).flatMap((passage) => passage.text.split(" ")).length;
    const limit = (seconds / 60) * WORDS_A_MINUTE;
    assert.ok(words <= limit, `${words} words; the limit is ${limit}`);
  });
});

test("the copy keeps the rules in PRODUCT.md", () => {
  const visible = plain(html.replace(/<!--[\s\S]*?-->|<script[\s\S]*?<\/script>/g, " "));
  assert.doesNotMatch(visible, /\b(staff|senior|principal|lead|leads|led)\b/i, "no job title, level, or claim to lead");
  assert.doesNotMatch(visible, /—/, "no em dashes");
  assert.doesNotMatch(passages.find((passage) => passage.at === 1).text, /\d/, "no numbers in the first sentence");
});

test("local files the page names exist", () => {
  const targets = [...html.matchAll(/(?:href|src)="(?!https?:|mailto:|#)\/?([^"]+)"/g)].map(([, path]) => path);
  assert.ok(targets.length > 4);
  for (const path of targets) assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), path);
});

test("the app pages App Store Connect points to are still there", () => {
  for (const path of ["apps/rule-of-three/index.html", "apps/rule-of-three/privacy/index.html"]) assert.match(read(path), /RatioStep/);
});

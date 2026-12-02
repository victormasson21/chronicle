import { describe, expect, it } from "vitest"
import { splitLead } from "./lead"

const longSentence = `${"word ".repeat(30)}end.`

describe("splitLead", () => {
  it.each<[string, string, string | null, string | null]>([
    ["first sentence", "It is June. Now it is September.", "It is June.", "Now it is September."],
    ["question", "So which is it? Nobody knows.", "So which is it?", "Nobody knows."],
    ["closing quote", "“Fear nothing.” She left.", "“Fear nothing.”", "She left."],
    ["single sentence", "Only one sentence.", "Only one sentence.", null],
    ["title abbreviation", "Mr. Cooper sat. He drank.", "Mr. Cooper sat.", "He drank."],
    ["initials", "At 7 a.m. the calls began. Nine came.", "At 7 a.m. the calls began.", "Nine came."],
    ["heading paragraph", "Soups\n\nOnion\n\nCarrot", "Soups", "Onion\n\nCarrot"],
    ["long first sentence", `${longSentence} Short.`, null, `${longSentence} Short.`],
  ])("%s", (_case, text, lead, body) => {
    expect(splitLead(text)).toEqual({ lead, body })
  })
})

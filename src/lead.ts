export type QuoteParts = {
  readonly lead: string | null
  readonly body: string | null
}

const MAX_LEAD_LENGTH = 140
const SENTENCE_END = /(?<!(?:^|[.\s])\p{L}|\b(?:Mr|Mrs|Ms|Dr|St|vs))[.?!…][”’"'»)]*(?=\s|$)/u

export function splitLead(text: string): QuoteParts {
  const [firstParagraph = ""] = text.split("\n")
  const sentenceEnd = SENTENCE_END.exec(firstParagraph)
  const lead = sentenceEnd ? firstParagraph.slice(0, sentenceEnd.index + sentenceEnd[0].length) : firstParagraph
  if (lead.length > MAX_LEAD_LENGTH) {
    return { lead: null, body: text }
  }
  const body = text.slice(lead.length).trim()
  return { lead, body: body === "" ? null : body }
}

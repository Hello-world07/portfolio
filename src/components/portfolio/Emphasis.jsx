import { portfolio } from "../../data/portfolio";

// Select at most three non-overlapping phrases. Text remains plain React content.
export default function Emphasis({ text, terms = portfolio.emphasis }) {
  const value = String(text);
  const lower = value.toLowerCase();
  const matches = terms
    .map((phrase) => ({ phrase, start: lower.indexOf(phrase.toLowerCase()) }))
    .filter((match) => match.start >= 0)
    .sort((a, b) => a.start - b.start || b.phrase.length - a.phrase.length);
  const parts = [];
  let end = 0;
  let count = 0;
  for (const match of matches) {
    if (match.start < end || count === 3) continue;
    parts.push(value.slice(end, match.start));
    end = match.start + match.phrase.length;
    parts.push(
      <strong key={match.start}>{value.slice(match.start, end)}</strong>,
    );
    count++;
  }
  parts.push(value.slice(end));
  return <>{parts}</>;
}

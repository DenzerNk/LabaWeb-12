import { normalize } from './collection.js';
export type HighlightSegment = string | HTMLElement;
export function createHighlightedText(
  text: unknown,
  query: unknown,
): HighlightSegment[] {
  const sourceText = String(text ?? '');
  const needle = normalize(query);
  if (needle === '') {
    return [sourceText];
  }
  const lowerText = sourceText.toLocaleLowerCase('uk-UA');
  const index = lowerText.indexOf(needle);
  if (index === -1) {
    return [sourceText];
  }
  const mark = document.createElement('mark');
  mark.textContent = sourceText.slice(index, index + needle.length);
  return [
    sourceText.slice(0, index),
    mark,
    sourceText.slice(index + needle.length),
  ];
}
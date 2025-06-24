import React from 'react';
import { findAll } from 'highlight-words-core';
import { H7 } from 'primitives';

/**
 * Highlights all occurrences of search terms (searchText) within a string (textToHighlight).
 * This function returns an array of strings and <Text> elements (wrapping highlighted words).
 */
export default function Highlighter({
  autoEscape, // Escape characters which are meaningful in regular expressions
  highlightStyle, // Styles applied to highlighted text
  searchWords, // Array of search words
  sanitize, // Process each search word and text to highlight before comparing (eg remove accents); signature
  textToHighlight, // Text to highlight matches in
  style,
  TextType = H7,
  ...props
}: any) {
  const chunks = findAll({
    textToHighlight,
    searchWords,
    sanitize,
    autoEscape,
  });
  const TextComponent = TextType;
  return (
    <TextComponent {...style} {...props}>
      {chunks.map((chunk, index) => {
        const text = textToHighlight.substr(
          chunk.start,
          chunk.end - chunk.start,
        );

        return !chunk.highlight ? (
          text
        ) : (
          <TextComponent key={index} {...(chunk.highlight && highlightStyle)}>
            {text}
          </TextComponent>
        );
      })}
    </TextComponent>
  );
}

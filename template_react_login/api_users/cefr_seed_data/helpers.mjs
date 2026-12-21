export function mkQuiz(title, level, text, questions) {
  return {
    title,
    type: 'quiz',
    level,
    content: { text, questions },
  };
}

export function mkTF(title, level, text, statements) {
  return {
    title,
    type: 'true-false',
    level,
    content: { text, statements },
  };
}

export function mkOrder(title, level, instructions, sentences) {
  return {
    title,
    type: 'sentence-order',
    level,
    content: {
      instructions,
      sentences: sentences.map((s) => ({
        words: Array.isArray(s.words) ? s.words : shuffleDeterministic(s.correct.split(' ')),
        correct: s.correct,
        translation: s.translation,
      })),
    },
  };
}

export function mkMatch(title, level, instructions, pairs) {
  return {
    title,
    type: 'matching',
    level,
    content: {
      instructions,
      pairs: pairs.map(([left, right]) => ({ left, right })),
    },
  };
}

export function mkCards(title, level, instructions, cards) {
  return {
    title,
    type: 'flashcards',
    level,
    content: {
      instructions,
      cards: cards.map(([front, back, example]) => ({ front, back, example })),
    },
  };
}

export function mkWrite(title, level, prompt, minWords, tips, modelAnswer) {
  return {
    title,
    type: 'writing',
    level,
    content: { prompt, minWords, tips, modelAnswer },
  };
}

export function mkSpeak(title, level, sentence, instructions) {
  return {
    title,
    type: 'speaking',
    level,
    content: { sentence, instructions },
  };
}

function shuffleDeterministic(words) {
  const arr = [...words];
  if (arr.length <= 2) return arr.reverse();
  const out = [];
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    if (right >= left) out.push(arr[right--]);
    if (left <= right) out.push(arr[left++]);
  }
  return out.join(' ') === words.join(' ') ? arr.reverse() : out;
}

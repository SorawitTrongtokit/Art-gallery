// Respect paragraphs entered by the editor. Split the original long copy only
// at its narrative transitions, keeping every character of the source.
export function storyParagraphs(copy: string) {
  if (!copy.trim()) return [];
  const breaks = /\n/.test(copy)
    ? /(?<=\n)(?=[^\n])/
    : /(?<= )(?=ผ่านสิ่งของ เรื่องราว|เพื่อชวนผู้เข้าชม|แม้เวลาจะผ่านไป|Inner Child จึงเกิดขึ้น|พร้อมชวนให้มองย้อนกลับไปว่า)/;
  return copy.split(breaks);
}

export function storyHeading(title: string) {
  const parts = /^(.+?)\s+\(([A-Za-z][^()]*)\)$/.exec(title);
  return { title: parts?.[1] ?? title, english: parts?.[2] };
}

export function highlightedCopy(copy: string) {
  const match = /Inner Child|ความทรงจำในวัยเด็ก|สิ่งที่เคยมีความหมาย|จินตนาการ|ความผูกพัน|ตัวตนในวันวาน|ความฝันในวัยเด็ก/i.exec(copy);
  if (!match) return { before: copy };
  return { before: copy.slice(0, match.index), highlight: match[0], after: copy.slice(match.index + match[0].length) };
}

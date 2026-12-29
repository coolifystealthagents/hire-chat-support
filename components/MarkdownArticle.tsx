import { Fragment, type ReactNode } from 'react';

type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; rows: string[][] };

export function markdownId(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function markdownToc(markdown: string) {
  return markdown
    .split('\n')
    .map((line) => line.match(/^##\s+(.+)$/))
    .filter((match): match is RegExpMatchArray => Boolean(match))
    .map((match) => match[1].trim())
    .filter((heading) => !/^(references|sources|source notes?)$/i.test(heading))
    .map((heading) => ({ id: markdownId(heading), label: heading }));
}

function parseCells(line: string) {
  return line.split('|').slice(1, -1).map((cell) => cell.trim());
}

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.split('\n');
  const blocks: Block[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let table: string[] = [];
  const flushParagraph = () => {
    if (paragraph.length) blocks.push({ type: 'p', text: paragraph.join(' ') });
    paragraph = [];
  };
  const flushList = () => {
    if (list.length) blocks.push({ type: 'ul', items: list });
    list = [];
  };
  const flushTable = () => {
    if (table.length) {
      const rows = table.map(parseCells).filter((cells) => !cells.every((cell) => /^:?-{3,}:?$/.test(cell)));
      blocks.push({ type: 'table', rows });
    }
    table = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushParagraph(); flushList(); flushTable();
      continue;
    }
    if (line.startsWith('# ')) {
      flushParagraph(); flushList(); flushTable();
      continue;
    }
    if (line.startsWith('## ')) {
      flushParagraph(); flushList(); flushTable();
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      continue;
    }
    if (line.startsWith('### ')) {
      flushParagraph(); flushList(); flushTable();
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
      continue;
    }
    if (line.startsWith('|')) {
      flushParagraph(); flushList();
      table.push(line);
      continue;
    }
    if (line.startsWith('- ')) {
      flushParagraph(); flushTable();
      list.push(line.slice(2).trim());
      continue;
    }
    flushList(); flushTable();
    paragraph.push(line);
  }
  flushParagraph(); flushList(); flushTable();
  return blocks;
}

function articleHref(url: string) {
  if (url.startsWith('https://hirechatsupport.com')) return url.slice('https://hirechatsupport.com'.length) || '/';
  return url;
}

function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(<a key={`${match.index}-${match[2]}`} href={articleHref(match[2])}>{match[1]}</a>);
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type CtaProps = { position: 'top' | 'middle' | 'bottom'; eyebrow: string; heading: string; body: string; button: string; id: string };

function CtaBanner({ position, eyebrow, heading, body, button, id }: CtaProps) {
  return <aside id={id} className={`article-cta-banner owner-sheet-banner article-cta-${position}`} data-cta-position={position} aria-label={heading}>
    <div className="article-cta-copy">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{heading}</h2>
      <p>{body}</p>
    </div>
    <a className="button primary owner-sheet-banner-button" href="/contact-us">{button}</a>
  </aside>;
}

const topCta: CtaProps = {
  position: 'top', id: 'cta-blog-top-chat-team', eyebrow: 'Need a chat team?',
  heading: 'Get a clear owner for your chat queue.',
  body: 'Tell us what fills your queue. We will help you shape the role, handoff, and review points.',
  button: 'Book a free consultation'
};
const middleCta: CtaProps = {
  position: 'middle', id: 'cta-blog-middle-chat-team', eyebrow: 'Compare your next step',
  heading: 'Start with one queue and one owner.',
  body: 'Bring one recurring chat task. We will map the scope, handoff, and review points with you.',
  button: 'Discuss your chat workflow'
};
const bottomCta: CtaProps = {
  position: 'bottom', id: 'cta-blog-bottom-chat-team', eyebrow: 'Ready to choose?',
  heading: 'Build a chat role you can check.',
  body: 'Bring the workflow that takes the most time. We will help you set clear rules and a simple review loop.',
  button: 'Book a free consultation'
};

const tableColumnWidths: Record<number, number[]> = {
  4: [22, 31, 22, 25],
  5: [14, 22, 21, 22, 21]
};

function renderBlock(block: Block, index: number) {
  if (block.type === 'h2') return <h2 key={index} id={markdownId(block.text)}>{block.text}</h2>;
  if (block.type === 'h3') return <h3 key={index} id={markdownId(block.text)}>{block.text}</h3>;
  if (block.type === 'p') return <p key={index}>{inline(block.text)}</p>;
  if (block.type === 'ul') return <ul key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{inline(item)}</li>)}</ul>;
  const [header, ...rows] = block.rows;
  const widths = tableColumnWidths[header.length] ?? header.map(() => 100 / header.length);
  return <div className="article-table-wrap" key={index}>
    <table className="article-comparison-table">
      <colgroup>{header.map((_, cellIndex) => <col key={cellIndex} style={{ width: `${widths[cellIndex]}%` }} />)}</colgroup>
      <thead><tr>{header.map((cell, cellIndex) => <th key={cellIndex} scope="col">{inline(cell)}</th>)}</tr></thead>
      <tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell)}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export function MarkdownArticle({ markdown }: { markdown: string }) {
  const blocks = parseMarkdown(markdown);
  const sections: { id: string; heading: string; blocks: { block: Block; index: number }[] }[] = [];
  blocks.forEach((block, index) => {
    if (block.type === 'h2') sections.push({ id: markdownId(block.text), heading: block.text, blocks: [] });
    else if (sections.length) sections[sections.length - 1].blocks.push({ block, index });
  });
  const profileTwelve = blocks.findIndex((block) => block.type === 'h3' && block.text.startsWith('12. callcenteroffshore.com'));
  const middleAfter = profileTwelve >= 0 ? profileTwelve + 1 : Math.floor(blocks.length / 2);
  return <>
    <CtaBanner {...topCta} />
    {sections.map((section) => <section key={section.id}>
      <h2 id={section.id}>{section.heading}</h2>
      {section.blocks.map(({ block, index }) => <Fragment key={index}>
        {renderBlock(block, index)}
        {index === middleAfter && <CtaBanner {...middleCta} />}
      </Fragment>)}
    </section>)}
    {middleAfter < 0 && <CtaBanner {...middleCta} />}
    <CtaBanner {...bottomCta} />
  </>;
}

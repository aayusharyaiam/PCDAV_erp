const fs = require('node:fs');
const path = require('node:path');
const {
  AlignmentType, BorderStyle, Document, Footer, HeadingLevel, Packer,
  PageNumber, PageOrientation, Paragraph, Table, TableCell, TableLayoutType,
  TableRow, TextRun, WidthType,
} = require('docx');

const root = path.resolve(__dirname, '..');
const markdown = fs.readFileSync(path.join(root, 'legacy-parity-audit.md'), 'utf8');
const output = path.join(root, 'PCDAV-school-management-guide.docx');

function section(from, to) {
  const start = markdown.indexOf(from + '\n');
  const end = markdown.indexOf(to + '\n', start + from.length);
  if (start < 0 || end < 0) throw new Error('Missing audit section: ' + from);
  return markdown.slice(start + from.length, end).trim();
}

function plain(value) {
  return value.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/`([^`]+)`/g, '$1').trim();
}

function paragraph(text, options = {}) {
  return new Paragraph({ ...options, children: [new TextRun(plain(text))] });
}

function table(rows, widths) {
  const border = { style: BorderStyle.SINGLE, size: 4, color: 'CFD9E5' };
  return new Table({
    width: { size: widths.reduce((total, width) => total + width, 0), type: WidthType.DXA },
    columnWidths: widths,
    layout: TableLayoutType.FIXED,
    margins: { top: 85, bottom: 85, left: 105, right: 105 },
    borders: {
      top: border, right: border, bottom: border, left: border,
      insideHorizontal: border, insideVertical: border,
    },
    rows: rows.map((row, index) => new TableRow({
      tableHeader: index === 0,
      cantSplit: true,
      children: row.map((text, column) => new TableCell({
        width: { size: widths[column], type: WidthType.DXA },
        shading: { fill: index === 0 ? '183856' : index % 2 === 0 ? 'F1F5F9' : 'FFFFFF' },
        children: [new Paragraph({
          spacing: { after: 0 },
          children: [new TextRun({
            text, bold: index === 0, color: index === 0 ? 'FFFFFF' : '172B42',
            size: row.length === 6 ? 19 : 21,
          })],
        })],
      })),
    })),
  });
}

function render(text, widthsByColumnCount) {
  const lines = text.split(/\r?\n/);
  const children = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (line.startsWith('|')) {
      const rows = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        const row = lines[index++].trim().slice(1, -1).split('|').map(plain);
        if (!row.every(value => /^:?-{3,}:?$/.test(value))) rows.push(row);
      }
      const widths = widthsByColumnCount[rows[0].length];
      if (!widths || rows.some(row => row.length !== widths.length)) throw new Error('Unexpected audit table shape');
      children.push(table(rows, widths));
      continue;
    }
    if (line.startsWith('### ')) {
      children.push(paragraph(line.slice(4), { heading: HeadingLevel.HEADING_2 }));
    } else if (line) {
      children.push(paragraph(line));
    }
    index++;
  }
  return children;
}

const management = render(section('## School management review', '## 1. Outcome and safety boundary'), {
  3: [2310, 1630, 5210],
  4: [1180, 2470, 2520, 2980],
});
const routes = render(section('## 3. Complete route-to-local gap matrix', '## 4. Cross-cutting field and workflow gaps'), {
  6: [1740, 1880, 1090, 2870, 2210, 3410],
});

function footer() {
  return new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.RIGHT,
      children: [new TextRun({ children: ['PCDAV School ERP  |  ', PageNumber.CURRENT], color: '48617C', size: 18 })],
    })],
  });
}

const commonMargins = { top: 800, bottom: 820, left: 850, right: 850 };
const document = new Document({
  creator: 'PCDAV ERP',
  title: 'PCDAV School ERP — School Management Review Guide',
  description: 'Staff walkthroughs and comparison with the existing ERP',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: '172B42' }, paragraph: { spacing: { after: 125 } } } } },
  sections: [
    {
      properties: { page: { margin: commonMargins } },
      footers: { default: footer() },
      children: [
        paragraph('PCDAV School ERP', { heading: HeadingLevel.TITLE }),
        paragraph('School Management Review Guide', { heading: HeadingLevel.SUBTITLE }),
        paragraph('13 December 2026  |  Staff review using sample data'),
        paragraph('The new ERP covers core school operations. Some existing workflows and print formats remain pending. Use the comparison table to plan what to review.'),
        ...management,
      ],
    },
    {
      properties: { page: { size: { orientation: PageOrientation.LANDSCAPE }, margin: commonMargins } },
      footers: { default: footer() },
      children: [
        paragraph('Appendix — Page-by-page comparison', { heading: HeadingLevel.HEADING_1 }),
        paragraph('The 117 rows identify legacy pages, comparable local screens and known gaps. F/T is the count of visible form controls and tables in the November capture.'),
        paragraph('Legacy evidence: V = page opened, V* = page opened with errors, E404 = page unavailable, E500 = server error, T = timed out, M = menu entry only.'),
        paragraph('New ERP coverage: R = related workflow available, B = supporting API only or incomplete screen, N = dedicated workflow unavailable, U = legacy requirements unclear.'),
        ...routes,
      ],
    },
  ],
});

Packer.toBuffer(document).then(buffer => fs.writeFileSync(output, buffer)).catch(error => {
  console.error(error);
  process.exitCode = 1;
});

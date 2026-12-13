"""Validate the generated management DOCX package and its Markdown coverage.

Uses only Python's standard library. This checks structure and source text,
not Microsoft Word rendering, pagination, fonts, or physical printer output.
"""
import posixpath
import re
from pathlib import Path
from urllib.parse import unquote
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "legacy-parity-audit.md"
REPORT = ROOT / "PCDAV-school-management-guide.docx"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def clean(value):
    value = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1", value)
    value = re.sub(r"\*\*([^*]+)\*\*", r"\1", value)
    value = re.sub(r"`([^`]+)`", r"\1", value)
    return " ".join(value.split())


def audit_section(markdown, start, end):
    return markdown.split(start + "\n", 1)[1].split(end + "\n", 1)[0].strip()


def source_content():
    markdown = SOURCE.read_text(encoding="utf-8")
    management = audit_section(markdown, "## School management review", "## 1. Outcome and safety boundary")
    routes = audit_section(markdown, "## 3. Complete route-to-local gap matrix", "## 4. Cross-cutting field and workflow gaps")
    tables = []
    text = []
    for section in (management, routes):
        table = []
        for line in section.splitlines() + [""]:
            line = line.strip()
            if line.startswith("|"):
                row = [clean(cell) for cell in line.strip("|").split("|")]
                if not all(re.fullmatch(r":?-{3,}:?", cell) for cell in row):
                    table.append(row)
                continue
            if table:
                tables.append(table)
                table = []
            if line:
                text.append(clean(line.removeprefix("### ")))
    route_tables = [table for table in tables if table[0][1] == "Legacy route"]
    route_names = [row[1] for table in route_tables for row in table[1:]]
    assert len(route_tables) == 16 and len(route_names) == len(set(route_names)) == 117
    module_comparison = [table for table in tables if table[0][0] == "Area"]
    assert len(module_comparison) == 1 and len(module_comparison[0]) == 17
    return tables, text


def node_text(node):
    return " ".join("".join(text.itertext()) for text in node.iter(f"{W}t"))


def main():
    with ZipFile(REPORT) as package:
        assert package.testzip() is None, "Corrupt ZIP member"
        names = set(package.namelist())
        required = {"[Content_Types].xml", "_rels/.rels", "word/document.xml", "word/styles.xml", "word/numbering.xml"}
        assert required <= names, f"Missing required package parts: {required - names}"
        for name in sorted(names):
            if name.endswith((".xml", ".rels")):
                root = ET.fromstring(package.read(name))
                if name.endswith(".rels"):
                    base = posixpath.dirname(posixpath.dirname(name))
                    for relation in root:
                        if relation.get("TargetMode") == "External":
                            continue
                        target = unquote(relation.attrib["Target"])
                        resolved = posixpath.normpath(posixpath.join(base, target)).lstrip("/")
                        assert resolved in names, f"Missing relationship target: {name} -> {resolved}"
        document = ET.fromstring(package.read("word/document.xml"))
        expected_tables, fragments = source_content()
        actual_tables = [
            [
                [clean(node_text(cell)) for cell in row.findall(f"{W}tc")]
                for row in table.findall(f"{W}tr")
            ]
            for table in document.iter(f"{W}tbl")
        ]
        assert actual_tables == expected_tables, "Comparison tables differ from the Markdown source"
        for table in document.iter(f"{W}tbl"):
            first_row = table.find(f"{W}tr")
            assert first_row.find(f"{W}trPr/{W}tblHeader") is not None, "Table header will not repeat"
        text = clean(node_text(document))
        missing = [fragment for fragment in fragments if fragment not in text]
        assert not missing, f"Source text missing from DOCX: {missing[:5]}"
        assert document.find(f"{W}body") is not None, "Document has no body"
    print(f"PASS: {REPORT.name}: valid package, {len(expected_tables)} matching tables, 117 unique legacy routes")
    print("Visual rendering and physical print layout were not checked.")


if __name__ == "__main__":
    main()

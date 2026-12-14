import unittest
from catalog import parse, search

START = "## Floating bar / hotkey assistants\n"
END = "\n## Tools by use case"
ITEM = "- **[Demo](https://example.org)** 🔓 🐧 — Takes notes."


class CatalogTests(unittest.TestCase):
    def test_filter(self):
        rows = parse(START + ITEM + END)
        self.assertEqual(search(rows, "NOTES", ["linux", "open-source"]), rows)
        self.assertEqual(search(rows, "", ["windows"]), [])

    def test_duplicate(self):
        with self.assertRaisesRegex(ValueError, "duplicate"):
            parse(START + ITEM + "\n" + ITEM + END)

    def test_cross_listing(self):
        self.assertEqual(len(parse(START + ITEM + "\n## Notes\n" + ITEM + END)), 2)

    def test_invalid_entries(self):
        for bad in ["- [Demo](https://example.org)", ITEM.replace("🐧", "?"),
                    ITEM.replace("example.org", ""), ITEM + "`n" + ITEM]:
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                parse(START + ITEM + "\n" + bad + END)

    def test_missing_boundaries(self):
        for text in [ITEM + END, START + ITEM]:
            with self.assertRaises(ValueError):
                parse(text)

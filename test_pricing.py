"""Offline regression checks for the public price cache."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import pricing


class PriceTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.book = pricing.PriceBook(Path(folder.name))
        self.initial = self.book.state
        self.now = self.initial["at"] + 100
        clock = patch("pricing.time.time", return_value=self.now)
        self.clock = clock.start()
        self.addCleanup(clock.stop)

    def test_changes_and_cadence(self):
        rates = {k: v[-1][1] for k, v in self.initial["models"].items()}
        name = next(iter(rates))
        rates[name] = [42, 4.2, 84]
        rates["example-new"] = [1, 0.1, 2]
        with patch("pricing.download", return_value=b"") as fetch, patch("pricing.parse_prices", return_value=rates):
            result = self.book.refresh()
            self.assertEqual(len(result["models"][name]), 2)
            self.assertEqual(result["models"]["example-new"], [[self.now, rates["example-new"]]])
            self.clock.return_value += 86399
            self.book.refresh()
            self.assertEqual([c.args[0] for c in fetch.call_args_list], [pricing.OFFICIAL, pricing.FX_URL])
            self.clock.return_value += 1
            self.book.refresh()
            self.assertEqual(fetch.call_count, 4)
            self.book.refresh(force=True)
            self.assertEqual(fetch.call_count, 6)
            self.assertEqual(len(pricing.PriceBook(self.book.path.parent).state["models"][name]), 2)

    def test_offline_and_malformed(self):
        for error in (OSError(), ValueError()):
            with patch("pricing.download", side_effect=error):
                result = self.book.refresh(force=True)
                self.assertEqual(self.initial["models"], result["models"])
                self.assertTrue(result["warning"])
        with self.assertRaises(ValueError):
            pricing.parse_prices(b"### Standard pricing data\n| Model | Input |\n| x | $5 |")

    def test_newer_backup_only(self):
        backup = dict(self.initial, at=self.now)
        with patch("pricing.download", side_effect=[b"invalid", json.dumps(backup).encode()]):
            self.assertEqual(self.book.refresh()["source"], "GitHub")
        with patch("pricing.download", side_effect=[b"invalid", pricing.SEED.read_bytes()]):
            self.assertEqual(self.book.refresh(force=True)["at"], self.now)

    def test_fx_cross_rates(self):
        xml = b"""<Cube><Cube time="2025-01-02">
            <Cube currency="USD" rate="2"/><Cube currency="JPY" rate="300"/>
            <Cube currency="CNY" rate="14"/></Cube></Cube>"""
        rates = pricing.parse_fx(xml)["rates"]
        self.assertEqual(rates, {"USD": 1, "CNY": 7, "JPY": 150, "EUR": .5})
        for invalid in [b"nan", b"0", b"-2"]:
            with self.assertRaises(ValueError):
                pricing.parse_fx(xml.replace(b"300", invalid))

    def test_migration_and_independent_fx(self):
        old = dict(self.initial)
        del old["fx"]
        self.book.path.write_text(json.dumps(old), "utf8")
        book = pricing.PriceBook(self.book.path.parent)
        self.assertEqual(book.state["models"], old["models"])
        current = book.state["fx"]
        with patch("pricing.download", side_effect=OSError()):
            self.assertEqual(book.refresh()["fx"], current)
        newer = dict(current, rates=dict(current["rates"], JPY=123))
        with patch("pricing.download", return_value=b"bad"), patch("pricing.parse_fx", return_value=newer):
            result = book.refresh(force=True)
            self.assertEqual(result["fx"], newer)
            self.assertEqual(result["models"], old["models"])
        with patch("pricing.download", return_value=b"bad"), patch("pricing.parse_fx", return_value=dict(newer, day="2020-01-01")):
            self.assertEqual(book.refresh(force=True)["fx"], newer)

    def test_standard_columns(self):
        rows = ["### Standard pricing data", "| Model | Short context input | Short context output | Short context cached input | Long context input | Long context output | Long context cached input |"]
        rows.extend(f"| example-{i} | $5 | $30 | $0.50 | $10 | $45 | $1 |" for i in range(12))
        rows.extend(["### Fast pricing data", "| Model | Input | Output | Cached input |",
                     "| example-1 | $20 | $60 | $1 |"])
        parsed = pricing.parse_prices("\n".join(rows).encode())
        self.assertEqual(parsed["example-1"], [5, .5, 30, 10, 1, 45])


if __name__ == "__main__":
    unittest.main()

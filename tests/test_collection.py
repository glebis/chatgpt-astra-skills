import csv
from pathlib import Path
import re
import subprocess
import sys
import unittest

ROOT = Path(__file__).resolve().parents[1]


class CollectionTest(unittest.TestCase):
    def test_skill_names_and_links(self):
        for folder in (ROOT / 'skills').iterdir():
            if folder.is_dir():
                self.assertIn('name: ' + folder.name + '\n', (folder / 'SKILL.md').read_text())
        for path in ROOT.rglob('*.md'):
            for link in re.findall(r'\]\(([^)]+)\)', path.read_text()):
                if not link.startswith(('https:', 'http:', '#', 'mailto:')):
                    self.assertTrue((path.parent / link.split('#')[0]).exists(), (path, link))

    def test_distinct_days(self):
        with (ROOT / 'templates/topics/example.csv').open() as sample:
            dates = [r['date'] for r in csv.DictReader(sample)
                     if r['topic'] == 'Book' and r['date'].startswith('2026-03')]
        self.assertEqual((len(dates), len(set(dates))), (3, 2))

    def test_peer_preview_without_cli(self):
        script = ROOT / 'skills/art-direction/scripts/peer.py'
        for provider in ('agy', 'claude'):
            output = subprocess.check_output(
                [sys.executable, str(script), provider, str(ROOT / 'README.md')],
                env={'PATH': ''}, text=True)
            self.assertIn('# ChatGPT Astra Skills', output)

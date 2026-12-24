# Contributing

Start with a reproducible task. Include the prompt, a fictional input and a concrete way to tell whether the result improved. For a visual change, show both versions at the same size. Describe which reading or interaction changed.

Each skill lives under `skills/<name>/`. Keep its SKILL.md usable in a text-only chat and link any optional local files with relative paths. Credit sources and include only examples you can redistribute under MIT.

Run these from the root with Python 3.10 or later.

```sh
python3 -m unittest discover -s skills/art-direction/tests
python3 -m unittest discover -s tests
```

Check the staged diff for personal material before submitting. Use synthetic data for calendar entries, conversations, screenshots and review packets. Follow the [code of conduct](CODE_OF_CONDUCT.md).

# ChatGPT Astra Skills

[![Check skills](https://github.com/glebis/chatgpt-astra-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/glebis/chatgpt-astra-skills/actions/workflows/ci.yml) · [MIT](LICENSE)

Compare design directions or turn a log of your year into a graphic. Each skill includes instructions you can use in chat. The collection also includes a local reference board and an offline chart viewer.

| Skill | Try it |
| --- | --- |
| [Art direction](skills/art-direction/SKILL.md) | Find three different ways to make the first date visible. Keep my type, show references first and let me mix elements. |
| [Year traces](skills/year-traces/SKILL.md) | Count distinct working days in this [fictional log](templates/topics/example.csv). Show how you handled repeated dates. |
| [Year graphics](skills/year-graphics/SKILL.md) | Turn those counts into a graphic. Compare it with the [six examples](skills/year-graphics/references/designs.md) or try the [offline viewer](skills/year-graphics/assets/year.html). |

## Start in ChatGPT

[Download the collection](https://github.com/glebis/chatgpt-astra-skills/archive/refs/heads/main.zip) and unzip it, or clone it locally.

```sh
git clone https://github.com/glebis/chatgpt-astra-skills.git
cd chatgpt-astra-skills
```

Attach the chosen skill folder as a zip or paste its SKILL.md in a chat. Ask Astra to read that file and the relevant references. The text workflow works without scripts. For an agent with filesystem access, open the repository and name the skill. Local helpers use Python 3.10+ and the standard library.

> Use art direction on my workshop calendar. Start with the guide and the current screen. Collect examples from timetables and a medium I would not expect. Show me what each could teach us. After my selection, make two proofs at 360 px. If neither works, reopen the research while keeping the choices I approved. Before the next revision, prepare a critique request for Antigravity.

Follow [a worked session](skills/art-direction/references/rounds.md), [run the interactive board](skills/art-direction/references/board.md) or [invite a second reviewer](skills/art-direction/references/peer.md). Keep session records outside the shared collection. External review is optional.

## Maintain the collection

Use one folder per skill under skills/. Include a standalone SKILL.md, local dependencies, one realistic prompt and an observable success check. Keep provenance here. Run the tests from the repository root.

```sh
python3 -m unittest discover -s skills/art-direction/tests
python3 -m unittest discover -s tests
```

For the sample log, Book has three March entries on two distinct dates. A graphic that shows three working days fails the check.

## Sources

Art direction adapts Gleb Kalinin’s Humane Agentic Design at 0ff3816. The board and colour studies are bundled with local project storage. The research protocol and optional peer review are specific to this edition. Year traces, year graphics and the fictional CSV come from [Astra Visualisation Workshop](https://github.com/glebis/astra-visualisation-workshop). MIT license.

## Contributing and privacy

See the [contribution guide](CONTRIBUTING.md) and [data handling notes](SECURITY.md). Try the fictional dataset first. The peer helper sends text externally only when you choose the send option.

## License

[MIT](LICENSE) © 2026 Gleb Kalinin. Gleb selected the workflows and directed the iterative design process. ChatGPT assisted with adapting the instructions, packaging and tests. This is an independent project.

## More from Gleb

- [Gleb Kalinin](https://glebkalinin.com) — workshops and writing
- [Claude Skills](https://github.com/glebis/claude-skills) — workflows for Claude Code
- [Astra Visualisation Workshop](https://github.com/glebis/astra-visualisation-workshop) — the full year-in-review exercise

[GitHub Sponsors](https://github.com/sponsors/glebis) · [Ko-fi](https://ko-fi.com/kalinin)

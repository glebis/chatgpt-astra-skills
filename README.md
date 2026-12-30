# ChatGPT Astra Skills

[![Check skills](https://github.com/glebis/chatgpt-astra-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/glebis/chatgpt-astra-skills/actions/workflows/ci.yml) · [MIT](LICENSE)

I create and test these skills primarily with ChatGPT Astra. I’m continually amazed by how much Astra can do with very little guidance.

I write a skill when I find myself asking for the same kind of care twice. If I’m comparing two designs, I want to see them at the same size, with the same content. If I’m counting days spent on a project, three notes from Tuesday should still count as one day. Writing those checks down makes the process reproducible and helps me hold each new result to the same standard.

Some of these skills may already work with other agents. My goal is to make the whole collection work with any agent.

By [Gleb Kalinin](https://glebkalinin.com/) · [Work with me](https://glebkalinin.com/#consulting) · [Buy me a coffee](https://ko-fi.com/kalinin)

## Skills

| Skill | Try it |
| --- | --- |
| [Task start](skills/task-start/SKILL.md) | Prepare a [fictional handoff](skills/task-start/references/handoff.md) for Codex. Show what was verified and what the next agent should test. Keep it in chat. |
| [Art direction](skills/art-direction/SKILL.md) | Find three different ways to make the first date visible. Keep my type, show references first and let me mix elements. |
| [Year traces](skills/year-traces/SKILL.md) | Count distinct working days in this [fictional log](templates/topics/example.csv). Show how you handled repeated dates. |
| [Year graphics](skills/year-graphics/SKILL.md) | Turn those counts into a graphic. Compare it with the [six examples](skills/year-graphics/references/designs.md) or try the [offline viewer](skills/year-graphics/assets/year.html). |
| [Video proof](skills/video-proof/SKILL.md) | Turn a real screen recording into a short, evidence-led walkthrough with readable captions, restrained reframing and exact timing. |
| [Samples From Mars music](skills/samples-from-mars-music/SKILL.md) | Arrange an original short cue using your own authorized sample library; keep editable parts and verify sync. No licensed samples are bundled. |

## Two views of the same year

**How many different things did I work on?** Each petal represents one topic in a fictional activity log. April stands out with nine topics.

![Twelve monthly flowers. April has nine petals and August has two.](skills/year-graphics/assets/01-flowers.svg)

**Which projects did I keep coming back to?** The flowers can’t tell you that. Count the distinct days for each topic and you can see that Course and Book appear in every month, while Website appears only in April, on three distinct days.

![Monthly counts of distinct days for nine topics. Course and Book have entries in all twelve months.](skills/year-graphics/assets/02-topics.svg)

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

Task start adapts Gleb Kalinin’s task planning and handoff workflow for use across agents.

Art direction adapts Gleb Kalinin’s Humane Agentic Design at 0ff3816. The board and colour studies are bundled with local project storage. The research protocol and optional peer review are specific to this edition. Year traces, year graphics and the fictional CSV come from [Astra Visualisation Workshop](https://github.com/glebis/astra-visualisation-workshop). MIT license.

## Contributing and privacy

See the [contribution guide](CONTRIBUTING.md) and [data handling notes](SECURITY.md). Try the fictional dataset first. The peer helper sends text externally only when you choose the send option.

## License

[MIT](LICENSE) © 2026 Gleb Kalinin. Gleb selected the workflows and directed the iterative design process. ChatGPT assisted with adapting the instructions, packaging and tests. This is an independent project.

## More from Gleb

- [Gleb Kalinin](https://glebkalinin.com) — workshops and writing
- [Humane Agentic Design](https://github.com/glebis/humane-agentic-design) — design skills for people and agents
- [Agentic Research Toolkit](https://github.com/glebis/agentic-research-toolkit) — evidence and research workflows
- [Astra Visualisation Workshop](https://github.com/glebis/astra-visualisation-workshop) — the full year-in-review exercise

[GitHub Sponsors](https://github.com/sponsors/glebis) · [Ko-fi](https://ko-fi.com/kalinin)

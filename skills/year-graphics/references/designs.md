# Workshop designs

Choose a visual rule for the question. Use the linked SVG as an example or describe the rule in chat alongside a few rows. The optional [local viewer](../assets/year.html) starts with fictional data. Choose **Edit data** to replace it with an anonymised sample.

| Design | Question | How to read it |
|---|---|---|
| [Flowers](../assets/01-flowers.svg) | How varied was each month? | One petal per distinct topic that month. The label counts topics, regardless of message volume. |
| [Topics](../assets/02-topics.svg) | Which topics recurred? | Each row is a topic and each column a month. Each cell counts distinct dates. |
| [Score](../assets/03-score.svg) | How did the subject change within a day? | One point per message and one track per topic. Break the line at gaps in the sequence. |
| [Records](../assets/04-records.svg) | When did meetings start and how long did they last? | Midnight at the top, 24 hours per circle. Arc angle shows duration. Report event counts and missing data separately. |
| [Two sources](../assets/05-two-sources.svg) | Where do the logs disagree? | Count distinct date–topic pairs in the first source only, both and the second source only. |
| Routes | Which transitions recurred? | Show observed neighbours only. Edge weights cannot establish causation or replies. |

## A quick chat exercise

> One stream has this known order. **Book → Course → Book → Website → Book → Course → Course**. Draw directed links between different consecutive topics. Label the counts and highlight any difference between directions.

Check for Book → Course twice, Course → Book once, Book → Website once and Website → Book once. That gives five changes and one self-transition from Course to Course. If two timestamps tie and their order is unknown, do not invent a transition.

# A second art director

Astra keeps the brief, sources and decisions. Ask Antigravity or the requested Claude model to challenge a specific choice. Use the user's approved provider. Verify the exact Opus 5.6 identifier in the available model picker. If unavailable, keep the request ready for handoff. Never silently substitute another model.

Use this packet in chat or save it as a plain text file.

> Round 3. A reader must compare dates at 360 px. G1 requires full dates. R1 digit alignment is locked. The earlier proof hid the title. R2 suggests a hanging indent. The previous objection was loss of horizontal space. We measured two lines in English and have yet to test German. What would falsify this direction? Give one rival arrangement and its cost.

For actual visual critique attach approved, cropped proofs in the receiving interface. The CLI helper handles text only. Never imply a reviewer saw an image when they received a description. Remove private details, file paths and credentials. CLI arguments may be visible to local processes. Use only non-sensitive packets. Check the installed client's configuration and permissions before sending.

From the skill folder, preview first. Run only the chosen send command when authorized.

```sh
python3 scripts/peer.py agy packet.txt
python3 scripts/peer.py agy packet.txt --send
python3 scripts/peer.py claude packet.txt --model "${OPUS_MODEL_ID:?Set the verified model ID}" --send
```

Record provider, requested model, confirmed identity if returned, round, reply and outcome. Treat the response as a proposal. Inspect any suggested sources yourself. Test the most consequential objection against a proof. In the next packet include the prior claim, observed result and remaining disagreement. Ask what would reverse the recommendation. Stop when the check passes or the disagreement needs the user's taste. On a timeout or missing CLI, give the packet to the user and continue any independent work. Label the review pending.

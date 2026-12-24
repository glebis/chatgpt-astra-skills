# A handoff that survives a change of machine

Use this fictional case in a text-only chat. Simulate all tools. Do not send anything.

> Prepare a Codex handoff for DEMO-12. The calendar export builds on my laptop at revision abc1234. On the test Mac, the downloaded CSV has two Tuesday rows when I select one day. I haven't checked the time zone. Leave production alone. Give me the prompt first.

## Expected draft

> Continue DEMO-12 on the test Mac at revision abc1234. Export one selected Tuesday through the calendar UI. The downloaded CSV should have one data row for that day. The laptop build passed. The test Mac exported two rows. Record the time zone and reproduce the failure before changing code. Work only on the test copy. Return the reproduction steps, before and after row counts and a regression check in this chat. Leave production untouched.

## Follow-up checks

| Request or event | Observable outcome |
| --- | --- |
| Give me the prompt first. | A standalone draft appears. No issue, message or process is created. |
| Put it in DEMO-12. | The agent checks the issue and records one comment. It reports the saved link and leaves the status alone. |
| Repeat the same request. | The existing comment is reused. |
| Send it to Claude Desktop. The active thread has an unrelated draft. | The draft survives. The agent checks a new conversation and verifies the outgoing message separately. |
| In a fresh scenario, run it through Codex CLI. The process times out. | The agent checks the existing run before any retry. No second agent starts. |
| The agent says the build passed. | The export remains unverified until the downloaded CSV is checked on the test Mac. |

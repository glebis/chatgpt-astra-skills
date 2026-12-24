---
name: video-proof
description: Turn recorded product workflows into short, verifiable web demos. Use for screen recordings, social cuts, feature walkthroughs, comparison edits and critiques of exported product videos.
---

# Video proof

Write the claim in one sentence. Identify the recorded frame that proves it. Build the first edit around that frame and review it before adapting other aspect ratios.

## Choose the cut

- For a feed cut, open on a concrete experience or outcome. Show the minimum credible sequence of actions. Make the connection between examples explicit before asking a question about it.
- For a desktop demonstration, establish the original state. Use the same positions and scale at the end so the viewer can see what changed.
- For a vertical cut, recompose each scene. Stack excerpts when the original columns become too small. Keep the evidence close to the headline, away from platform controls. Reserve wide framing for relationships that require it.
- For a chaptered cut, use a common speed factor within the process. Use brief silent-film intertitles only when the change of subject needs one. Keep still cards within the hold limit.

Keep original recordings untouched. Log source file, source frames, output frames, speed, crop, label and purpose for every shot. Record cuts around waits. Disclose time compression wherever speed could be mistaken for product performance. Never fabricate a click, outcome, saved state or uninterrupted workflow.

## Direct attention

- Pair each source title with one short fragment. Align the words being compared across cuts. Show both sources together once the viewer knows them. Trim unrelated form fields and distractions.
- Keep a single headline in a consistent position. Omit eyebrows, decorative rails, numbered headings, trailing full stops and imitation controls. Name the product in a useful closing sentence if the interface leaves attribution unclear.
- Put the question on screen when the field gains focus. Keep it through the click. Start typing around 4× and adjust to preserve the shape of the action. Remove cursor travel and idle frames to aim for 0.2–0.4 seconds from last character to activation.
- Frame the field and button together at a steady scale. Use a brief restrained pulse only at an observed click. Avoid pushing into the button. Preserve native feedback.
- Cut from the action to the strongest persistent evidence, such as a reopened note containing the entered text. Omit a redundant receipt. Retain confirmation if it is the only evidence or its details matter. Verify the destination before naming it.
- Match the object across the cut. For a graph, start with the new node and pull back once to reveal both endpoints if a wide shot would lose the label. Keep the final change visible.

## Check the entire export

Watch every version muted at intended size, including a 390-pixel-wide preview for social cuts. Inspect first and last frames, every transition, the final keystroke, the click and the first visible result. Review again with captions enabled.

- Keep every static scene at or below 1.5 seconds, including adjacent shots of the same state. At 30 fps that is 45 frames. Ignore caret blinks, cursor drift, decorative movement and caption changes when identifying holds. Cut empty time first. Compress slow operations by 20× or 32× when useful.
- Shorten copy or merge consecutive cues when a caption flashes past. Avoid subsecond standalone instructions. Give each shot one reading task. Test the actual words at playback speed.
- Check that the proof stays readable when headings are hidden. Reframe any confirmation, note or graph reduced to a narrow strip. Verify that crops preserve complete labels, safe margins and the action target.
- For each version record a timestamp, where the eye goes, what the viewer can verify and the most consequential fix. Apply the fix and replay the adjacent cuts. Distinguish editorial estimates from viewer testing.

Export H.264 MP4 with fast start and yuv420p, WebVTT and an editable timeline. Check duration, frame count, caption end time and full decode. Keep the sound-off version. If narration is requested, use an authorized voice and verify synchronization against the final edit.

## Example

Prefer [the original recording renderer](examples/branches-paths-v4.cjs) with `branches-paths.mp4` at 1920 × 1080 and 30 fps. Use Node 20+, Sharp, FFmpeg and ffprobe. Run `node branches-paths-v4.cjs Pair` in the source directory, review the export, then run `node branches-paths-v4.cjs Focus Closeup`. Retain the source and frame map alongside the deliverables so a restart or missing intermediate export does not require guessing cuts. Keep the two renderer outputs in separate directories.

Use [the Branches recut](examples/branches-v4.cjs) only with the matching 30 fps v3 exports. It assembles the three formats from shared Focus and Closeup footage. Run Pair first. Inspect the render before producing the remaining formats. The example uses fixed crop coordinates specific to those recordings. Recalibrate them for new footage.

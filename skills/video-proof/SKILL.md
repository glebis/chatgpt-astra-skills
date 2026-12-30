---
name: video-proof
description: Turn recorded product workflows into short, verifiable web demos. Use for screen recordings, social cuts, feature walkthroughs, comparison edits and critiques of exported product videos.
---

# Video proof

Write the claim in one sentence. Identify the recorded frame that proves it. Build the first edit around that frame and review it before adapting other aspect ratios.

## Full interface verification

Decide first whether the deliverable is an internal QA receipt, a comprehensive
walkthrough, a public-facing edit, or several of these. These are separate
artifacts, not interchangeable.

- On a native-app project, use the configured dedicated test machine (for
  example a Mac mini) whenever available. Do not steal focus or change the
  user's live catalog/workspace. Verify the exact installed build/commit and
  test data; use an isolated catalog and representative actual files. Do not
  use generated pictures as proof of a real photographer's workflow. Obtain
  approval before publishing any real personal images or private data.
- Plan an end-to-end pass by real tasks, plus important failure/recovery cases.
  Show import with realistic batch sizes (100+ items where relevant), actual
  browsing, editing and export, inspect menus and shortcuts, record errors and
  verify the exported artifacts. Include actual paths/counts or dimensions
  where they prove success, redacted when sensitive. Test the current UI
  rather than reconstructing it in HTML; screenshots and mockups complement,
  but never replace, live evidence. Record which tracks were not verified.
- Keep an untouched source recording with timestamps and a per-scenario
  acceptance/evidence manifest. A useful comprehensive walkthrough walks
  through the interface, not source files, and demonstrates observed input,
  visible response and persistent result for every claimed behavior.
- Keep the raw QA recording and the edited proof distinct. Preserve real
  elapsed time for measurements and failures in the source receipt. For
  the compact edit, remove waiting and visibly disclose compression; never
  imply that sped-up footage measures application responsiveness.
- Run a layout and art-direction critique of the entire cut at intended size,
  not just a hero frame; apply fixes and recheck adjacent frames. Use the
  established art-direction and layout-rules skills when available.
- Internal test/demonstration videos, screenshots and personal images are
  **private by default**. Do not use them in a public website, release,
  repository or social post unless the user specifically approves that
  material and destination. Use cleared real footage in public-facing work.
  Never upload a private catalog or source recording merely to create proof.

## Choose the cut

- For a feed cut, open on a concrete experience or outcome. Show the minimum credible sequence of actions. Make the connection between examples explicit before asking a question about it.
- For a desktop demonstration, establish the original state. Use the same positions and scale at the end so the viewer can see what changed.
- For a vertical cut, recompose each scene. Stack excerpts when the original columns become too small. Keep the evidence close to the headline, away from platform controls. Reserve wide framing for relationships that require it.
- For a chaptered cut, use a common speed factor within the process. Use brief silent-film intertitles only when the change of subject needs one. Keep still cards within the hold limit.

When several versions are requested, offer genuinely different framing/use cases (for example 4:5 Pair, 16:9 Focus and 9:16 Closeup), while keeping the observed evidence and core message consistent. Do not generate alternative footage or decorative variants just to fill a quota.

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

- For edited proof and social cuts, keep every static scene at or below 1.5 seconds, including adjacent shots of the same state. The original uncut QA evidence retains actual waits. At 30 fps that is 45 frames. Ignore caret blinks, cursor drift, decorative movement and caption changes when identifying holds. Cut empty time first. Compress slow operations by 20× or 32× when useful.
- Shorten copy or merge consecutive cues when a caption flashes past. Avoid subsecond standalone instructions. Give each shot one reading task. Test the actual words at playback speed.
- Check that the proof stays readable when headings are hidden. Reframe any confirmation, note or graph reduced to a narrow strip. Verify that crops preserve complete labels, safe margins and the action target.
- For each version record a timestamp, where the eye goes, what the viewer can verify and the most consequential fix. Apply the fix and replay the adjacent cuts. Distinguish editorial estimates from viewer testing.

## Narration and delivery

- Lock the picture edit first. For an explicitly requested 3× cut, verify the
  source duration divided by three and the exact output duration after frame
  rounding. Do not speed up the original speech and call it narration.
- For local narration, prefer the user's configured Kokoro workflow when
  requested. Write an accurate short script to the *actual* cut duration,
  synthesize timed segments, align them with the actions and trim/pad silence
  rather than letting the narration run into nonexistent frames. Adjust the
  script or speaking rate naturally instead of forcing an overlong voice.
  Keep a muted review export and a separate narrated export. Preserve the
  original audio if requested; do not add music by default.
- Export H.264 MP4, fast start, yuv420p, with an editable timeline and WebVTT.
  Check exact video and audio durations, frame count, caption end time,
  loudness/true peak when narrated, and full audio/video decode. Listen once
  to the entire final narration at its intended speed. Distinguish machine
  checks from human listening and independent user testing.
- Deliver the requested file(s), source manifest and concise verification
  result. For approved public delivery (such as X or Threads), verify the
  final cut and caption, destination and resulting post URL; never publish
  internal proof or unrelated private source media.

## Example

Prefer [the original recording renderer](examples/branches-paths-v4.cjs) with `branches-paths.mp4` at 1920 × 1080 and 30 fps. Use Node 20+, Sharp, FFmpeg and ffprobe. Run `node branches-paths-v4.cjs Pair` in the source directory, review the export, then run `node branches-paths-v4.cjs Focus Closeup`. Retain the source and frame map alongside the deliverables so a restart or missing intermediate export does not require guessing cuts. Keep the two renderer outputs in separate directories.

Use [the Branches recut](examples/branches-v4.cjs) only with the matching 30 fps v3 exports. It assembles the three formats from shared Focus and Closeup footage. Run Pair first. Inspect the render before producing the remaining formats. The example uses fixed crop coordinates specific to those recordings. Recalibrate them for new footage.

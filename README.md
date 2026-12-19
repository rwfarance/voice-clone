# Free voice cloner

Clone a voice from a 5–10 second sample and make it say anything. It runs the open-source
[Chatterbox](https://github.com/resemble-ai/chatterbox) model (Resemble AI, MIT licence)
entirely in your browser through [Transformers.js](https://github.com/huggingface/transformers.js).
Nothing is uploaded: recordings, voices and generated audio stay on your device.

**Open it:** https://voice-clone-ev2.pages.dev/

- First visit downloads the model once (about 1.5 GB); later visits load it from the browser's cache.
- Chrome or Edge with a WebGPU-capable graphics card is fastest. Without one it runs on the
  processor, which works but takes a few minutes per sentence.
- Only clone voices you have permission to use.

## Speech patterns

When you load a voice sample, the page measures how it is spoken: pitch level and range, intonation,
pace (syllables a second), pauses, emphasis, clarity and whether phrases end rising or falling, with a
chart of the pitch contour. Each generated take is measured the same way and compared with the sample,
with suggestions to bring it closer (an Expressiveness setting, the pause between parts, or a re-timed
copy of the take that changes its pace without changing its pitch).

The measurements run in the browser: pitch with the YIN method, syllables and pauses with the method of
de Jong and Wempe (2009). On 239 test recordings the typical pitch was within a third of a semitone of
Praat's, and syllable counts tracked transcript counts closely (correlation 0.95–0.99).

## Files

- `index.html`: the whole app in one file. You can also download it and open it directly.
- `vc-coi-sw.js`: a tiny service worker that adds the cross-origin isolation headers on hosts that
  can't send them (such as GitHub Pages), so the processor mode can use several cores. The page works
  without it, just slower.

The live copy is served by Cloudflare Pages straight from this repository's `main` branch, with those
headers set, so pushing to `main` updates it within about five minutes.

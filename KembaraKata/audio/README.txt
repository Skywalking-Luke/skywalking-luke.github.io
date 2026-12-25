Kembara Kata audio clips
========================

Drop recorded clips here later. The game looks for a clip first and
falls back to Malay speech synthesis (ms-MY, then id-ID) if the file
is missing.

Naming (lowercase, no spaces):

  suku/<syllable>.mp3     e.g. suku/ba.mp3, suku/nga.mp3, suku/e.mp3
  kata/<word>.mp3         e.g. kata/bola.mp3, kata/basikal.mp3
  ayat/<id>.mp3           optional story sentences, e.g. ayat/kampung-1.mp3
  ui/<key>.mp3            optional UI lines: mula, jumpa-lagi, cuba-lagi

WAV or OGG also work if you change the extension in js/audio.js
(CLIP_EXT). Keep clips short, mono, and calm.

Bare syllables are unreliable with TTS, so suku/ clips help most.

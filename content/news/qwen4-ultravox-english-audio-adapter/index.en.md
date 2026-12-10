{
  "title": "A community adapter brings English audio input to Qwen4-35B-A3B",
  "date": "2026-12-10T09:16:07+08:00",
  "description": "An Ultravox projector adds audio input, with much higher transcription errors on varied recordings than on clean speech.",
  "translationKey": "qwen4-ultravox-english-audio-adapter",
  "source_kind": "practice",
  "topics": [
    "models",
    "open",
    "practice"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources_in_body": true,
  "cover_image": "news-assets/dec10/qwen-ultravox-wer.svg",
  "cover_alt": "Author’s BF16 word error rates: LibriSpeech clean 4.97%, other 11.24%, and Common Voice English 28.79%.",
  "cover_caption": "Graphic by xfans.me",
  "sources": [
    {
      "name": "Author’s model card",
      "url": "https://huggingface.co/ianblenke/qwen4-35b-a3b-ultravox-0.6",
      "kind": "Source"
    },
    {
      "name": "Project source",
      "url": "https://github.com/ianblenke/qwen4-35b-a3b-ultravox-0.6",
      "kind": "Source"
    }
  ],
  "card_summary": "A community adapter adds English audio input to Qwen4-35B-A3B. The author reports 4.97% word error on clean speech versus 28.79% on more varied Common Voice audio, where the model sometimes answers instead of transcribing."
}

Developer Ian Blenke released an Ultravox adapter that lets Qwen4-35B-A3B accept English audio. It is a community project, not an official Qwen update. The new artifact is the **46.1M-parameter audio projector**; the language model and Whisper encoder are separate.

---

On held-out tests using BF16 Transformers, the author reports **4.97% word error rate on LibriSpeech test-clean, 11.24% on test-other, and 28.79% on Common Voice 17 English samples**. These are different datasets, so the numbers cannot predict accuracy on a particular recording. They do show how misleading a test on clean read speech alone can be.

The author also saw the model answer or refuse some spoken sentences instead of transcribing them. For a voice app, test that behavior separately from errors caused by noise or accents. These figures are the author’s; xfans.me did not rerun the tests.

> Only the projector (46.1M parameters) is trained and released; the LLM and Whisper are not included.

[Model card and test details](https://huggingface.co/ianblenke/qwen4-35b-a3b-ultravox-0.6) · [Source code](https://github.com/ianblenke/qwen4-35b-a3b-ultravox-0.6)

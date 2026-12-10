{
  "title": "Qwen4-35B-A3B weights land on Hugging Face and ModelScope",
  "date": "2026-12-04T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "Qwen published Apache 2.0 weights and provides an official FP8 version.",
  "translationKey": "qwen4-35b-a3b-weights",
  "source_kind": "official",
  "topics": [
    "models",
    "open"
  ],
  "featured": false,
  "author": "xfans.me",
  "sources": [
    {
      "name": "Official GitHub",
      "url": "https://github.com/QwenLM/Qwen4",
      "kind": "Official"
    },
    {
      "name": "Hugging Face model card",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "kind": "Official"
    },
    {
      "name": "ModelScope",
      "url": "https://modelscope.cn/models/Qwen/Qwen4-35B-A3B",
      "kind": "Official"
    }
  ],
  "sources_in_body": true
}

On December 4, the Qwen team confirmed that Qwen4-35B-A3B weights were available to download. The model accepts image and text input, is licensed under Apache 2.0, and has an official FP8 variant.

---

The model card lists **35B language-model parameters with 3B active**, plus 20B for n-gram embeddings and 2B for multi-token prediction. The 3B figure describes active parameters, so it does not tell you how large the download is or how much memory is needed to serve the model.

Qwen lists a native context of **1,048,576 tokens** and a hybrid architecture that combines linear and sparse attention. The model card points to SGLang, vLLM, and TokenSpeed for serving, alongside local engines such as llama.cpp and Ollama. The usable context in a deployment depends on the weight format, runtime, and hardware. [Official FP8 weights](https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8)

> Qwen4-35B-A3B is now available on Hugging Face Hub and ModelScope.

[Qwen’s release notes](https://github.com/QwenLM/Qwen4) · [Hugging Face model card](https://huggingface.co/Qwen/Qwen4-35B-A3B) · [ModelScope](https://modelscope.cn/models/Qwen/Qwen4-35B-A3B)

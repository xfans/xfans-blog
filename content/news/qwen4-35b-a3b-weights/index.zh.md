{
  "title": "Qwen4-35B-A3B 开放权重，可从 Hugging Face 和魔搭下载",
  "date": "2026-12-04T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "通义官方放出 Apache 2.0 权重，并提供 FP8 版本。",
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
      "name": "官方 GitHub",
      "url": "https://github.com/QwenLM/Qwen4",
      "kind": "官方"
    },
    {
      "name": "Hugging Face 模型卡",
      "url": "https://huggingface.co/Qwen/Qwen4-35B-A3B",
      "kind": "官方"
    },
    {
      "name": "魔搭",
      "url": "https://modelscope.cn/models/Qwen/Qwen4-35B-A3B",
      "kind": "官方"
    }
  ],
  "sources_in_body": true
}

12 月 4 日，通义团队确认 Qwen4-35B-A3B 权重可以下载。这是一个支持图像和文本输入的模型，权重采用 Apache 2.0 许可，另有官方 FP8 版。

---

模型卡给出的语言模型参数口径是 **35B、每次激活 3B**，另列 20B 的 n-gram 嵌入与 2B 的多 token 预测模块。3B 说的是推理时的激活规模，不能按 3B 模型估算下载大小或部署内存。

通义列出的原生上下文是 **1,048,576 token**，推理架构混合使用线性注意力和稀疏注意力。模型卡列出 SGLang、vLLM、TokenSpeed 等服务端方案，也列出 llama.cpp、Ollama 等本地推理引擎。能否用到最大上下文取决于具体权重格式、框架和设备。[官方 FP8 权重](https://huggingface.co/Qwen/Qwen4-35B-A3B-FP8)

> Qwen4-35B-A3B is now available on Hugging Face Hub and ModelScope.

[通义官方发布记录（英文）](https://github.com/QwenLM/Qwen4) · [Hugging Face 模型卡](https://huggingface.co/Qwen/Qwen4-35B-A3B) · [魔搭](https://modelscope.cn/models/Qwen/Qwen4-35B-A3B)

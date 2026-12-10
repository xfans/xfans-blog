{
  "title": "社区给 Qwen4-35B-A3B 加上英语音频输入",
  "date": "2026-12-10T09:16:07+08:00",
  "description": "作者公开了一个 Ultravox 音频适配器，并给出干净录音和更多样录音上的转写差距。",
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
  "cover_alt": "作者 BF16 测试词错误率：LibriSpeech clean 4.97%、other 11.24%、Common Voice 英语 28.79%。",
  "cover_caption": "xfans.me 制图",
  "sources": [
    {
      "name": "作者模型卡",
      "url": "https://huggingface.co/ianblenke/qwen4-35b-a3b-ultravox-0.6",
      "kind": "出处"
    },
    {
      "name": "项目源码",
      "url": "https://github.com/ianblenke/qwen4-35b-a3b-ultravox-0.6",
      "kind": "出处"
    }
  ],
  "card_summary": "社区适配器让 Qwen4-35B-A3B 接受英语音频。作者在较清晰的测试集上测到 4.97% 词错误率，在更多样的 Common Voice 样本上是 28.79%；模型有时还会回答音频里的话而不是照录。"
}

开发者 Ian Blenke 发布了一个能给 Qwen4-35B-A3B 接上英语音频的 Ultravox 适配器。这是社区项目，不是 Qwen 官方升级；新训练并单独发布的是 **46.1M 参数的音频投影层**，语言模型和 Whisper 编码器需要另行取得。

---

作者的 BF16 Transformers 留出集测试中，**LibriSpeech test-clean 的词错误率为 4.97%，test-other 为 11.24%，Common Voice 17 英语样本为 28.79%**。这些是不同数据集，不能拿来估算任何一段新音频的准确率；但它们说明，仅看干净朗读音频很容易高估这套方法对实际录音的表现。

作者还发现，模型有时听见一段像指令的话，就开始回答或拒绝，而不是照录。这个问题很适合作为语音应用的验收项：分别测干净朗读、日常噪声、口音，以及听起来像指令的语句。以上数字来自作者，本站未复测。

> Only the projector (46.1M parameters) is trained and released; the LLM and Whisper are not included.

[模型卡与完整测试口径](https://huggingface.co/ianblenke/qwen4-35b-a3b-ultravox-0.6) · [源码](https://github.com/ianblenke/qwen4-35b-a3b-ultravox-0.6)

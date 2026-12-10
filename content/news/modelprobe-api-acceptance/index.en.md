{
  "title": "An API claims OpenAI compatibility. How do you test streaming and tool calls?",
  "date": "2026-12-09T00:00:00+08:00",
  "lastmod": "2026-12-10T00:00:00+08:00",
  "description": "Use ModelProbe and three repeatable requests to check protocol, streaming and tool calls without treating behavior as proof of model identity.",
  "translationKey": "modelprobe-api-acceptance",
  "source_kind": "practice",
  "topics": [
    "api",
    "open",
    "practice"
  ],
  "featured": false,
  "author": "xfans.me",
  "facts": [
    {
      "label": "What it does",
      "value": "Check whether an API meets your application's needs."
    },
    {
      "label": "How to try it",
      "value": "Run three checks against an endpoint you are authorized to use."
    },
    {
      "label": "Who it is for",
      "value": "Developers integrating model gateways or migrating SDKs."
    },
    {
      "label": "Limitations",
      "value": "Behavior cannot prove the exact model behind the service."
    }
  ],
  "sources": [
    {
      "name": "作者开源发布 / author post",
      "url": "https://linux.do/t/topic/3326932",
      "kind": "Source"
    },
    {
      "name": "ModelProbe 源码 / source code",
      "url": "https://github.com/james-6-23/ModelProbe",
      "kind": "Source"
    },
    {
      "name": "OpenAI API reference",
      "url": "https://developers.openai.com/api/reference/overview",
      "kind": "Source"
    }
  ]
}

An API that responds to “hello” may still fail in your streaming UI or tool loop. ModelProbe's author [introduced the open-source tester](https://linux.do/t/topic/3326932) on December 9. Use it for an initial check, then test the behavior your application actually depends on.

## Three small acceptance tests

| Check | Input | Pass condition |
| --- | --- | --- |
| Ordinary chat | Return only `hello-test` | Your chosen API protocol succeeds and the SDK reads the complete text |
| Streaming | List three fruits in short sentences | Text arrives incrementally and your client recognizes completion |
| Tool calls | Define a fake weather tool and ask for Beijing | The SDK parses the name and structured arguments, then can return the mock result and get a final answer |

See the [ModelProbe repository](https://github.com/james-6-23/ModelProbe) for supported protocols and installation. Use an authorized test endpoint and a test credential. Keep keys, authentication headers and private prompts out of screenshots and logs. Begin with a mock tool that has no side effects.

## Interpret the result

Record API type, model ID, streaming mode, time to first text, completion time, and whether the arguments passed validation. Hold the prompt and settings constant and repeat before comparing providers. Finally repeat the same workflow in the SDK your production app uses.

A behavioral probe tests compatibility; it does not establish the identity of the underlying model. This is a test plan, not an independent rating of any provider.

{
  "title": "Do you need Qwen4 to analyze a local SQLite database?",
  "date": "2026-12-09T00:00:00+08:00",
  "description": "Simon Willison queried SQLite and built a dashboard with local models. Once the models are downloaded, the workflow can run offline.",
  "translationKey": "qwen-sqlite",
  "source_kind": "practice",
  "topics": [
    "models",
    "open",
    "practice"
  ],
  "featured": true,
  "author": "xfans.me",
  "facts": [
    {
      "label": "What it does",
      "value": "Query SQLite in plain language and turn results into a dashboard."
    },
    {
      "label": "How to try it",
      "value": "Try Datasette and llama.cpp on a sanitized database."
    },
    {
      "label": "Who it is for",
      "value": "Developers who want to analyze data without uploading their database."
    },
    {
      "label": "Limitations",
      "value": "The demonstration is not a model accuracy comparison."
    }
  ],
  "sources": [
    {
      "name": "Simon Willison · YouTube",
      "url": "https://www.youtube.com/watch?v=_cUd4W6HMXI",
      "kind": "Video"
    },
    {
      "name": "Simon Willison",
      "url": "https://simonwillison.net/2026/Dec/9/running-local-llms/",
      "kind": "Source"
    },
    {
      "name": "Datasette plugin",
      "url": "https://github.com/datasette/datasette-llama-server",
      "kind": "Source"
    }
  ],
  "youtube_id": "_cUd4W6HMXI"
}

## Watch the demo first

This is Simon Willison’s original video. It shows him loading local Qwen models in Datasette, asking questions about a SQLite database, and building a small dashboard. It is a developer walkthrough, not an xfans.me benchmark.

## Run it on your own Mac

This setup is for an **Apple Silicon Mac**. Install [uv](https://docs.astral.sh/uv/getting-started/installation/) first. Initial setup needs internet access to install packages and download a model. Use the public demo data instead of a production database.

1. Make a scratch directory, download the demo database, and start Datasette:

```sh
mkdir -p qwen-datasette-demo && cd qwen-datasette-demo
curl -fL https://datasette.io/content.db -o content.db
uvx --with datasette-apps \
  --with datasette-llama-server-mac \
  --with datasette-agent \
  datasette content.db --root --internal internal.db
```

2. Open the local URL printed in the terminal. In Datasette's model management screen, install a [Qwen3.5-4B GGUF](https://huggingface.co/unsloth/Qwen3.5-4B-GGUF), confirm it is available, and enable **Available to Datasette Agent**.
3. Open Datasette Agent and select the local model. Start with **“List the tables in this database and briefly describe each one.”** Then choose a table that actually has a date column and ask **“Count its rows by month, show the SQL, and make a bar chart.”** Run the SQL separately in Datasette and compare the date range and totals with the chart.

Use `--root` only for a local demo. Once the packages, model and database are in place, the demonstrated workflow can run offline. For other platforms, follow the [plugin's installation instructions](https://github.com/datasette/datasette-llama-server) instead of copying the Mac command.

## When is the larger model worth it?

The model files used in the demo were about **2.7 GB** and **58.8 GB**. Those are download sizes, not RAM requirements. Start with 4B for table discovery and simple summaries. If it consistently mishandles joins or filters, run the same queries on Qwen4 and compare correctness, latency and memory. The original video did not benchmark the models against each other, and these steps have not been independently rerun by xfans.me.

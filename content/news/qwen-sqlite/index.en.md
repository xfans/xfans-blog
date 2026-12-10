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
      "name": "Simon Willison",
      "url": "https://simonwillison.net/2026/Dec/9/running-local-llms/",
      "kind": "Source"
    },
    {
      "name": "Datasette plugin",
      "url": "https://github.com/datasette/datasette-llama-server",
      "kind": "Source"
    }
  ]
}

## What the demo shows

Willison demonstrated using Datasette and llama.cpp with Qwen3.5-4B and Qwen4-35B-A3B to explore a local database, answer questions, and build a dashboard. The workflow can run offline after the models have been downloaded.

## Why start with the smaller model?

The demo used files of roughly 2.7 GB and 58.8 GB. Those are file sizes, not RAM requirements. Ask the smaller model for monthly totals, outliers and a chart, then check the results with SQL. If joins are consistently wrong, run the same queries on the larger model and compare accuracy, time and memory.

# @n8n-dev/n8n-nodes-amazonaws-monitoring

![amazonaws-monitoring Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-monitoring.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-monitoring)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-monitoring API integrations by hand.**

Every time you connect n8n to amazonaws-monitoring, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-monitoring took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-monitoring
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-monitoring`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-monitoring API** → paste your API key
3. Drag the **amazonaws-monitoring** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (76 operations)</summary>

- Get Delete Alarms
- Post Delete Alarms
- Get Delete Anomaly Detector
- Post Delete Anomaly Detector
- Get Delete Dashboards
- Post Delete Dashboards
- Get Delete Insight Rules
- Post Delete Insight Rules
- Get Delete Metric Stream
- Post Delete Metric Stream
- Get Describe Alarm History
- Post Describe Alarm History
- Get Describe Alarms
- Post Describe Alarms
- Get Describe Alarms For Metric
- Post Describe Alarms For Metric
- Get Describe Anomaly Detectors
- Post Describe Anomaly Detectors
- Get Describe Insight Rules
- Post Describe Insight Rules
- Get Disable Alarm Actions
- Post Disable Alarm Actions
- Get Disable Insight Rules
- Post Disable Insight Rules
- Get Enable Alarm Actions
- Post Enable Alarm Actions
- Get Enable Insight Rules
- Post Enable Insight Rules
- Get Get Dashboard
- Post Get Dashboard
- Get Get Insight Rule Report
- Post Get Insight Rule Report
- Get Get Metric Data
- Post Get Metric Data
- Get Get Metric Statistics
- Post Get Metric Statistics
- Get Get Metric Stream
- Post Get Metric Stream
- Get Get Metric Widget Image
- Post Get Metric Widget Image
- Get List Dashboards
- Post List Dashboards
- Get List Managed Insight Rules
- Post List Managed Insight Rules
- Get List Metric Streams
- Post List Metric Streams
- Get List Metrics
- Post List Metrics
- Get List Tags For Resource
- Post List Tags For Resource
- Get Put Anomaly Detector
- Post Put Anomaly Detector
- Get Put Composite Alarm
- Post Put Composite Alarm
- Get Put Dashboard
- Post Put Dashboard
- Get Put Insight Rule
- Post Put Insight Rule
- Get Put Managed Insight Rules
- Post Put Managed Insight Rules
- Get Put Metric Alarm
- Post Put Metric Alarm
- Get Put Metric Data
- Post Put Metric Data
- Get Put Metric Stream
- Post Put Metric Stream
- Get Set Alarm State
- Post Set Alarm State
- Get Start Metric Streams
- Post Start Metric Streams
- Get Stop Metric Streams
- Post Stop Metric Streams
- Get Tag Resource
- Post Tag Resource
- Get Untag Resource
- Post Untag Resource

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-monitoring docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-monitoring OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-monitoring** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-monitoring API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)

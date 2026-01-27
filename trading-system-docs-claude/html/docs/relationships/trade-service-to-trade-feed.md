---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-service-to-trade-feed
id: "trade-service-to-trade-feed"
title: "Trade Service To Trade Feed"
---

# Trade Service To Trade Feed

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-service-to-trade-feed</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Publishes trade events for real-time distribution</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>WebSocket</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
trade-service -- Connects --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Key</th>
            <th>Value</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th>Connection Type</th>
            <td>WebSocket</td>
        </tr>
        <tr>
            <th>Message Format</th>
            <td>JSON</td>
        </tr>
        <tr>
            <th>Event Types</th>
            <td>trade-created, trade-updated, position-updated</td>
        </tr>
        <tr>
            <th>Reliability</th>
            <td>at-least-once</td>
        </tr>
        <tr>
            <th>Monitoring</th>
            <td>event-publication-metrics</td>
        </tr>
        </tbody>
    </table>
</div>

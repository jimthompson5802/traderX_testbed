---
architecture: ../../../../trader-system.architecture.json
relationship-id: web-front-end-to-trade-feed
id: "web-front-end-to-trade-feed"
title: "Web Front End To Trade Feed"
---

# Web Front End To Trade Feed

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>web-front-end-to-trade-feed</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Subscribes to real-time position and trade updates via</td>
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
node_web-front-end -- Connects --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

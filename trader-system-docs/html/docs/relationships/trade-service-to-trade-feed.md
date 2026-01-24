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
            <td>Publishes validated trades to</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>SocketIO</td>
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
<p class="empty-message">No metadata defined.</p>

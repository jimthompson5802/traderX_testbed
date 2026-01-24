---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-processor-to-trade-feed
id: "trade-processor-to-trade-feed"
title: "Trade Processor To Trade Feed"
---

# Trade Processor To Trade Feed

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-processor-to-trade-feed</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Consumes trade messages from and publishes position updates to</td>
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
trade-processor -- Connects --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

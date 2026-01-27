---
architecture: ../../../../trader-system.architecture.json
relationship-id: market-data-to-trade-feed
id: "market-data-to-trade-feed"
title: "Market Data To Trade Feed"
---

# Market Data To Trade Feed

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>market-data-to-trade-feed</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>External market data providers publish to trade feed</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
market-data-provider -- Interacts --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

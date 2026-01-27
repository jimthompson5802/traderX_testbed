---
architecture: ../../../../trader-system.architecture.json
node-id: market-data-provider
id: "market-data-provider"
title: "Market Data Provider"
---

# Market Data Provider

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>market-data-provider</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Market Data Provider</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>External systems providing market data and trade information to the trading system</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>actor</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
market-data-provider[market-data-provider]:::highlight;
market-data-provider -- Interacts --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

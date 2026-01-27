---
architecture: ../../../../trader-system.architecture.json
flow-id: external-market-data-flow
id: "external-market-data-flow"
title: "External Market Data Flow"
---

# External Market Data Flow

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>external-market-data-flow</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>External Market Data Flow</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>External market data providers publish price and trade data to the system</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Market Data Provider ->> Trade Feed: External market data provider publishes market events to trade feed
    Trade Feed -->> Ingress Gateway: Trade feed distributes market data through gateway
    Ingress Gateway -->> Web Frontend Angular: Gateway forwards market data to connected web clients
```



## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

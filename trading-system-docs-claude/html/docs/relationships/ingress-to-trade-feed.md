---
architecture: ../../../../trader-system.architecture.json
relationship-id: ingress-to-trade-feed
id: "ingress-to-trade-feed"
title: "Ingress To Trade Feed"
---

# Ingress To Trade Feed

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress-to-trade-feed</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards WebSocket connections for real-time trade updates</td>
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
ingress -- Connects --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

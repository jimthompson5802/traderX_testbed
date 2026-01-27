---
architecture: ../../../../trader-system.architecture.json
relationship-id: ingress-to-trade-service
id: "ingress-to-trade-service"
title: "Ingress To Trade Service"
---

# Ingress To Trade Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress-to-trade-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards trade execution requests</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>HTTP</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
ingress -- Connects --> trade-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

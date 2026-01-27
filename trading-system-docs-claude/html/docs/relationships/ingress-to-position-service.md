---
architecture: ../../../../trader-system.architecture.json
relationship-id: ingress-to-position-service
id: "ingress-to-position-service"
title: "Ingress To Position Service"
---

# Ingress To Position Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress-to-position-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards position query requests</td>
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
ingress -- Connects --> position-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

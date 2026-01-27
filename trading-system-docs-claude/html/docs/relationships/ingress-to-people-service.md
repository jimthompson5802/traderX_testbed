---
architecture: ../../../../trader-system.architecture.json
relationship-id: ingress-to-people-service
id: "ingress-to-people-service"
title: "Ingress To People Service"
---

# Ingress To People Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress-to-people-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards user management requests</td>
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
ingress -- Connects --> people-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

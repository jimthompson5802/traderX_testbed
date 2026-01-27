---
architecture: ../../../../trader-system.architecture.json
relationship-id: ingress-to-account-service
id: "ingress-to-account-service"
title: "Ingress To Account Service"
---

# Ingress To Account Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress-to-account-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards account management requests</td>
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
ingress -- Connects --> account-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

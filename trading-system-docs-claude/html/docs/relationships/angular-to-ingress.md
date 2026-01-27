---
architecture: ../../../../trader-system.architecture.json
relationship-id: angular-to-ingress
id: "angular-to-ingress"
title: "Angular To Ingress"
---

# Angular To Ingress

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>angular-to-ingress</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Routes requests to backend services through API gateway</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>HTTPS</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
web-frontend-angular -- Connects --> ingress;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

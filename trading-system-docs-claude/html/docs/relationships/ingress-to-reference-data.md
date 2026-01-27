---
architecture: ../../../../trader-system.architecture.json
relationship-id: ingress-to-reference-data
id: "ingress-to-reference-data"
title: "Ingress To Reference Data"
---

# Ingress To Reference Data

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress-to-reference-data</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Forwards reference data queries</td>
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
ingress -- Connects --> reference-data;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

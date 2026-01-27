---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-service-to-reference-data
id: "trade-service-to-reference-data"
title: "Trade Service To Reference Data"
---

# Trade Service To Reference Data

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-service-to-reference-data</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Validates security symbols and reference data</td>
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
trade-service -- Connects --> reference-data;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

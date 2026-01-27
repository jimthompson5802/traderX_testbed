---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-service-to-people-service
id: "trade-service-to-people-service"
title: "Trade Service To People Service"
---

# Trade Service To People Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-service-to-people-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Resolves user information for trade authorization</td>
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
trade-service -- Connects --> people-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-service-to-account-service
id: "trade-service-to-account-service"
title: "Trade Service To Account Service"
---

# Trade Service To Account Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-service-to-account-service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Validates account information for trade execution</td>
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
trade-service -- Connects --> account-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

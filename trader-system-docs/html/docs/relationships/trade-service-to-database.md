---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-service-to-database
id: "trade-service-to-database"
title: "Trade Service To Database"
---

# Trade Service To Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-service-to-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Validates trades against data in</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>JDBC</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
trade-service -- Connects --> database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

---
architecture: ../../../../trader-system.architecture.json
relationship-id: trade-processor-to-database
id: "trade-processor-to-database"
title: "Trade Processor To Database"
---

# Trade Processor To Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-processor-to-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Persists processed trades and positions to</td>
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
trade-processor -- Connects --> database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

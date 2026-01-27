---
architecture: ../../../../trader-system.architecture.json
relationship-id: account-service-to-database
id: "account-service-to-database"
title: "Account Service To Database"
---

# Account Service To Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>account-service-to-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Manages account data persistence and retrieval</td>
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
account-service -- Connects --> database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

---
architecture: ../../../../trader-system.architecture.json
relationship-id: position-service-to-database
id: "position-service-to-database"
title: "Position Service To Database"
---

# Position Service To Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>position-service-to-database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Manages position data persistence and retrieval</td>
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
position-service -- Connects --> database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

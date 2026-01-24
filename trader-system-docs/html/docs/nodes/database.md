---
architecture: ../../../../trader-system.architecture.json
node-id: database
id: "database"
title: "Database"
---

# Database

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>database</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Database</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>H2 database with TCP server for storing accounts, trades and positions</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>database</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Unique Id</th>
            <th>Host</th>
            <th>Port</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <td>database-tcp</td>
            <td></td>
            <td>18082</td>
        </tr>
        <tr>
            <td>database-pg</td>
            <td></td>
            <td>18083</td>
        </tr>
        <tr>
            <td>database-web</td>
            <td></td>
            <td>18084</td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
database[database]:::highlight;
account-service -- Connects --> database;
position-service -- Connects --> database;
trade-service -- Connects --> database;
trade-processor -- Connects --> database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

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
            <td>H2 Database serving as centralized data store for accounts, positions, trades, and user-account associations</td>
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
            <td>database-postgresql</td>
            <td></td>
            <td>18083</td>
        </tr>
        <tr>
            <td>database-web-console</td>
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
trade-service -- Connects --> database;
account-service -- Connects --> database;
position-service -- Connects --> database;
trade-processor -- Connects --> database;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<div class="table-container">
    <table>
        <thead>
        <tr>
            <th>Key</th>
            <th>Value</th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th>Database Type</th>
            <td>H2</td>
        </tr>
        <tr>
            <th>Mode</th>
            <td>server</td>
        </tr>
        <tr>
            <th>Owner</th>
            <td>Database Administration Team</td>
        </tr>
        <tr>
            <th>Schema Version</th>
            <td>1.0</td>
        </tr>
        <tr>
            <th>Deployment</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Container Image</b></td>
                            <td>
                                ghcr.io/finos/traderx/database
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Replicas</b></td>
                            <td>
                                1
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Restart Policy</b></td>
                            <td>
                                Always
                                    </td>
                        </tr>
                        </tbody>
                    </table>        </td>
        </tr>
        <tr>
            <th>Tables</th>
            <td>Accounts, Positions, Trades, AccountUsers</td>
        </tr>
        <tr>
            <th>Business Criticality</th>
            <td>critical</td>
        </tr>
        <tr>
            <th>Data Classification</th>
            <td>confidential</td>
        </tr>
        <tr>
            <th>Backup Strategy</th>
            <td>daily-snapshots</td>
        </tr>
        <tr>
            <th>Retention Period</th>
            <td>7-years</td>
        </tr>
        </tbody>
    </table>
</div>

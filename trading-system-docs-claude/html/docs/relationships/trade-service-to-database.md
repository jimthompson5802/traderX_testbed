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
            <td>Persists trade records and queries trade history</td>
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
            <th>Connection Type</th>
            <td>JDBC</td>
        </tr>
        <tr>
            <th>Connection Pool Size</th>
            <td>20</td>
        </tr>
        <tr>
            <th>Connection Timeout</th>
            <td>30s</td>
        </tr>
        <tr>
            <th>Idle Timeout</th>
            <td>10m</td>
        </tr>
        <tr>
            <th>Max Lifetime</th>
            <td>30m</td>
        </tr>
        <tr>
            <th>Operations</th>
            <td>INSERT, UPDATE, SELECT</td>
        </tr>
        <tr>
            <th>Performance Sla</th>
            <td>&lt; 100ms p95</td>
        </tr>
        <tr>
            <th>Monitoring</th>
            <td>connection-pool-metrics</td>
        </tr>
        </tbody>
    </table>
</div>

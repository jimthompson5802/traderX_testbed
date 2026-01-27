---
architecture: ../../../../trader-system.architecture.json
node-id: trader-users
id: "trader-users"
title: "Trader Users"
---

# Trader Users

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trader-users</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Trader Users</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>End users who interact with the system through web interfaces to manage accounts, view positions, and execute trades</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>actor</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
<p class="empty-message">No interfaces defined.</p>

## Related Nodes
```mermaid
graph TD;
trader-users[trader-users]:::highlight;
trader-users -- Interacts --> web-frontend-angular;
trader-users -- Interacts --> web-frontend-react;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

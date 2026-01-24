---
architecture: ../../../../trader-system.architecture.json
flow-id: account-management-flow
id: "account-management-flow"
title: "Account Management Flow"
---

# Account Management Flow

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>account-management-flow</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Account Management Flow</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Creating and managing trading accounts with user associations</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Web Front End ->> People Service: Retrieves list of valid users for account ownership
    Web Front End ->> Account Service: Submits account creation or update request
    Account Service ->> People Service: Validates user identity for account association
    Account Service ->> Database: Persists account information and user associations
    Account Service -->> Web Front End: Retrieves updated account list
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
            <th>Business Owner</th>
            <td>Account Operations</td>
        </tr>
        <tr>
            <th>User Roles</th>
            <td>account managers, administrators</td>
        </tr>
        <tr>
            <th>Criticality</th>
            <td>medium</td>
        </tr>
        </tbody>
    </table>
</div>

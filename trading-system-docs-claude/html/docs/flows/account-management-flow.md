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
    Trader Users ->> Web Frontend Angular: Administrator creates or updates account information
    Web Frontend Angular ->> Ingress Gateway: Account management request sent to gateway
    Ingress Gateway ->> Account Service: Gateway routes account management to account service
    Account Service ->> Database: Account service persists account and user association data
    Account Service -->> Ingress Gateway: Confirmation returned through gateway
    Ingress Gateway -->> Web Frontend Angular: Gateway returns confirmation to frontend
```



## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

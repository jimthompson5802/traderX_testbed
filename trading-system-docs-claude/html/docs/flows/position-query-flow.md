---
architecture: ../../../../trader-system.architecture.json
flow-id: position-query-flow
id: "position-query-flow"
title: "Position Query Flow"
---

# Position Query Flow

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>position-query-flow</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Position Query Flow</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>User retrieves current positions for their trading account</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Trader Users ->> Web Frontend Angular: Trader requests position view for account
    Web Frontend Angular ->> Ingress Gateway: Position query sent to API gateway
    Ingress Gateway ->> Position Service: Gateway routes position query to position service
    Position Service ->> Database: Position service retrieves current positions from database
    Position Service -->> Ingress Gateway: Position data returned through gateway
    Ingress Gateway -->> Web Frontend Angular: Gateway returns position data to frontend
```



## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

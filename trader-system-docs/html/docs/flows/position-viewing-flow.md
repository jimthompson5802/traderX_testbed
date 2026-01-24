---
architecture: ../../../../trader-system.architecture.json
flow-id: position-viewing-flow
id: "position-viewing-flow"
title: "Position Viewing Flow"
---

# Position Viewing Flow

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>position-viewing-flow</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Position Viewing Flow</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Retrieving current positions and trade history with real-time updates</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Web Front End ->> Position Service: Requests positions and trade history for selected account
    Position Service ->> Database: Queries positions and trades from database
    Position Service -->> Web Front End: Receives initial positions and trade blotter data
    Web Front End ->> Trade Feed: Subscribes to real-time position and trade updates for account
    Trade Processor ->> Trade Feed: Publishes position changes as trades are processed
    Trade Feed -->> Web Front End: Receives and displays real-time position updates in blotter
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
            <td>Trading Operations</td>
        </tr>
        <tr>
            <th>User Roles</th>
            <td>traders, portfolio managers</td>
        </tr>
        <tr>
            <th>Refresh Mode</th>
            <td>real-time via WebSocket</td>
        </tr>
        <tr>
            <th>Criticality</th>
            <td>high</td>
        </tr>
        </tbody>
    </table>
</div>

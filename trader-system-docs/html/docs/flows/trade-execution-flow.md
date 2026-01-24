---
architecture: ../../../../trader-system.architecture.json
flow-id: trade-execution-flow
id: "trade-execution-flow"
title: "Trade Execution Flow"
---

# Trade Execution Flow

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-execution-flow</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Trade Execution Flow</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>End-to-end trade execution process from order submission through validation, processing, and settlement with real-time position updates</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Web Front End ->> Trade Service: User submits trade order through web interface
    Trade Service ->> Reference Data Service: Validates security symbol exists in reference data
    Trade Service ->> Account Service: Validates account exists and is accessible
    Trade Service ->> Trade Feed: Publishes validated trade order to message bus
    Trade Feed -->> Trade Processor: Consumes trade order from message bus
    Trade Processor ->> Database: Persists trade with state transitions #40;New → Processing → Settled#41;
    Trade Processor ->> Database: Updates position based on trade side and quantity
    Trade Processor ->> Trade Feed: Publishes updated trade status to message bus
    Trade Processor ->> Trade Feed: Publishes updated position to message bus
    Trade Feed -->> Web Front End: Receives real-time trade and position updates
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
            <th>Sla</th>
            <td>&lt; 500ms end-to-end</td>
        </tr>
        <tr>
            <th>Trade States</th>
            <td>New, Processing, Settled, Cancelled</td>
        </tr>
        <tr>
            <th>Criticality</th>
            <td>high</td>
        </tr>
        <tr>
            <th>Real Time</th>
            <td>true</td>
        </tr>
        </tbody>
    </table>
</div>

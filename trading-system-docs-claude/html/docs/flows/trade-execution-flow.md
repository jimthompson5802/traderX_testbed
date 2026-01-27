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
            <td>End-to-end process for executing a trade from user submission through validation, persistence, and real-time distribution</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Trader Users ->> Web Frontend Angular: Trader submits trade order through web interface
    Web Frontend Angular ->> Ingress Gateway: Trade order sent to API gateway
    Ingress Gateway ->> Trade Service: Gateway routes trade order to trade service
    Trade Service ->> Account Service: Trade service validates account exists and has authorization
    Trade Service ->> People Service: Trade service validates user permissions for account
    Trade Service ->> Reference Data Service: Trade service validates security symbol and instrument data
    Trade Service ->> Database: Trade service persists trade record with 'New' state
    Trade Service ->> Trade Feed: Trade service publishes trade event to feed for distribution
    Trade Processor ->> Trade Feed: Trade processor consumes trade event
    Trade Processor ->> Database: Trade processor updates trade state and position records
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
            <th>Business Process</th>
            <td>Trade Execution</td>
        </tr>
        <tr>
            <th>Sla</th>
            <td>&lt; 500ms end-to-end</td>
        </tr>
        <tr>
            <th>Throughput</th>
            <td>10,000 trades/second peak</td>
        </tr>
        <tr>
            <th>Availability</th>
            <td>99.99%</td>
        </tr>
        <tr>
            <th>Recovery Time</th>
            <td>&lt; 30 seconds</td>
        </tr>
        <tr>
            <th>Compliance</th>
            <td>MiFID II, FINRA, SOX</td>
        </tr>
        <tr>
            <th>Audit Trail</th>
            <td>required</td>
        </tr>
        <tr>
            <th>Monitoring</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Metrics</b></td>
                            <td>latency, throughput, error-rate</td>
                        </tr>
                        <tr>
                            <td><b>Alerts</b></td>
                            <td>high-latency, failed-trades, circuit-breaker</td>
                        </tr>
                        </tbody>
                    </table>        </td>
        </tr>
        </tbody>
    </table>
</div>

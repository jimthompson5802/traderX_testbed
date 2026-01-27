---
architecture: ../../../../trader-system.architecture.json
flow-id: realtime-trade-updates-flow
id: "realtime-trade-updates-flow"
title: "Real-time Trade Updates Flow"
---

# Real-time Trade Updates Flow

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>realtime-trade-updates-flow</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Real-time Trade Updates Flow</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Real-time distribution of trade and position updates to connected web clients via WebSocket</td>
        </tr>
        </tbody>
    </table>
</div>

## Sequence Diagram
```mermaid
sequenceDiagram
    Trader Users ->> Web Frontend Angular: Trader opens web interface and establishes WebSocket connection
    Web Frontend Angular ->> Ingress Gateway: WebSocket connection request sent to gateway
    Ingress Gateway ->> Trade Feed: Gateway upgrades connection and routes to trade feed
    Trade Service ->> Trade Feed: Trade events published to feed when trades execute
    Trade Feed -->> Ingress Gateway: Trade feed pushes updates through gateway
    Ingress Gateway -->> Web Frontend Angular: Gateway forwards real-time updates to web client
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
            <td>Platform Infrastructure Team</td>
        </tr>
        <tr>
            <th>Business Process</th>
            <td>Real-time Market Data Distribution</td>
        </tr>
        <tr>
            <th>Sla</th>
            <td>&lt; 100ms message latency</td>
        </tr>
        <tr>
            <th>Throughput</th>
            <td>50,000 messages/second peak</td>
        </tr>
        <tr>
            <th>Concurrent Connections</th>
            <td>10,000 max</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>WebSocket</td>
        </tr>
        <tr>
            <th>Message Delivery</th>
            <td>at-least-once</td>
        </tr>
        </tbody>
    </table>
</div>

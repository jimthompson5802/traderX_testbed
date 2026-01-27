---
architecture: ../../../../trader-system.architecture.json
node-id: trade-feed
id: "trade-feed"
title: "Trade Feed"
---

# Trade Feed

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-feed</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Trade Feed</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Real-time publish-subscribe server for trade events using WebSocket-based communication for incremental trade and position updates</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>service</td>
        </tr>
        </tbody>
    </table>
</div>

## Interfaces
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
            <td><b>Unique Id</b></td>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Value</b></td>
                            <td>
                                trade-feed-websocket
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Unique Id</b></td>
                            <td>
                                unique-id
                                    </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        <tr>
            <td><b>Port</b></td>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Value</b></td>
                            <td>
                                18086
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Unique Id</b></td>
                            <td>
                                port
                                    </td>
                        </tr>
                        </tbody>
                    </table>
            </td>
        </tr>
        </tbody>
    </table>
</div>

## Related Nodes
```mermaid
graph TD;
trade-feed[trade-feed]:::highlight;
ingress -- Connects --> trade-feed;
trade-service -- Connects --> trade-feed;
trade-processor -- Connects --> trade-feed;
market-data-provider -- Interacts --> trade-feed;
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
            <th>Version</th>
            <td>1.0.0</td>
        </tr>
        <tr>
            <th>Owner</th>
            <td>Platform Infrastructure Team</td>
        </tr>
        <tr>
            <th>Runtime</th>
            <td>Node.js 22</td>
        </tr>
        <tr>
            <th>Framework</th>
            <td>Express + Socket.IO</td>
        </tr>
        <tr>
            <th>Deployment</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Container Image</b></td>
                            <td>
                                ghcr.io/finos/traderx/trade-feed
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
            <th>Messaging Pattern</th>
            <td>publish-subscribe</td>
        </tr>
        <tr>
            <th>Protocol</th>
            <td>WebSocket</td>
        </tr>
        <tr>
            <th>Business Criticality</th>
            <td>critical</td>
        </tr>
        <tr>
            <th>Throughput</th>
            <td>10,000 events/second peak</td>
        </tr>
        </tbody>
    </table>
</div>

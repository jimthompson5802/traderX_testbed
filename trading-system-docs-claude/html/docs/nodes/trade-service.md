---
architecture: ../../../../trader-system.architecture.json
node-id: trade-service
id: "trade-service"
title: "Trade Service"
---

# Trade Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>trade-service</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Trade Service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Orchestrates trade execution, coordinating with People Service, Account Service, Reference Data Service, and Trade Feed</td>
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
                                trade-service-api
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
                                18092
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
trade-service[trade-service]:::highlight;
ingress -- Connects --> trade-service;
trade-service -- Connects --> account-service;
trade-service -- Connects --> people-service;
trade-service -- Connects --> reference-data;
trade-service -- Connects --> trade-feed;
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
            <th>Version</th>
            <td>0.0.1-SNAPSHOT</td>
        </tr>
        <tr>
            <th>Owner</th>
            <td>Trade Execution Team</td>
        </tr>
        <tr>
            <th>Runtime</th>
            <td>Java 21</td>
        </tr>
        <tr>
            <th>Framework</th>
            <td>Spring Boot 3.5.7</td>
        </tr>
        <tr>
            <th>Deployment</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Container Image</b></td>
                            <td>
                                ghcr.io/finos/traderx/trade-service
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
            <th>Dependencies</th>
            <td>Socket.IO client, H2 Database</td>
        </tr>
        <tr>
            <th>Business Criticality</th>
            <td>critical</td>
        </tr>
        <tr>
            <th>Data Classification</th>
            <td>confidential</td>
        </tr>
        <tr>
            <th>Sla</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Availability</b></td>
                            <td>
                                99.9%
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Response Time</b></td>
                            <td>
                                &lt; 500ms p95
                                    </td>
                        </tr>
                        </tbody>
                    </table>        </td>
        </tr>
        </tbody>
    </table>
</div>

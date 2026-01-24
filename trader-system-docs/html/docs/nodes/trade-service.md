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
            <td>Java/Spring Boot REST service for accepting and validating new trades</td>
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
trade-service -- Connects --> database;
trade-service -- Connects --> people-service;
trade-service -- Connects --> account-service;
trade-service -- Connects --> reference-data;
trade-service -- Connects --> trade-feed;
node_web-front-end -- Connects --> trade-service;
ingress -- Connects --> trade-service;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

---
architecture: ../../../../trader-system.architecture.json
node-id: account-service
id: "account-service"
title: "Account Service"
---

# Account Service

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>account-service</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Account Service</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Provides CRUD functionality for managing trading accounts with REST APIs and Swagger documentation</td>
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
                                account-service-api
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
                                18088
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
account-service[account-service]:::highlight;
ingress -- Connects --> account-service;
trade-service -- Connects --> account-service;
account-service -- Connects --> database;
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
            <td>Account Management Team</td>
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
                                ghcr.io/finos/traderx/account-service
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
            <th>Business Criticality</th>
            <td>high</td>
        </tr>
        <tr>
            <th>Data Classification</th>
            <td>confidential</td>
        </tr>
        </tbody>
    </table>
</div>

---
architecture: ../../../../trader-system.architecture.json
node-id: ingress
id: "ingress"
title: "Ingress Gateway"
---

# Ingress Gateway

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>ingress</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Ingress Gateway</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Nginx reverse proxy and API gateway routing all external traffic to appropriate services with WebSocket upgrade support</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>network</td>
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
                                ingress-public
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
                                8080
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
ingress[ingress]:::highlight;
web-frontend-angular -- Connects --> ingress;
web-frontend-react -- Connects --> ingress;
ingress -- Connects --> account-service;
ingress -- Connects --> position-service;
ingress -- Connects --> trade-service;
ingress -- Connects --> people-service;
ingress -- Connects --> reference-data;
ingress -- Connects --> trade-feed;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

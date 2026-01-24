---
architecture: ../../../../trader-system.architecture.json
node-id: web-front-end
id: "web-front-end"
title: "Web Front End"
---

# Web Front End

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>web-front-end</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Web Front End</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Angular-based GUI for executing trades, viewing positions, and managing accounts</td>
        </tr>
        <tr>
            <th>Node Type</th>
            <td>webclient</td>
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
                                web-front-end-http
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
                                18093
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
node_web-front-end[web-front-end]:::highlight;
node_web-front-end -- Connects --> account-service;
node_web-front-end -- Connects --> position-service;
node_web-front-end -- Connects --> trade-service;
node_web-front-end -- Connects --> people-service;
node_web-front-end -- Connects --> reference-data;
node_web-front-end -- Connects --> trade-feed;
ingress -- Connects --> node_web-front-end;
classDef highlight fill:#f2bbae;
```

## Controls
_No controls defined._

## Metadata
<p class="empty-message">No metadata defined.</p>

---
architecture: ../../../../trader-system.architecture.json
node-id: web-frontend-angular
id: "web-frontend-angular"
title: "Web Frontend Angular"
---

# Web Frontend Angular

## Details
<div class="table-container">
    <table>
        <tbody>
        <tr>
            <th>Unique Id</th>
            <td>web-frontend-angular</td>
        </tr>
        <tr>
            <th>Name</th>
            <td>Web Frontend Angular</td>
        </tr>
        <tr>
            <th>Description</th>
            <td>Primary production web UI providing account selection, trade blotter, position viewing, trade initiation, and account administration</td>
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
                                angular-frontend-ui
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
web-frontend-angular[web-frontend-angular]:::highlight;
trader-users -- Interacts --> web-frontend-angular;
web-frontend-angular -- Connects --> ingress;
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
            <td>0.1.0</td>
        </tr>
        <tr>
            <th>Owner</th>
            <td>UI/UX Team</td>
        </tr>
        <tr>
            <th>Framework</th>
            <td>Angular 18</td>
        </tr>
        <tr>
            <th>Language</th>
            <td>TypeScript</td>
        </tr>
        <tr>
            <th>Ui Libraries</th>
            <td>Bootstrap, ag-Grid</td>
        </tr>
        <tr>
            <th>Deployment</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Container Image</b></td>
                            <td>
                                ghcr.io/finos/traderx/web-front-end-angular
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
            <th>Features</th>
            <td>Account selection, Trade blotter, Position viewing, Trade initiation, Account administration</td>
        </tr>
        <tr>
            <th>Business Criticality</th>
            <td>high</td>
        </tr>
        </tbody>
    </table>
</div>

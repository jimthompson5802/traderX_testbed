---
architecture: ../../../trader-system.architecture.json
id: index
title: Welcome to CALM Documentation
sidebar_position: 1
slug: /
---

# Welcome to CALM Documentation

This documentation is generated from the **CALM Architecture-as-Code** model.

## High Level Architecture
```mermaid
%%{init: {"flowchart": {"htmlLabels": false}}}%%
flowchart TB
classDef boundary fill:#f8fafc,stroke:#64748b,stroke-dasharray: 5 4,stroke-width:2px,color:#000;
classDef node fill:#ffffff,stroke:#1f2937,stroke-width:1px,color:#000;
classDef iface fill:#f1f5f9,stroke:#64748b,stroke-width:1px,font-size:10px,color:#000;
classDef highlight fill:#fef3c7,stroke:#f59e0b,stroke-width:2px,color:#000;


    account-service["Account Service"]:::node
    database["Database"]:::node
    ingress["Ingress Gateway"]:::node
    market-data-provider["Market Data Provider"]:::node
    people-service["People Service"]:::node
    position-service["Position Service"]:::node
    reference-data["Reference Data Service"]:::node
    trade-feed["Trade Feed"]:::node
    trade-processor["Trade Processor"]:::node
    trade-service["Trade Service"]:::node
    trader-users["Trader Users"]:::node
    web-frontend-angular["Web Frontend Angular"]:::node
    web-frontend-react["Web Frontend React"]:::node

    trader-users -->|Traders interact with the Angular web interface| web-frontend-angular
    trader-users -->|Traders interact with the React web interface| web-frontend-react
    web-frontend-angular -->|Routes requests to backend services through API gateway| ingress
    web-frontend-react -->|Routes requests to backend services through API gateway| ingress
    ingress -->|Forwards account management requests| account-service
    ingress -->|Forwards position query requests| position-service
    ingress -->|Forwards trade execution requests| trade-service
    ingress -->|Forwards user management requests| people-service
    ingress -->|Forwards reference data queries| reference-data
    ingress -->|Forwards WebSocket connections for real-time trade updates| trade-feed
    trade-service -->|Validates account information for trade execution| account-service
    trade-service -->|Resolves user information for trade authorization| people-service
    trade-service -->|Validates security symbols and reference data| reference-data
    trade-service -->|Publishes trade events for real-time distribution| trade-feed
    trade-service -->|Persists trade records and queries trade history| database
    account-service -->|Manages account data persistence and retrieval| database
    position-service -->|Manages position data persistence and retrieval| database
    trade-processor -->|Subscribes to trade events for asynchronous processing| trade-feed
    trade-processor -->|Updates trade state and position records| database
    market-data-provider -->|External market data providers publish to trade feed| trade-feed



```

## Nodes
- [Account Service](nodes/account-service)
- [Position Service](nodes/position-service)
- [Trade Service](nodes/trade-service)
- [People Service](nodes/people-service)
- [Reference Data Service](nodes/reference-data)
- [Trade Feed](nodes/trade-feed)
- [Trade Processor](nodes/trade-processor)
- [Database](nodes/database)
- [Web Frontend Angular](nodes/web-frontend-angular)
- [Web Frontend React](nodes/web-frontend-react)
- [Ingress Gateway](nodes/ingress)
- [Trader Users](nodes/trader-users)
- [Market Data Provider](nodes/market-data-provider)

## Relationships
- [Trader Users To Angular](relationships/trader-users-to-angular)
- [Trader Users To React](relationships/trader-users-to-react)
- [Angular To Ingress](relationships/angular-to-ingress)
- [React To Ingress](relationships/react-to-ingress)
- [Ingress To Account Service](relationships/ingress-to-account-service)
- [Ingress To Position Service](relationships/ingress-to-position-service)
- [Ingress To Trade Service](relationships/ingress-to-trade-service)
- [Ingress To People Service](relationships/ingress-to-people-service)
- [Ingress To Reference Data](relationships/ingress-to-reference-data)
- [Ingress To Trade Feed](relationships/ingress-to-trade-feed)
- [Trade Service To Account Service](relationships/trade-service-to-account-service)
- [Trade Service To People Service](relationships/trade-service-to-people-service)
- [Trade Service To Reference Data](relationships/trade-service-to-reference-data)
- [Trade Service To Trade Feed](relationships/trade-service-to-trade-feed)
- [Trade Service To Database](relationships/trade-service-to-database)
- [Account Service To Database](relationships/account-service-to-database)
- [Position Service To Database](relationships/position-service-to-database)
- [Trade Processor To Trade Feed](relationships/trade-processor-to-trade-feed)
- [Trade Processor To Database](relationships/trade-processor-to-database)
- [Market Data To Trade Feed](relationships/market-data-to-trade-feed)

## Flows
- [Trade Execution Flow](flows/trade-execution-flow)
- [Position Query Flow](flows/position-query-flow)
- [Real-time Trade Updates Flow](flows/realtime-trade-updates-flow)
- [Account Management Flow](flows/account-management-flow)
- [External Market Data Flow](flows/external-market-data-flow)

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
            <th>Architecture Version</th>
            <td>1.0.0</td>
        </tr>
        <tr>
            <th>Created</th>
            <td>2026-01-27</td>
        </tr>
        <tr>
            <th>Last Updated</th>
            <td>2026-01-27</td>
        </tr>
        <tr>
            <th>Owner</th>
            <td>Trading Platform Team</td>
        </tr>
        <tr>
            <th>Business Domain</th>
            <td>Capital Markets Trading</td>
        </tr>
        <tr>
            <th>Environment</th>
            <td>production</td>
        </tr>
        <tr>
            <th>Deployment Platforms</th>
            <td>Docker Compose, Kubernetes, Azure Radius</td>
        </tr>
        <tr>
            <th>Compliance</th>
            <td>SOX, FINRA, MiFID II</td>
        </tr>
        <tr>
            <th>Criticality</th>
            <td>high</td>
        </tr>
        <tr>
            <th>Technology Stack</th>
            <td>
                <table class="nested-table">
                        <tbody>
                        <tr>
                            <td><b>Services</b></td>
                            <td>Spring Boot 3.5.7, .NET 9.0, NestJS</td>
                        </tr>
                        <tr>
                            <td><b>Languages</b></td>
                            <td>Java 21, C#, TypeScript, Node.js 22</td>
                        </tr>
                        <tr>
                            <td><b>Database</b></td>
                            <td>H2</td>
                        </tr>
                        <tr>
                            <td><b>Message Bus</b></td>
                            <td>
                                Socket.IO
                                    </td>
                        </tr>
                        <tr>
                            <td><b>Api Gateway</b></td>
                            <td>
                                Nginx
                                    </td>
                        </tr>
                        </tbody>
                    </table>        </td>
        </tr>
        </tbody>
    </table>
</div>

## ADRs
_No ADRs defined._

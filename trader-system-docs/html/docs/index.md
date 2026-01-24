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
    ingress["Ingress Controller"]:::node
    people-service["People Service"]:::node
    position-service["Position Service"]:::node
    reference-data["Reference Data Service"]:::node
    trade-feed["Trade Feed"]:::node
    trade-processor["Trade Processor"]:::node
    trade-service["Trade Service"]:::node
    node_web-front-end["Web Front End"]:::node

    account-service -->|Reads and writes account data to| database
    account-service -->|Retrieves user information from| people-service
    position-service -->|Reads position and trade data from| database
    trade-service -->|Validates trades against data in| database
    trade-service -->|Validates user identity via| people-service
    trade-service -->|Validates account existence via| account-service
    trade-service -->|Validates security symbols via| reference-data
    trade-service -->|Publishes validated trades to| trade-feed
    trade-processor -->|Persists processed trades and positions to| database
    trade-processor -->|Consumes trade messages from and publishes position updates to| trade-feed
    node_web-front-end -->|Manages accounts via| account-service
    node_web-front-end -->|Retrieves positions and trades via| position-service
    node_web-front-end -->|Submits new trades via| trade-service
    node_web-front-end -->|Retrieves user list for account management via| people-service
    node_web-front-end -->|Retrieves security list for trade UI via| reference-data
    node_web-front-end -->|Subscribes to real-time position and trade updates via| trade-feed
    ingress -->|Routes HTTP traffic to| node_web-front-end
    ingress -->|Routes API requests to| account-service
    ingress -->|Routes API requests to| position-service
    ingress -->|Routes API requests to| trade-service
    ingress -->|Routes API requests to| people-service
    ingress -->|Routes API requests to| reference-data
    ingress -->|Routes WebSocket connections to| trade-feed



```

## Nodes
- [Database](nodes/database)
- [Account Service](nodes/account-service)
- [Position Service](nodes/position-service)
- [Trade Service](nodes/trade-service)
- [Trade Processor](nodes/trade-processor)
- [People Service](nodes/people-service)
- [Reference Data Service](nodes/reference-data)
- [Trade Feed](nodes/trade-feed)
- [Web Front End](nodes/web-front-end)
- [Ingress Controller](nodes/ingress)

## Relationships
- [Account Service To Database](relationships/account-service-to-database)
- [Account Service To People Service](relationships/account-service-to-people-service)
- [Position Service To Database](relationships/position-service-to-database)
- [Trade Service To Database](relationships/trade-service-to-database)
- [Trade Service To People Service](relationships/trade-service-to-people-service)
- [Trade Service To Account Service](relationships/trade-service-to-account-service)
- [Trade Service To Reference Data](relationships/trade-service-to-reference-data)
- [Trade Service To Trade Feed](relationships/trade-service-to-trade-feed)
- [Trade Processor To Database](relationships/trade-processor-to-database)
- [Trade Processor To Trade Feed](relationships/trade-processor-to-trade-feed)
- [Web Front End To Account Service](relationships/web-front-end-to-account-service)
- [Web Front End To Position Service](relationships/web-front-end-to-position-service)
- [Web Front End To Trade Service](relationships/web-front-end-to-trade-service)
- [Web Front End To People Service](relationships/web-front-end-to-people-service)
- [Web Front End To Reference Data](relationships/web-front-end-to-reference-data)
- [Web Front End To Trade Feed](relationships/web-front-end-to-trade-feed)
- [Ingress To Web Front End](relationships/ingress-to-web-front-end)
- [Ingress To Account Service](relationships/ingress-to-account-service)
- [Ingress To Position Service](relationships/ingress-to-position-service)
- [Ingress To Trade Service](relationships/ingress-to-trade-service)
- [Ingress To People Service](relationships/ingress-to-people-service)
- [Ingress To Reference Data](relationships/ingress-to-reference-data)
- [Ingress To Trade Feed](relationships/ingress-to-trade-feed)

## Flows
- [Trade Execution Flow](flows/trade-execution-flow)
- [Account Management Flow](flows/account-management-flow)
- [Position Viewing Flow](flows/position-viewing-flow)

## Metadata
<p class="empty-message">No metadata defined.</p>

## ADRs
_No ADRs defined._

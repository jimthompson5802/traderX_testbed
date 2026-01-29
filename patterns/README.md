# TraderX CALM Patterns

This directory contains reusable CALM architecture patterns extracted from the TraderX trading system implementation. These patterns can be instantiated using the `calm generate` command to create new architectures based on proven designs.

## Available Patterns

### 1. Trading Microservice Pattern
**File**: `trading-microservice.pattern.json`

**Description**: A reusable pattern for creating trading system microservices with REST APIs, database connectivity, health checks, and OpenAPI documentation.

**Technology Options**:
- **Java/Spring Boot**: Java 21 with Spring Boot 3.5.7, Gradle, SpringDoc OpenAPI, Logback
- **.NET/ASP.NET Core**: .NET 9.0 with ASP.NET Core, Serilog, FluentValidation

**Components**:
- Microservice node with REST API interface
- Database node with JDBC connection
- Relationship: JDBC connection from service to database
- Metadata: Deployment configuration, health checks, externalized configuration

**Key Features**:
- Health check endpoints (`/health/alive`, `/health/ready`)
- Environment-based configuration
- API documentation (Swagger/OpenAPI)
- Structured logging (Logback/Serilog)
- Connection pool configuration

**Usage**:
```bash
calm generate -p patterns/trading-microservice.pattern.json -o my-service.architecture.json
```

**Use Cases**:
- Creating new backend services for trading systems
- Standardizing microservice architecture across teams
- Ensuring consistent health check and logging patterns

---

### 2. Event-Driven Messaging Pattern
**File**: `event-driven-messaging.pattern.json`

**Description**: A pattern for implementing real-time event streaming using Socket.IO pub/sub with type-safe message handling, topic-based routing, and WebSocket connections.

**Technology Stack**:
- **Message Broker**: Node.js 22 with Express + Socket.IO
- **Publisher**: SocketIOJSONPublisher with Jackson JSON serialization
- **Subscriber**: SocketIOJSONSubscriber with envelope-based messages

**Components**:
- Message broker node (WebSocket interface)
- Publisher service node
- Subscriber service node
- Relationships: WebSocket connections from both publisher and subscriber to broker

**Key Features**:
- Type-safe generic message handling (`Publisher<T>`, `Subscriber<T>`)
- Envelope-based message wrapping with topic information
- Connection lifecycle management (connect, disconnect, reconnect)
- Topic-based subscription routing
- Configurable reliability (at-most-once, at-least-once, exactly-once)

**Usage**:
```bash
calm generate -p patterns/event-driven-messaging.pattern.json -o my-messaging.architecture.json
```

**Use Cases**:
- Real-time trade event distribution
- Position update streaming
- Market data feeds
- Event-driven microservice communication

---

### 3. Kubernetes GitOps Deployment Pattern
**File**: `kubernetes-gitops-deployment.pattern.json`

**Description**: A pattern for deploying microservices to Kubernetes using GitOps principles with Kustomize overlays, Ingress routing, and health check configurations.

**Technology Stack**:
- **Orchestration**: Kubernetes with Kustomize
- **Ingress**: Nginx Ingress Controller
- **GitOps**: Structured base + overlay pattern
- **Local Development**: Tilt support

**Components**:
- Application service node (containerized microservice)
- Ingress gateway node (Nginx)
- Kubernetes cluster node (deployment target)
- Relationships: Ingress routing, deployment containment

**Key Features**:
- Kustomize base + overlay structure (`gitops/base`, overlays for environments)
- Standard Kubernetes manifests (Deployment, Service, Ingress, Kustomization)
- Path-based routing with rewrite support
- Health check probe configuration (liveness, readiness)
- Environment-specific configuration via Kustomize overlays

**Manifest Structure**:
```
gitops/
├── base/
│   └── {service-name}/
│       ├── deployment.yaml
│       ├── service.yaml
│       └── kustomization.yaml
└── {environment}/
    └── kustomization.yaml  (overlay)
```

**Usage**:
```bash
calm generate -p patterns/kubernetes-gitops-deployment.pattern.json -o my-k8s-deployment.architecture.json
```

**Use Cases**:
- Standardizing Kubernetes deployments across services
- Setting up GitOps workflows for continuous deployment
- Configuring multi-environment deployments (dev, staging, prod)
- Establishing service mesh routing patterns

---

## Pattern Validation

All patterns have been validated using the CALM CLI:

```bash
# Validate a pattern
calm validate -p patterns/trading-microservice.pattern.json

# Expected output:
# {
#   "jsonSchemaValidationOutputs": [],
#   "spectralSchemaValidationOutputs": [],
#   "hasErrors": false,
#   "hasWarnings": false
# }
```

**Validation Results**:
- ✅ `trading-microservice.pattern.json` - No errors, no warnings
- ⚠️ `event-driven-messaging.pattern.json` - No errors, 2 warnings (boolean properties, non-blocking)
- ✅ `kubernetes-gitops-deployment.pattern.json` - No errors, no warnings

## Generating Architectures from Patterns

### Basic Usage

```bash
# Generate architecture from a pattern
calm generate -p patterns/trading-microservice.pattern.json -o output/account-service.architecture.json

# Validate generated architecture
calm validate -a output/account-service.architecture.json
```

### With Pattern Validation

```bash
# Validate architecture against pattern
calm validate -p patterns/trading-microservice.pattern.json -a output/account-service.architecture.json
```

### Interactive Mode

When you run `calm generate`, the CLI will prompt you for choices when the pattern includes options (e.g., Java vs .NET for the microservice pattern).

## Pattern Composition

These patterns can be combined to create comprehensive architectures:

**Example**: Complete Trading System
```
1. Use Trading Microservice Pattern to create:
   - Account Service
   - Trade Service
   - Position Service
   - People Service

2. Use Event-Driven Messaging Pattern to create:
   - Trade Feed (message broker)
   - Trade Processor (subscriber)
   - Trade Service (publisher)

3. Use Kubernetes GitOps Pattern to deploy all services
```

## Pattern Customization

Patterns are JSON Schema documents that can be customized by:

1. **Forking**: Copy a pattern and modify constraints
2. **Extending**: Add new nodes or relationships to the pattern
3. **Constraining**: Make patterns more specific for your organization

Example: Creating an organization-specific pattern:
```bash
# Copy base pattern
cp patterns/trading-microservice.pattern.json patterns/my-org-microservice.pattern.json

# Edit to add organization-specific constraints:
# - Required metadata fields (cost-center, compliance-tags)
# - Specific container registry URLs
# - Mandatory security controls
```

## TraderX Implementation

These patterns were extracted from the actual TraderX implementation:

- **Trading Microservice**: Based on `account-service`, `trade-service`, `position-service`, `people-service`
- **Event-Driven Messaging**: Based on `trade-feed`, `trade-processor`, Socket.IO pub/sub framework
- **Kubernetes GitOps**: Based on `gitops/base/*` and Kustomize structure

## Further Reading

- [CALM CLI Documentation](/.claude/skills/calm/calm-prompts/calm-cli-instructions.md)
- [CALM Pattern Creation Guide](/.claude/skills/calm/calm-prompts/pattern-creation.md)
- [FINOS CALM Specification](https://calm.finos.org/)

## Contributing

To add new patterns:

1. Extract repeatable architectural patterns from implementations
2. Create `.pattern.json` file following CALM v1.1 specification
3. Validate with `calm validate -p <pattern-file>`
4. Document in this README
5. Provide usage examples

---

**Pattern Version**: 1.0.0
**Created**: 2026-01-29
**Based on**: TraderX v0.0.1-SNAPSHOT
**CALM Version**: 1.1

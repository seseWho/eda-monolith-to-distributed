# Monolith to Distributed Microservices Migration

This project demonstrates the migration from a modular monolithic architecture to a distributed microservices architecture using Event-Driven Architecture (EDA) patterns.

## 🎯 Project Overview

This repository serves as a practical guide for transforming a monolithic application into a microservices-based system, leveraging event-driven communication patterns to achieve loose coupling and independent scalability.

## 📋 Migration Steps

### Phase 0: Environment Setup

Before starting the migration, ensure your development environment is properly configured.

**Setup Guides:**
- [Node.js & TypeScript Setup](./docs/README.setup-node-typescript.md) - Install and configure Node.js with TypeScript
- [Database & Docker Setup](./docs/README.setup-database-docker.md) - Set up PostgreSQL database using Docker

### Phase 1: Database Setup with Prisma

The first critical step in our migration is establishing a robust database layer using Prisma ORM.

**What we're doing:**
- Installing and configuring Prisma as our database toolkit
- Defining our database schema
- Setting up database connections and client

**How AI can help:**
- Generate Prisma schema definitions based on existing database structures
- Suggest optimal data models and relationships
- Identify potential performance bottlenecks in schema design
- Automate migration script generation
- Help troubleshoot connection and configuration issues

**See detailed instructions:** [Prisma Setup Guide](./docs/README.setup-prisma.md)

### Phase 2: Implement Outbox Pattern for Reliable Event Publishing

**What we did:**
- Modified Order Service to work with the `orders` table in the database
- Implemented the Transactional Outbox pattern to store events alongside business data
- Ensured data consistency by writing to both the orders table and outbox table in the same transaction

**Key changes:**
- Updated `order.service.ts` to persist orders and events atomically
- Created outbox table schema in Prisma for storing pending events

### Phase 3: Create Outbox Publisher

**What we did:**
- Implemented `outbox-publisher.ts` to publish pending events from the outbox table
- Set up a polling mechanism to read unpublished events
- Configured RabbitMQ integration to publish events reliably
- Marked events as published after successful delivery

**Key features:**
- Automatic retry mechanism for failed publications
- Idempotent event publishing
- Monitoring and logging of event publication status

### Phase 4: Extract Payment Service as Independent Microservice

**What we did:**
- Created standalone `payment-service/` directory with its own `package.json`
- Removed the old `payment.listener.ts` from the monolith
- Configured the payment service to consume events from RabbitMQ
- Implemented independent deployment and execution

**Key changes:**
- Payment service runs as a separate process
- Consumes `order.created` events from RabbitMQ
- Can be scaled independently from the order service

### Phase 5: Configure Docker Compose for Infrastructure

**What we did:**
- Created `docker-compose.yml` with all required services:
  - PostgreSQL database for data persistence
  - RabbitMQ message broker for event distribution
  - RabbitMQ Management UI for monitoring (port 15672)
- Configured environment variables and network connections
- Set up volume persistence for data

**Services included:**
- **PostgreSQL**: Main database with Prisma ORM
- **RabbitMQ**: Message broker for async communication
- **Management UI**: Web interface at http://localhost:15672

### Phase 6: Testing & Validation

**How to test the distributed system:**

1. **Start infrastructure services**
   ```bash
   docker-compose up -d
   ```

2. **Run Order Service (Terminal 1)**
   ```bash
   npm run dev
   ```
   This starts `main.ts` which includes:
   - Order service
   - Outbox publisher

3. **Run Payment Service (Terminal 2)**
   ```bash
   cd payment-service
   npm run dev
   ```
   This starts the independent payment consumer

4. **Monitor events in RabbitMQ**
   - Open http://localhost:15672 in your browser
   - Login credentials: `guest / guest`
   - Check queues and message flow
   - Monitor event consumption and acknowledgments

**What to verify:**
- Orders are created and stored in PostgreSQL
- Events are written to the outbox table
- Outbox publisher reads and publishes events to RabbitMQ
- Payment service receives and processes events
- Events are marked as published in the outbox

## 🏗️ Current Architecture

The system has been successfully migrated from a modular monolith to a distributed microservices architecture:

```
eda-monolith-to-distributed/
├── src/
│   ├── main.ts                    # Order service entry point
│   ├── db/
│   │   └── prisma.ts              # Database client
│   ├── modules/
│   │   ├── event-bus.ts           # (Legacy - being phased out)
│   │   └── orders/
│   │       ├── order-created.event.ts
│   │       └── order.service.ts   # Creates orders + outbox events
│   └── outbox/
│       └── outbox-publisher.ts    # Publishes events to RabbitMQ
├── payment-service/
│   ├── consumer.ts                # Independent payment microservice
│   └── package.json
├── prisma/
│   └── schema.prisma              # Database schema (Orders + Outbox)
└── docker-compose.yml             # PostgreSQL + RabbitMQ
```

**Event Flow:**
1. Order Service creates order → Writes to `orders` + `outbox` tables (atomic transaction)
2. Outbox Publisher polls outbox → Publishes to RabbitMQ
3. Payment Service consumes from RabbitMQ → Processes payment
4. RabbitMQ Management UI shows event flow in real-time

## 🎯 Migration Benefits Achieved

✅ **Loose Coupling**: Services communicate through events, not direct calls
✅ **Independent Deployment**: Order and Payment services can be deployed separately
✅ **Scalability**: Each service can scale based on its own load
✅ **Reliability**: Outbox pattern ensures no event loss
✅ **Observability**: RabbitMQ UI provides real-time monitoring

## 🤖 Using AI Throughout the Migration

AI tools can significantly accelerate your migration process:

1. **Code Analysis**: Ask AI to analyze module dependencies and suggest breaking points
2. **Code Generation**: Generate boilerplate code for events, handlers, and services
3. **Refactoring**: Get suggestions for extracting shared logic into libraries
4. **Documentation**: Auto-generate API documentation and architecture diagrams
5. **Testing**: Create comprehensive test suites for event-driven flows
6. **Troubleshooting**: Diagnose issues in distributed systems quickly

## 🚀 Running the Distributed System

### Prerequisites
- Node.js LTS installed (see [Node.js & TypeScript Setup](./docs/README.setup-node-typescript.md))
- Docker Desktop installed and running (see [Database & Docker Setup](./docs/README.setup-database-docker.md))

### Quick Start

1. **Clone this repository**
   ```bash
   git clone <repository-url>
   cd eda-monolith-to-distributed
   ```

2. **Install dependencies for both services**
   ```bash
   # Install dependencies for order service
   npm install
   
   # Install dependencies for payment service
   cd payment-service
   npm install
   cd ..
   ```

3. **Start infrastructure (PostgreSQL + RabbitMQ)**
   ```bash
   docker-compose up -d
   ```

4. **Configure environment variables**
   Create `.env` file in the root directory:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/eda_db"
   RABBITMQ_URL="amqp://localhost:5672"
   ```

5. **Run database migrations**
   ```bash
   npx prisma migrate dev
   ```

6. **Start Order Service (Terminal 1)**
   ```bash
   npm run dev
   ```
   This starts:
   - Order service (creates orders and outbox entries)
   - Outbox publisher (publishes events to RabbitMQ)

7. **Start Payment Service (Terminal 2)**
   ```bash
   cd payment-service
   npm run dev
   ```
   This starts the payment consumer that processes order events

8. **Monitor the system**
   - **RabbitMQ Management UI**: http://localhost:15672
     - Username: `guest`
     - Password: `guest`
   - Check queues, exchanges, and message rates
   - View event consumption in real-time

### Testing the Event Flow

1. Create an order through the Order Service API
2. Check the `orders` and `outbox` tables in PostgreSQL
3. Monitor RabbitMQ UI to see the event being published
4. Watch the Payment Service console for event processing logs
5. Verify the event is marked as published in the outbox table

## 📚 Technologies Used

- **TypeScript**: Type-safe JavaScript for both services
- **Prisma**: Modern ORM for PostgreSQL database operations
- **Node.js**: Runtime environment for microservices
- **Docker & Docker Compose**: Containerization for PostgreSQL and RabbitMQ
- **PostgreSQL**: Relational database for orders and outbox pattern
- **RabbitMQ**: Message broker for event-driven communication
- **Event-Driven Architecture**: Transactional Outbox pattern for reliable messaging

## 🤝 Contributing

This is an educational project demonstrating migration patterns. Feel free to explore and learn from the migration process!

## 📄 License

MIT

# EverFit Backend API

A NestJS-based backend API for the EverFit fitness tracking application. This project provides RESTful endpoints for managing fitness metrics, unit groups, and related data with built-in pagination support.

## Quick Start

### Prerequisites

- Node.js v16+
- npm or yarn
- MySQL 5.7+

### Installation

```bash
# Install dependencies
npm install

# Setup environment variables
cp  .env

# Development mode with hot reload
npm run start:dev

# Production build
npm run build
npm run start:prod
```

# Project Structure
src/
├── modules/                 # Feature modules
│   ├── metric/             # Metrics management
│   └── unit-group/         # Unit groups management
├── database/               # Database setup
│   ├── data-source.ts      # TypeORM DataSource config
│   ├── entities/           # Database entities
│   └── migrations/         # Database migrations
├── repositories/           # Data access layer
├── decorators/             # Custom decorators
├── configs/                # Configuration modules
├── common/                 # Shared interfaces & constants
└── utils/                  # Utility functions

# Database Configuration
The project uses TypeORM with MySQL. Configuration is handled in src/database/data-source.ts:
``` bash
AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/database/migrations/*.js'],
  synchronize: false,
  migrationsRun: false,
  logging: true,
});
```

Running Migrations

```
npm run migration:generate -- -n MigrationName
npm run migration:run
npm run migration:revert
```

# Environment Variables
Create a .env file based on .env.example:
```
DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=password
DB_NAME=everfit
```

# Key Features
- TypeORM Integration - Robust ORM for database operations
- Pagination - Built-in pagination using custom decorators
- Custom Decorators - @Pagination() and @Username() for request handling
- Repository Pattern - Clean separation of data access layer
- Database Migrations - Version control for schema changes
- Error Handling - Comprehensive error responses
- Type Safety - Full TypeScript support

# Technologies
- NestJS - Progressive Node.js framework
- TypeORM - ORM for TypeScript/JavaScript
- MySQL - Relational database

# Seeding Data
To insert default unit groups and units into the database, run:

```SQL
INSERT INTO unit_groups (id, name)
VALUES 
    (1, 'Distance'),
    (2, 'Temperature');

INSERT INTO units (name, factor, offset, unit_group_id)
VALUES 
    ('Meter', 1, 0, 1),
    ('Centimeter', 0.01, 0, 1),
    ('Inch', 0.0254, 0, 1),
    ('Feet', 0.3048, 0, 1),
    ('Yard', 0.9144, 0, 1),
    ('°C', 1, 0, 2),
    ('°F', 0.555555556, -32, 2),;
    ('°K', 1, -273.15, 2),
```

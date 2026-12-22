# Architecture Documentation

## System Overview

The Sales & Customer Analytics Intelligence Platform is a modular, 3-tier web application designed for local development and containerized deployment.

---

## Component Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Browser                        │
│              (React SPA + Recharts Dashboard)              │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP/JSON
┌───────────────────────────▼─────────────────────────────────┐
│                     FastAPI Backend                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ API Routers  │  │   Services   │  │  ML Services     │  │
│  │ (routes)     │──│ (business    │──│ (forecast,       │  │
│  │              │  │  logic)       │  │  segment)        │  │
│  └──────────────┘  └──────────────┘  └──────────────────┘  │
│           │                 │                  │             │
│           ▼                 ▼                  ▼             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              SQLAlchemy ORM + Alembic                │   │
│  └──────────────────────────┬───────────────────────────┘   │
└───────────────────────────────┼───────────────────────────────┘
                                │ SQL
┌───────────────────────────────▼───────────────────────────────┐
│                    PostgreSQL Database                          │
│  customers, products, orders, order_items, payments, logs     │
└─────────────────────────────────────────────────────────────────┘
```

---

## Directory Structure

```
backend/
  app/
    analytics/        # KPIs and sales reports
    customers/        # Customers
    products/         # Product catalog
    orders/           # Orders, order items, payments
    imports/          # CSV import, cleaning, dataset adapters
    ml/               # Forecasting and segmentation
    health/           # Health check
    core/             # Config, logging, exceptions
    db/               # Database engine, session, init, seed
    shared/           # Dependencies, common schemas, helpers (dates, money, pagination)
    main.py           # Application entry point

    Each feature keeps its own routes.py, service.py, schemas.py and models.

  alembic/            # Database migrations
  tests/              # pytest suite
  sample_data/        # Seed CSV
  uploads/            # Temporary upload storage
  artifacts/          # ML model persistence

frontend/
  src/
    app/              # Router, layout, Tailwind directives
    dashboard/        # One folder per screen
    sales/
    orders/
    customers/
    products/
    segmentation/
    forecasting/
    imports/
    shared/           # Axios client, types, formatters, reusable components
    main.tsx          # Entry point
```

---

## Technology Choices

| Decision | Rationale |
|----------|-----------|
| FastAPI | Modern, async Python framework with automatic API docs and Pydantic integration. |
| SQLAlchemy 2.x | Industry-standard ORM with strong typing and modern query syntax. |
| PostgreSQL | Robust relational database with full ACID compliance and advanced analytics support. |
| React + Vite | Fast development, small bundles, excellent TypeScript support. |
| Recharts | Declarative, React-native charting library with good customization. |
| Tailwind CSS | Rapid UI development with consistent design system. |
| scikit-learn | Battle-tested ML library with excellent documentation for regression and clustering. |
| Docker Compose | Single-command reproducible environment for interviewers and collaborators. |

---

## Scalability Considerations

- **Database**: Connection pooling via SQLAlchemy. Indexes on all filter columns.
- **Backend**: Stateless design allows horizontal scaling behind a load balancer.
- **ML**: Model artifacts are precomputed and loaded on demand. Training is an explicit API call, not on the critical path.
- **Frontend**: Static build can be served from CDN. API calls are the only dynamic content.

---

## Security Notes

- CORS is configured via environment variables.
- File uploads are validated (extension, MIME type, size).
- No secrets are hardcoded in source.
- Database credentials are injected via environment variables.
- (Future) Add authentication middleware and input sanitization for production.

# NexGen Fuel Works architecture

The public application uses Next.js App Router, server-rendered pages, TypeScript, Tailwind CSS, Motion and Lucide. Local structured content is the phase 2 source. Images and locally hosted variable fonts avoid third-party runtime requests. A separate Vite React admin and FastAPI service will own the content lifecycle in later phases.

## Boundaries

- frontend: public presentation, metadata, catalogue and enquiry UI.
- admin: authenticated editing, review, media, enquiries and administration.
- backend: validation, authentication, authorization, publication and durable data.
- PostgreSQL: relational domain records, revisions, sessions and audit trail.
- persistent media: validated originals and optimized derivatives.
- infrastructure: Docker, Nginx, TLS termination, backups and rollback.

## CMS design

Users have one of Super Admin, Content Manager, Editor or Enquiry Officer roles. Opaque session IDs are stored hashed with expiration; browser cookies use HttpOnly, Secure in production and SameSite. Mutations require CSRF tokens and allowed Origin checks. Editors submit drafts for review; managers publish. Published versions remain separate from pending edits. Revisions are immutable and restores create a new revision. A scheduled worker publishes due records. Public APIs return only published snapshots. Next.js revalidation uses a server-only shared secret and cache tags.

Core relational entities: users, roles, permissions, sessions, pages, page sections, revisions, services and categories, products and categories, product images, projects and images, project service joins, partners, leadership, articles and categories, media, enquiries, notes, activities, offices, settings, SEO and audit logs. JSONB is reserved for page section content and product specifications.

## Delivery status

Phase 1 architecture and extraction precede implementation. Later components are planned, not represented as operational until verified. No production hosting or credentials are assumed. The requested Ubuntu VPS architecture takes precedence over Sites hosting.

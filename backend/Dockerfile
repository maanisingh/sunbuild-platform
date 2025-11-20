FROM directus/directus:11.1.0

WORKDIR /directus

# Install PostgreSQL client for migrations
USER root
RUN apk add --no-cache postgresql-client

# Copy extensions if any
COPY ./extensions /directus/extensions

# Copy database schema
COPY ./schema.sql /directus/schema.sql

USER node

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=90s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8055/server/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

EXPOSE 8055

CMD ["npx", "directus", "start"]

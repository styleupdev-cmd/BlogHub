# Connection Pooling Configuration

For optimal performance in production, especially when deploying to platforms like Vercel with a Neon database, it's important to configure connection pooling properly.

## Neon Connection Pooling

Neon provides connection pooling through PgBouncer. To use it:

1. In your Neon dashboard, get your connection string
2. Modify the hostname to include `-pooler`:

   - Change: `postgresql://user:password@ep-xxx.us-east-2.aws.neon.tech/neondb`
   - To: `postgresql://user:password@ep-xxx-pooler.us-east-2.aws.neon.tech/neondb`

3. Set this pooled connection string as your `DATABASE_URL` environment variable

## Environment Variables for Connection Pooling

When deploying to production, consider setting these additional environment variables:

```
# Connection pooling parameters (if supported by your setup)
DATABASE_CONNECTION_LIMIT=10
DATABASE_POOL_TIMEOUT=10
```

## Prisma Client Configuration

The application is already configured to reuse Prisma Client instances to minimize connections:

- In development: Global instance reuse with hot reloading support
- In production: Single instance per serverless function

For more information, see the [Prisma documentation on connection pooling](https://www.prisma.io/docs/concepts/components/prisma-client/working-with-prismaclient/connection-pooling).

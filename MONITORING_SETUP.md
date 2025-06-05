# Monitoring and Analytics Setup Guide

## 1. Sentry Error Tracking

1. Install Sentry:
```bash
npm install --save @sentry/nextjs
```

2. Create `sentry.client.config.ts`:
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "your-sentry-dsn",
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
  integrations: [
    new Sentry.BrowserTracing({
      tracePropagationTargets: ["localhost", "your-domain.com"],
    }),
  ],
});
```

3. Create `sentry.server.config.ts`:
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "your-sentry-dsn",
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
});
```

## 2. Vercel Analytics

1. Install Vercel Analytics:
```bash
npm install @vercel/analytics
```

2. Update `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## 3. Performance Monitoring

### Lighthouse CI

1. Install Lighthouse CI:
```bash
npm install -g @lhci/cli
```

2. Create `lighthouserc.js`:
```javascript
module.exports = {
  ci: {
    collect: {
      numberOfRuns: 3,
      startServerCommand: 'npm run start',
      url: ['http://localhost:8000']
    },
    upload: {
      target: 'temporary-public-storage',
    },
    assert: {
      preset: 'lighthouse:recommended',
      assertions: {
        'categories:performance': ['error', {minScore: 0.9}],
        'categories:accessibility': ['error', {minScore: 0.9}],
        'categories:best-practices': ['error', {minScore: 0.9}],
        'categories:seo': ['error', {minScore: 0.9}],
      },
    },
  },
};
```

## 4. Application Logging

1. Install Winston:
```bash
npm install winston
```

2. Create `src/lib/logger.ts`:
```typescript
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

export default logger;
```

## 5. Database Monitoring

1. Install Prisma Client Extensions:
```bash
npm install @prisma/instrumentation
```

2. Update `prisma/schema.prisma`:
```prisma
generator client {
  provider = "prisma-client-js"
  previewFeatures = ["metrics"]
}
```

## 6. Real-time Monitoring Dashboard

1. Install dependencies:
```bash
npm install @tremor/react
```

2. Create `src/app/monitoring/page.tsx`:
```typescript
import { Card, Title, AreaChart } from "@tremor/react";

export default async function MonitoringPage() {
  return (
    <div className="p-4 md:p-10 mx-auto max-w-7xl">
      <Title>System Monitoring</Title>
      <Card className="mt-4">
        <Title>Performance Metrics</Title>
        <AreaChart
          data={[]}
          index="date"
          categories={["cpu", "memory", "requests"]}
          colors={["blue", "red", "green"]}
        />
      </Card>
    </div>
  );
}
```

## 7. Security Monitoring

1. Install security packages:
```bash
npm install rate-limiter-flexible express-rate-limit
```

2. Create `src/lib/security.ts`:
```typescript
import rateLimit from 'express-rate-limit';
import { RateLimiterMemory } from 'rate-limiter-flexible';

export const rateLimiter = new RateLimiterMemory({
  points: 10, // Number of points
  duration: 1, // Per second
});

export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
```

## 8. Monitoring Best Practices

1. Error Tracking:
   - Set up error boundaries
   - Track unhandled rejections
   - Monitor API errors
   - Track authentication failures

2. Performance Monitoring:
   - Track page load times
   - Monitor API response times
   - Track database query performance
   - Monitor memory usage

3. User Analytics:
   - Track user sessions
   - Monitor user actions
   - Track conversion rates
   - Monitor user engagement

4. Security Monitoring:
   - Track failed login attempts
   - Monitor suspicious activities
   - Track rate limit violations
   - Monitor API usage patterns

## 9. Alerting Setup

1. Create `src/lib/alerts.ts`:
```typescript
import logger from './logger';

export const alertThresholds = {
  errorRate: 0.05, // 5% error rate
  responseTime: 1000, // 1 second
  memoryUsage: 0.9, // 90% usage
};

export async function checkThresholds() {
  // Implement threshold checking logic
}

export async function sendAlert(type: string, message: string) {
  // Implement alert sending logic
  logger.error({ type, message });
}
```

## 10. Regular Maintenance Tasks

1. Daily:
   - Monitor error logs
   - Check performance metrics
   - Review security alerts

2. Weekly:
   - Analyze performance trends
   - Review user analytics
   - Check resource usage

3. Monthly:
   - Generate comprehensive reports
   - Review and update monitoring thresholds
   - Optimize monitoring setup

Remember to regularly review and adjust your monitoring setup based on your application's needs and growth.

# Repository and Deployment Setup Guide

## 1. GitHub Repository Settings

### Branch Protection Rules
Go to Settings > Branches > Add rule:
```
Branch name pattern: main
Rules:
✓ Require pull request reviews before merging
✓ Require status checks to pass before merging
✓ Require branches to be up to date before merging
✓ Require signed commits
✓ Include administrators
✓ Allow force pushes: DISABLED
✓ Allow deletions: DISABLED
```

### Security Settings
Go to Settings > Security:
```
✓ Enable Dependabot alerts
✓ Enable Dependabot security updates
✓ Enable Code scanning
✓ Enable Secret scanning
```

## 2. GitHub Actions Setup

Create `.github/workflows/ci.yml`:
```yaml
name: CI/CD

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm run test
      - run: npm run build

  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Snyk to check for vulnerabilities
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
```

## 3. Vercel Deployment

1. Connect with Vercel:
   - Visit vercel.com
   - Import your GitHub repository
   - Configure environment variables:
     ```
     NEXTAUTH_URL=https://your-domain.com
     NEXTAUTH_SECRET=your-secret
     DATABASE_URL=your-database-url
     ```

2. Configure custom domain:
   - Add your domain in Vercel
   - Configure DNS settings
   - Enable HTTPS

## 4. Security Bots and Tools

### 1. Dependabot
Create `.github/dependabot.yml`:
```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "daily"
    open-pull-requests-limit: 10
    versioning-strategy: auto
    labels:
      - "dependencies"
      - "automerge"
```

### 2. CodeQL Analysis
Create `.github/workflows/codeql.yml`:
```yaml
name: "CodeQL"

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]
  schedule:
    - cron: '30 1 * * 0'

jobs:
  analyze:
    runs-on: ubuntu-latest
    permissions:
      security-events: write
    steps:
    - uses: actions/checkout@v3
    - uses: github/codeql-action/init@v2
    - uses: github/codeql-action/analyze@v2
```

### 3. Snyk Security
1. Sign up at snyk.io
2. Add SNYK_TOKEN to GitHub secrets
3. Enable Snyk GitHub integration

### 4. SonarCloud
1. Sign up at sonarcloud.io
2. Create `.github/workflows/sonar.yml`:
```yaml
name: SonarCloud
on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]
jobs:
  sonarcloud:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: SonarCloud Scan
        uses: SonarSource/sonarcloud-github-action@master
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}
```

## 5. Monitoring and Analytics

### 1. Sentry Setup
```bash
npm install @sentry/nextjs
```

Create `sentry.client.config.ts`:
```typescript
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: "your-sentry-dsn",
  tracesSampleRate: 1.0,
});
```

### 2. Vercel Analytics
```bash
npm install @vercel/analytics
```

Update `app/layout.tsx`:
```typescript
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

## 6. Automated Maintenance

### 1. Renovate Bot
Create `renovate.json`:
```json
{
  "extends": ["config:base"],
  "packageRules": [
    {
      "updateTypes": ["minor", "patch"],
      "automerge": true
    }
  ],
  "timezone": "America/New_York",
  "schedule": ["every weekend"]
}
```

### 2. GitHub Actions for Maintenance
Create `.github/workflows/maintenance.yml`:
```yaml
name: Maintenance
on:
  schedule:
    - cron: '0 0 * * 0'  # Weekly on Sunday
jobs:
  maintenance:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run npm audit
        run: npm audit
      - name: Check for outdated packages
        run: npm outdated
```

## 7. Performance Monitoring

### 1. Next.js Analytics
Enable in `next.config.js`:
```javascript
module.exports = {
  experimental: {
    webVitals: true
  }
}
```

### 2. Lighthouse CI
Create `.github/workflows/lighthouse.yml`:
```yaml
name: Lighthouse CI
on: [push]
jobs:
  lighthouse:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Run Lighthouse CI
        uses: treosh/lighthouse-ci-action@v9
        with:
          urls: |
            https://your-domain.com/
          uploadArtifacts: true
```

## 8. Regular Maintenance Checklist

Weekly:
- [ ] Review Dependabot alerts
- [ ] Check security advisories
- [ ] Review error logs
- [ ] Monitor performance metrics
- [ ] Update documentation if needed

Monthly:
- [ ] Full security audit
- [ ] Database optimization
- [ ] Review and update dependencies
- [ ] Backup verification
- [ ] Performance optimization

## 9. Additional Resources

1. Security Tools:
   - OWASP Dependency Check
   - npm audit
   - Snyk
   - SonarQube

2. Monitoring Tools:
   - Sentry
   - LogRocket
   - DataDog
   - New Relic

3. Performance Tools:
   - Lighthouse
   - WebPageTest
   - Next.js Analytics
   - Chrome DevTools

Remember to regularly review and update these configurations based on your project's needs and security requirements.

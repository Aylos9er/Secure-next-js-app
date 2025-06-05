# Deployment Guide

This guide provides detailed instructions for deploying the Secure Next.js Application to various platforms.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Vercel Deployment](#vercel-deployment)
3. [Traditional VPS Deployment](#traditional-vps-deployment)
4. [Docker Deployment](#docker-deployment)
5. [Database Configuration](#database-configuration)
6. [Environment Variables](#environment-variables)
7. [Security Checklist](#security-checklist)

## Prerequisites

- Node.js 18.x or later
- npm or yarn
- Git
- Database (PostgreSQL recommended for production)
- Domain name (for production)
- SSL certificate

## Vercel Deployment

The easiest way to deploy this application is through Vercel:

1. Push your code to GitHub
2. Visit [Vercel](https://vercel.com)
3. Import your repository
4. Configure environment variables
5. Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## Traditional VPS Deployment

1. Update server:
```bash
sudo apt update && sudo apt upgrade
```

2. Install Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. Install PM2:
```bash
npm install -g pm2
```

4. Clone repository:
```bash
git clone https://github.com/yourusername/secure-nextjs-app.git
cd secure-nextjs-app
```

5. Install dependencies:
```bash
npm install
```

6. Build application:
```bash
npm run build
```

7. Start with PM2:
```bash
pm2 start npm --name "secure-nextjs" -- start
```

8. Setup Nginx:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:8000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

9. Setup SSL with Certbot:
```bash
sudo certbot --nginx -d yourdomain.com
```

## Docker Deployment

1. Create Dockerfile:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 8000
CMD ["npm", "start"]
```

2. Build and run:
```bash
docker build -t secure-nextjs .
docker run -p 8000:8000 secure-nextjs
```

## Database Configuration

For production, use PostgreSQL:

1. Install PostgreSQL
2. Update DATABASE_URL in .env:
```
DATABASE_URL="postgresql://user:password@localhost:5432/dbname"
```

3. Run migrations:
```bash
npx prisma migrate deploy
```

## Environment Variables

Required environment variables:
```
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-production-secret
DATABASE_URL=your-database-url
```

## Security Checklist

Before deploying to production:

- [ ] Use strong NEXTAUTH_SECRET
- [ ] Enable HTTPS only
- [ ] Configure secure headers
- [ ] Set up database backups
- [ ] Configure rate limiting
- [ ] Set up monitoring
- [ ] Configure error logging
- [ ] Set up automated backups
- [ ] Review security headers
- [ ] Enable database encryption
- [ ] Set up firewall rules

## Monitoring

1. Install monitoring tools:
```bash
npm install -g clinic
```

2. Monitor performance:
```bash
clinic doctor -- npm start
```

## Backup Strategy

1. Database backups:
```bash
# PostgreSQL
pg_dump -U username dbname > backup.sql
```

2. Automated backups with cron:
```bash
0 0 * * * /path/to/backup-script.sh
```

## Scaling

For horizontal scaling:

1. Use load balancer
2. Configure session store
3. Set up caching
4. Use CDN for static assets

## Troubleshooting

Common issues and solutions:

1. Database connection issues:
   - Check DATABASE_URL
   - Verify database permissions
   - Check network connectivity

2. Authentication issues:
   - Verify NEXTAUTH_SECRET
   - Check NEXTAUTH_URL
   - Verify cookie settings

3. Performance issues:
   - Enable caching
   - Optimize database queries
   - Use performance monitoring tools

## Support

For additional support:
- Open an issue on GitHub
- Contact: mosij@icloud.com
- Check documentation

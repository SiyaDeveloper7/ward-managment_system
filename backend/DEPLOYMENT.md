# Ward Management System - Backend Deployment Guide

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher
- MySQL 8.0 or higher
- Git

## Local Development Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ward-management-system/backend
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Copy the example environment file and update it:

```bash
cp .env.example .env
```

Edit `.env` file with your configuration:
```env
NODE_ENV=development
PORT=3000
API_PREFIX=api/v1

DB_HOST=localhost
DB_PORT=3306
DB_USERNAME=root
DB_PASSWORD=your_password_here
DB_DATABASE=ward_management_system

JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRES_IN=24h

BCRYPT_ROUNDS=10

CORS_ORIGIN=http://localhost:4200

THROTTLE_TTL=60
THROTTLE_LIMIT=100
```

### 4. Set Up Database

#### Option A: Using MySQL Workbench
1. Open MySQL Workbench
2. Connect to your MySQL server
3. Execute the SQL script:
   ```bash
   mysql -u root -p < ../database/schema.sql
   ```

#### Option B: Using Command Line
```bash
mysql -u root -p < ../database/schema.sql
```

### 5. Run Database Migrations (Optional)
If you want to use TypeORM migrations instead of auto-sync:
```bash
# Generate migration (after schema changes)
npm run migration:generate -- -n MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

### 6. Start Development Server
```bash
# Start in watch mode (auto-restart on changes)
npm run start:dev

# Or start in debug mode
npm run start:debug

# Or just start
npm start
```

The API will be available at: `http://localhost:3000/api/v1`

## Production Deployment

### 1. Build the Application
```bash
npm run build
```

This creates a `dist/` directory with compiled TypeScript code.

### 2. Set Up Production Database

#### Create Production Database
```bash
mysql -u root -p -e "CREATE DATABASE ward_management_system CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
mysql -u root -p ward_management_system < ../database/schema.sql
```

#### Create Production User
```sql
CREATE USER 'ward_admin'@'%' IDENTIFIED BY 'strong_password_here';
GRANT ALL PRIVILEGES ON ward_management_system.* TO 'ward_admin'@'%';
FLUSH PRIVILEGES;
```

### 3. Configure Production Environment

Create `.env.production` file:
```env
NODE_ENV=production
PORT=3000
API_PREFIX=api/v1

DB_HOST=your-production-db-host
DB_PORT=3306
DB_USERNAME=ward_admin
DB_PASSWORD=strong_password_here
DB_DATABASE=ward_management_system

JWT_SECRET=generate_a_very_secure_random_string_here
JWT_EXPIRES_IN=24h

BCRYPT_ROUNDS=12

CORS_ORIGIN=https://your-frontend-domain.com

THROTTLE_TTL=60
THROTTLE_LIMIT=100
```

### 4. Generate JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Use the output as your `JWT_SECRET`.

### 5. Deploy Using PM2 (Process Manager)

#### Install PM2
```bash
npm install -g pm2
```

#### Create PM2 Ecosystem File
Create `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'ward-management-api',
    script: './dist/main.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
    },
    error_file: './logs/error.log',
    out_file: './logs/out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss',
    merge_logs: true,
    autorestart: true,
    max_memory_restart: '1G',
  }],
};
```

#### Start Application with PM2
```bash
# Start the application
pm2 start ecosystem.config.js

# Or start directly
pm2 start dist/main.js --name ward-management-api

# View logs
pm2 logs ward-management-api

# Monitor application
pm2 monit

# List all applications
pm2 list

# Restart application
pm2 restart ward-management-api

# Stop application
pm2 stop ward-management-api

# Delete application
pm2 delete ward-management-api
```

#### Setup PM2 Startup Script
```bash
pm2 startup
pm2 save
```

### 6. Deploy Using Docker (Alternative)

#### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["node", "dist/main.js"]
```

#### Create .dockerignore
```
node_modules
dist
.git
.env
*.log
coverage
test
```

#### Build Docker Image
```bash
docker build -t ward-management-api:latest .
```

#### Run Docker Container
```bash
docker run -d \
  --name ward-management-api \
  -p 3000:3000 \
  --env-file .env.production \
  ward-management-api:latest
```

#### Using Docker Compose
Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  api:
    build: .
    container_name: ward-management-api
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DB_HOST=db
      - DB_PORT=3306
      - DB_USERNAME=ward_admin
      - DB_PASSWORD=ward_password
      - DB_DATABASE=ward_management_system
      - JWT_SECRET=your_jwt_secret
    depends_on:
      - db
    restart: unless-stopped

  db:
    image: mysql:8.0
    container_name: ward-management-db
    environment:
      - MYSQL_ROOT_PASSWORD=root_password
      - MYSQL_DATABASE=ward_management_system
      - MYSQL_USER=ward_admin
      - MYSQL_PASSWORD=ward_password
    volumes:
      - db_data:/var/lib/mysql
      - ./database/schema.sql:/docker-entrypoint-initdb.d/schema.sql
    ports:
      - "3306:3306"
    restart: unless-stopped

volumes:
  db_data:
```

Run with Docker Compose:
```bash
docker-compose up -d
```

### 7. Set Up Nginx Reverse Proxy (Optional)

#### Install Nginx
```bash
sudo apt-get update
sudo apt-get install nginx
```

#### Create Nginx Configuration
Create `/etc/nginx/sites-available/ward-management-api`:
```nginx
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### Enable Configuration
```bash
sudo ln -s /etc/nginx/sites-available/ward-management-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 8. Set Up SSL/HTTPS with Let's Encrypt

#### Install Certbot
```bash
sudo apt-get install certbot python3-certbot-nginx
```

#### Obtain SSL Certificate
```bash
sudo certbot --nginx -d api.yourdomain.com
```

#### Auto-renewal
Certbot automatically sets up cron job for renewal. Verify:
```bash
sudo certbot renew --dry-run
```

### 9. Set Up Firewall

```bash
# Allow SSH
sudo ufw allow ssh

# Allow HTTP
sudo ufw allow http

# Allow HTTPS
sudo ufw allow https

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

## Monitoring and Logging

### PM2 Monitoring
```bash
# Real-time monitoring
pm2 monit

# View logs
pm2 logs ward-management-api

# Log rotation with PM2
pm2 install pm2-logrotate
```

### Application Logs
Logs are stored in:
- `/logs/out.log` - Standard output
- `/logs/error.log` - Error logs

### Database Monitoring
```bash
# Check MySQL status
sudo systemctl status mysql

# View MySQL logs
sudo tail -f /var/log/mysql/error.log
```

## Backup Strategy

### Database Backup
```bash
# Create backup script
cat > /home/ward/backup-db.sh << 'EOF'
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR=/home/ward/backups
mkdir -p $BACKUP_DIR
mysqldump -u ward_admin -p'ward_password' ward_management_system > $BACKUP_DIR/ward_db_$DATE.sql
gzip $BACKUP_DIR/ward_db_$DATE.sql
find $BACKUP_DIR -name "ward_db_*.sql.gz" -mtime +7 -delete
EOF

chmod +x /home/ward/backup-db.sh

# Add to crontab for daily backup at 2 AM
crontab -e
# Add: 0 2 * * * /home/ward/backup-db.sh
```

### Application Backup
```bash
# Backup application files
tar -czf ward-api-backup-$(date +%Y%m%d).tar.gz /path/to/ward-management-system/backend
```

## Performance Optimization

### Enable Gzip Compression in Nginx
Add to nginx configuration:
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
```

### Optimize MySQL
Edit `/etc/mysql/mysql.conf.d/mysqld.cnf`:
```ini
[mysqld]
innodb_buffer_pool_size = 1G
innodb_log_file_size = 256M
max_connections = 200
query_cache_size = 64M
```

### PM2 Cluster Mode
Already configured in ecosystem.config.js for optimal performance.

## Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **JWT Secret**: Use strong, randomly generated secrets
3. **Database Credentials**: Use strong passwords and limited privileges
4. **HTTPS**: Always use SSL in production
5. **CORS**: Configure strict CORS origins
6. **Rate Limiting**: Already configured to prevent abuse
7. **Input Validation**: All inputs validated with class-validator
8. **SQL Injection Prevention**: TypeORM parameterized queries prevent this
9. **XSS Prevention**: Never trust user input, always sanitize
10. **CSRF Protection**: Use CSRF tokens for state-changing operations

## Troubleshooting

### Application Won't Start
```bash
# Check logs
pm2 logs ward-management-api

# Check if port is in use
netstat -tlnp | grep 3000

# Check database connection
mysql -u ward_admin -p ward_management_system
```

### Database Connection Issues
```bash
# Test MySQL connection
mysql -h localhost -u ward_admin -p ward_management_system

# Check MySQL service
sudo systemctl status mysql

# Check firewall
sudo ufw status
```

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear dist and rebuild
rm -rf dist
npm run build
```

### TypeORM Sync Issues
```bash
# In development, enable auto-sync in .env:
# synchronize: true

# In production, disable sync:
# synchronize: false
```

## Health Check

Create a health check endpoint or use:
```bash
curl http://localhost:3000/api/v1/auth/profile
```

## Scaling

### Horizontal Scaling
1. Use PM2 cluster mode (already configured)
2. Load balance with Nginx
3. Use multiple servers behind a load balancer

### Vertical Scaling
1. Increase server resources (CPU, RAM)
2. Optimize MySQL configuration
3. Add database indexes

## Maintenance

### Regular Tasks
1. Monitor logs daily
2. Review disk space usage
3. Check database performance
4. Review security logs
5. Update dependencies monthly
6. Test backup restoration quarterly

### Updates
```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Rebuild
npm run build

# Restart application
pm2 restart ward-management-api
```

## Support

For issues or questions:
1. Check application logs
2. Review API documentation
3. Check database logs
4. Contact development team

## Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)
- [PM2 Documentation](https://pm2.keymetrics.io)
- [MySQL Documentation](https://dev.mysql.com/doc)
- [Nginx Documentation](https://nginx.org/en/docs)
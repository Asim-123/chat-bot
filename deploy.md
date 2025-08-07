# Deployment Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   Create a `.env` file:
   ```env
   OPENAI_API_KEY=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
   PORT=5000
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Production Deployment

### Option 1: Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel)**
1. Connect your GitHub repository to Vercel
2. Set build command: `npm run build`
3. Set output directory: `build`
4. Add environment variables in Vercel dashboard

**Backend (Railway)**
1. Connect your GitHub repository to Railway
2. Set start command: `npm run server`
3. Add environment variables in Railway dashboard

### Option 2: AWS Deployment

**Frontend (S3 + CloudFront)**
```bash
npm run build
aws s3 sync build/ s3://your-bucket-name
```

**Backend (EC2)**
```bash
# Install PM2
npm install -g pm2

# Start the server
pm2 start server/index.js --name "chatbot-api"
```

### Option 3: Docker Deployment

**Dockerfile**
```dockerfile
FROM node:18-alpine

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 5000
CMD ["npm", "run", "server"]
```

**Docker Compose**
```yaml
version: '3.8'
services:
  chatbot:
    build: .
    ports:
      - "5000:5000"
    environment:
      - OPENAI_API_KEY=${OPENAI_API_KEY}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |
| `PORT` | Server port (default: 5000) | No |
| `NODE_ENV` | Environment (production/development) | No |

## API Endpoints

- `POST /api/chat` - Send message to AI
- `GET /api/health` - Health check
- `GET /` - API info

## Monitoring

- Health checks available at `/api/health`
- Error logging in server console
- Frontend error boundaries for React errors

## Security Considerations

1. **API Key Protection**: Never expose API keys in client-side code
2. **CORS Configuration**: Configure CORS for production domains
3. **Rate Limiting**: Implement rate limiting for API endpoints
4. **Input Validation**: Validate all user inputs
5. **HTTPS**: Use HTTPS in production

## Performance Optimization

1. **Frontend**: React 18 with optimized builds
2. **Backend**: Express with compression middleware
3. **Caching**: Implement response caching for common queries
4. **CDN**: Use CDN for static assets

## Troubleshooting

**Common Issues:**
- CORS errors: Check CORS configuration
- API key errors: Verify environment variables
- Port conflicts: Change PORT in .env file
- Build errors: Clear node_modules and reinstall

**Debug Commands:**
```bash
# Check server logs
npm run server

# Check frontend build
npm run build

# Test API endpoint
curl http://localhost:5000/api/health
``` 
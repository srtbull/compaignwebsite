# Deployment Setup Guide

## Overview
This guide will help you set up automatic deployment from your local Git repository to your Hetzner server.

## Step 1: Create GitHub Repository
1. Go to GitHub.com and create a new repository
2. Name it something like `primevideowebsite`
3. Make it public or private (your choice)

## Step 2: Add Remote Origin
```bash
git remote add origin https://github.com/YOUR_USERNAME/primevideowebsite.git
git branch -M main
git push -u origin main
```

## Step 3: Set Up GitHub Secrets
In your GitHub repository, go to Settings > Secrets and variables > Actions, then add:

- `HETZNER_HOST`: Your server IP address
- `HETZNER_USERNAME`: Your server username (usually `root`)
- `HETZNER_SSH_KEY`: Your private SSH key (the entire key content)
- `HETZNER_PORT`: SSH port (usually `22`)

## Step 4: Set Up Your Hetzner Server
1. SSH into your server
2. Navigate to web directory: `cd /var/www/html`
3. Clone your repository: `git clone https://github.com/YOUR_USERNAME/primevideowebsite.git .`
4. Make deploy script executable: `chmod +x deploy.sh`

## Step 5: Test Deployment
1. Make a small change to your website
2. Commit and push: `git add . && git commit -m "Test deployment" && git push`
3. Check GitHub Actions tab to see deployment progress
4. Verify changes appear on your website

## Manual Deployment
If you need to deploy manually on the server:
```bash
cd /var/www/html
./deploy.sh
```

## Troubleshooting
- Check GitHub Actions logs for deployment errors
- Verify SSH key permissions on server
- Ensure web server (Nginx/Apache) is running
- Check file permissions in `/var/www/html`

## File Structure
- `.github/workflows/deploy.yml` - GitHub Actions workflow
- `deploy.sh` - Server-side deployment script
- `.gitignore` - Git ignore rules

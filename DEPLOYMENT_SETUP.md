# Deployment Setup Guide (SFTP Version)

## Overview
This guide will help you set up automatic deployment from your local Git repository to your Hetzner SFTP server.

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

- `HETZNER_HOST`: Your server IP address (e.g., `www416.your-server.de`)
- `HETZNER_USERNAME`: Your SFTP username (e.g., `robwas`)
- `HETZNER_PASSWORD`: Your SFTP password

## Step 4: Test Deployment
1. Make a small change to your website
2. Commit and push: `git add . && git commit -m "Test deployment" && git push`
3. Check GitHub Actions tab to see deployment progress
4. Verify changes appear on your website

## How It Works
- Every `git push` to main triggers the GitHub Actions workflow
- The workflow uploads your website files directly to your Hetzner server via SFTP
- No server-side commands needed - just file uploads
- Excludes unnecessary files like .git, README, and deployment scripts

## File Structure
- `.github/workflows/deploy.yml` - GitHub Actions SFTP workflow
- `.gitignore` - Git ignore rules

## Troubleshooting
- Check GitHub Actions logs for deployment errors
- Verify SFTP credentials are correct
- Ensure your server directory path is correct (`/var/www/html/`)
- Check that your SFTP user has write permissions to the target directory

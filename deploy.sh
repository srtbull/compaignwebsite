#!/bin/bash

# Deployment script for Prime Video website
# This script should be run on the Hetzner server

set -e  # Exit on any error

echo "Starting deployment..."

# Navigate to web directory
cd /var/www/html

# Pull latest changes
echo "Pulling latest changes from Git..."
git pull origin main

# Install dependencies if package.json exists
if [ -f package.json ]; then
    echo "Installing Node.js dependencies..."
    npm ci --production
fi

# Install PHP dependencies if composer.json exists
if [ -f composer.json ]; then
    echo "Installing PHP dependencies..."
    composer install --no-dev --optimize-autoloader
fi

# Set proper permissions
echo "Setting file permissions..."
sudo chown -R www-data:www-data /var/www/html
sudo chmod -R 755 /var/www/html

# Reload web server
echo "Reloading Nginx..."
sudo systemctl reload nginx

echo "Deployment completed successfully!"
echo "Website updated at: $(date)"

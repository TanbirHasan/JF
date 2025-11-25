#!/usr/bin/env bash
set -e

cd /opt/Jamaafunding-frontend

echo "Pulling latest code from origin/develop..."
git fetch origin
git reset --hard origin/develop

echo "Installing dependencies with yarn..."
# If you use yarn.lock, this keeps versions locked
yarn install --frozen-lockfile || yarn install

echo "Remove old build directory..."
rm -rf .next

echo "Building Next.js app (yarn build)..."
yarn build

echo "Restarting jamaa-frontend.service..."
sudo systemctl restart jamaa-frontend.service

echo "Frontend deployment completed successfully!"
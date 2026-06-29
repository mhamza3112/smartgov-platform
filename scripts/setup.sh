#!/usr/bin/env bash
set -euo pipefail
cp .env.example .env
cd backend && npm install
cd ../frontend && npm install

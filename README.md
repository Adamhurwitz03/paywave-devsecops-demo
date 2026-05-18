# PayWave Digital — Demo Repository

This repository demonstrates dependency management and Software Composition Analysis (SCA) using GitHub Dependabot as part of a DevSecOps strategy.

## Purpose

This project intentionally uses outdated dependencies to trigger Dependabot alerts, demonstrating how SCA tools identify vulnerable open-source components in a CI/CD pipeline.

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | 4.17.1 | Web framework |
| jsonwebtoken | 8.5.1 | JWT authentication |
| lodash | 4.17.20 | Utility functions |
| axios | 0.21.1 | HTTP client |
| helmet | 4.6.0 | Security headers |

## Enabling Dependabot

1. Go to **Settings → Code security and analysis**
2. Enable **Dependabot alerts**
3. Enable **Dependabot security updates**

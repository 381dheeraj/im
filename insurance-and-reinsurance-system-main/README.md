# Insurance and Reinsurance System

This project now includes a simple Docker and Jenkins setup for learning CI/CD.

## Run locally with Docker

```bash
docker compose up --build
```

Then open:

- Frontend: http://localhost:5174
- Backend: http://localhost:5001
- MongoDB: mongodb://localhost:27017

## Jenkins pipeline

The included Jenkinsfile builds the backend image, builds the frontend image, runs the containers with Docker Compose, and performs a smoke test.

## Learning path

1. Start with Docker images and containers.
2. Build the frontend and backend separately.
3. Use Docker Compose to connect them.
4. Add Jenkins to automate the build.
5. Extend the pipeline with tests and deployment stages.

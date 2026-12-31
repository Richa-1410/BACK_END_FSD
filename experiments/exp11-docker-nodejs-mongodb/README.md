# Experiment 11: Dockerize Node.js + MongoDB App

## 1. Build and Run Docker Image Locally
If MongoDB is running locally on your host machine:
```bash
docker build -t student-node-app .
docker run -d -p 3000:3000 -e MONGODB_URI="mongodb://host.docker.internal:27017" --name student-api student-node-app
```

Verify:
```bash
curl http://localhost:3000/health
```

## 2. Run App + MongoDB Together with Docker Compose
```bash
docker compose up --build
```

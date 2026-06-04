# TaskFlow ⚡

A simple full-stack task manager built for practicing Docker & Kubernetes locally — no cloud provider needed.

## Tech Stack

- **Frontend** — React (Vite) served via Nginx
- **Backend** — Node.js + Express REST API
- **Database** — PostgreSQL
- **Containerization** — Docker + Docker Compose
- **Orchestration** — Kubernetes (Minikube)

---

## Project Structure

```
k8s-tasks-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AddTaskForm.jsx
│   │   │   └── TaskCard.jsx
│   │   ├── hooks/
│   │   │   └── useTasks.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── nginx.conf
│   ├── Dockerfile
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── tasks.js
│   │   ├── db.js
│   │   └── index.js
│   ├── Dockerfile
│   └── package.json
├── database/
│   └── init.sql
├── k8s/
│   ├── postgres.yaml
│   ├── backend.yaml
│   └── frontend.yaml
├── docker-compose.yml
└── README.md
```

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Minikube](https://minikube.sigs.k8s.io/docs/start/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)

---

## Option A — Run with Docker Compose (recommended first step)

```bash
docker compose up --build
```

Visit: http://localhost:3000

To stop:
```bash
docker compose down
```

To stop and remove all data:
```bash
docker compose down -v
```

---

## Option B — Run with Kubernetes (Minikube)

### 1. Start Minikube
```bash
minikube start --driver=docker
```

### 2. Point Docker to Minikube's internal registry
```bash
eval $(minikube docker-env)
```

### 3. Build images inside Minikube
```bash
docker build -t taskflow-backend:latest ./backend
docker build -t taskflow-frontend:latest ./frontend
```

### 4. Load the database schema as a ConfigMap
```bash
kubectl create configmap postgres-init --from-file=init.sql=./database/init.sql
```

### 5. Apply all Kubernetes manifests
```bash
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
```

### 6. Check everything is running
```bash
kubectl get pods
kubectl get services
```

All pods should show `Running` status.

### 7. Open the app
```bash
minikube service frontend
```

Or visit: http://localhost:30000

---
## Teardown

```bash
# Remove application
kubectl delete -f k8s/

# Verify pods and services are removed
kubectl get pods
kubectl get services

# Remove ConfigMap
kubectl delete configmap postgres-init

# Verify ConfigMap is removed
kubectl get configmaps

# Stop Minikube
minikube stop

# Return Docker to normal
eval $(minikube docker-env -u)
```
## Useful Commands

### Docker Compose
```bash
# View running containers
docker compose ps

# View logs
docker compose logs -f backend

# Rebuild a single service
docker compose up --build backend
```

### Kubernetes
```bash
# Watch pods start up
kubectl get pods -w

# View backend logs
kubectl logs deployment/backend

# View frontend logs
kubectl logs deployment/frontend

# Describe a pod (for debugging)
kubectl describe pod <pod-name>

# Tear everything down
kubectl delete -f k8s/
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

---

## Features

- ✅ Create, edit, and delete tasks
- ✅ Update task status (To Do → In Progress → Done)
- ✅ Filter tasks by status
- ✅ Data persists in PostgreSQL
- ✅ Health check endpoint for Kubernetes probes
- ✅ Nginx reverse proxy for API routing

---

## Learning Goals

- Understand how frontend, backend, and database communicate inside containers
- Write and apply Kubernetes Deployment and Service manifests
- Use ConfigMaps to pass files into pods
- Use PersistentVolumeClaims for database storage
- Use NodePort to expose services locally
- Use health probes for Kubernetes liveness and readiness checks

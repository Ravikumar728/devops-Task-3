# Kubernetes Microservices Deployment

This project deploys a 3-tier microservices app using Kubernetes.

## Components
- **Frontend:** Node.js Express app serving UI
- **Backend:** Node.js REST API connected to MongoDB
- **Database:** MongoDB container

## Steps to Deploy
1. Start Minikube: `minikube start`
2. Apply all YAML files in the `k8s/` folder.
3. Check services and pods using:
4. Access the frontend app:
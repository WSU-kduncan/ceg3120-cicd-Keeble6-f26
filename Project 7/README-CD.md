
# Project 7 – Continuous Deployment (CD)

## Project Overview
This project implements an automated deployment process using GitHub Webhooks, an AWS EC2 Ubuntu server, Docker, and a deployment refresh script.

The goal is to automatically update the website whenever a new change is pushed to the GitHub repository.

## Technologies Used
- AWS EC2 (Ubuntu 26.04 LTS)
- Docker
- Docker Hub
- GitHub Webhooks
- Node.js
- Express
- GitHub Repository

## Deployment Architecture
1. A developer pushes changes to the GitHub repository.
2. GitHub sends a webhook POST request to the AWS EC2 server.
3. The webhook listener receives the event on port 9000.
4. The listener triggers the deployment refresh script.
5. The script pulls the latest Docker image from Docker Hub.
6. The old website container is removed.
7. A new container starts with the updated image.
8. The website is available on port 80.

## Webhook Listener
The webhook listener runs on the AWS EC2 Ubuntu server using Node.js and Express.

- Webhook endpoint: `/webhook`
- Listener port: `9000`
- GitHub event: Push event

## Deployment Script
The deployment script is located at:

`Project 7/deployment/refresh.sh`

The script performs the following operations:
- Pulls the latest Docker image.
- Stops and removes the previous container.
- Creates a new container.
- Maps port 80.
- Configures the container to restart unless stopped.

## Docker Configuration
Docker image:

`jadakeeble/ceg3120-cicd:latest`

Container name:

`project7-website`

## Testing
The deployment process will be tested by:
1. Making a change to the website.
2. Pushing the change to GitHub.
3. Verifying that GitHub successfully delivers the webhook.
4. Confirming that the deployment script runs.
5. Checking that the updated website loads from the EC2 server.

## Project Files
- `README-CD.md` – Deployment documentation.
- `deployment/refresh.sh` – Automated website refresh script.

## Conclusion
This project demonstrates continuous deployment by connecting GitHub Webhooks, an AWS EC2 server, Docker, and an automated deployment script to update a website after repository changes.
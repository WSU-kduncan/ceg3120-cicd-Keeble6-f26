
Continuous Deployment Project Overview


What is the goal of this project
The goal of this project is  Script a refresh of a running container
Use GitHub webhooks to keep production up to date
Validate that a webhook payload came from a trusted sender
Contrast GitHub webhooks with DockerHub webhooks and  deploying the image in your DockerHub repository to servers that will run the application in the container.

What tools are used in this project and what are their roles
Github - Project code 
Dockerhub- for my image 
Docker- run my container
AWS EC2 - webhook listener and website container 
Github actions - pushes it to docker hub 
VS Code- edit my files
 and many more 

Diagram of project



Resources:

w3.schools 






Part 1 Script a Refresh

EC2 Instance Details
AMI information: Ubuntu Server 26.04 LTS
Instance type: t2.medium
Recommended volume size:30 GiB
Security Group configuration: Type : SSH Protocol:TCP Port:22  HTTP TCP Port 80  Custom TCP 9000
Security Group configuration justification / explanation  Port 22 is my ip address and wright state network and Port 8- open to all ip address and 9000 is the webhook.

![EC2 Security Group](images/ec2-security-group.png)

How to install Docker for OS on the EC2 instance:sudo apt update
sudo apt install -y docker.io
sudo systemctl start docker
sudo systemctl enable docker
Additional dependencies based on OS on the EC2 instance:systemd: Manages the webhook listener and starts it automatically when the instance boots.
How to confirm Docker is installed and that OS on the EC2 instance can successfully run containers:
 docker --version and docker ps 

![Docker Installation](images/docker-installation.png)





How to pull container image from DockerHub repository:docker pull jadakeeble/ceg3120-cicd:latest

How to run container from image:docker run -d --name project7-website -p 80:80 --restart unless-stopped jadakeeble/ceg3120-cicd:latest

Note the differences between using the -it flag and the -d flags and which you would recommend once the testing phase is complete: The -it flag  reuns a container interactivity  and the -d flag runs the container in detached mode i think -d because  the web application  can be running in the background.

How to verify that the container is successfully serving the web application: Docker ps was also used  and your public ip address which for me was http://52.87.106.170


DockerHub Repository
![DockerHub Repository](<images/docker hub.png>)


Running Docker Container
![Running Docker Container](<images/docker ps.png>)




Website running in browser
![Website running in browser](images/Browser.png)










Description of the bash script: The Deployment of the latest website container image from DockerHub.

How to test / verify that the script successfully performs its taskings: It took my latest image from dockerhub. it removed my old contained. stopped my runnign container, made my new coantiner using my image and and finds port 80 

LINK to bash script in repository:
https://github.com/WSU-kduncan/ceg3120-cicd-Keeble6-f26/blob/main/deployment/refresh.sh

Refresh Script
![Refresh Script](images/07-refresh-script.png)



Container Before Refresh
![Container Before Refresh](images/06-container-before-refresh.png)






Refresh Script Successful
![Refresh Script Successful](images/08-refresh-script-success.png)







Container After Refresh
![Container After Refresh](images/09-container-after-refresh.png)




Website After Refresh
![Website After Refresh](images/11-website-after-refresh.png)



Part 2 Listen 


How to install adnanh's webhook to the EC2 instance:

![Webhook Hook Loaded](images/21-webhook-hook-loaded.png)

How to verify successful installation: sudo systemctl status github-webhook.service![Webhook Invalid Signature Test](images/22-webhook-invalid-signature-test.png)

Summary of the webhook definition file:I couldnt find it 
![Container Unchanged After Invalid Request](images/23-container-unchanged-after-invalid-request.png)
How to verify definition file was loaded by webhook:I counldent find it  
![Container Unchanged After Invalid Request](images/23-container-unchanged-after-invalid-request.png)
How to verify webhook is receiving payloads that trigger it:got to github then settings then webhooks then recent deliveries![Adnanh Webhook Service File](images/24-adnanh-webhook-service-file.png)

how to monitor logs from running webhook:sudo journalctl -u github-webhook.service -f
![Adnanh Webhook Service Enabled](images/25-adnanh-webhook-service-enabled.png)
what to look for in docker process views:docker ps, checking image, container name, status, and port mapping.
![Adnanh Webhook Service Running](images/26-adnanh-webhook-service-running.png)
LINK to definition file in repository: I dont have one 

Summary of webhook service file contents:deployment/github-webhook.service starts my listener 

How to enable and start the webhook service:sudo systemctl enable github-webhook.service and sudo systemctl start github-webhook.service

How to verify webhook service is capturing payloads and triggering bash script:I did this by checking my responses and EC2 logs and my docker container

LINK to service file in repository:
https://github.com/WSU-kduncan/ceg3120-cicd-Keeble6-f26/blob/main/deployment/github-webhook.service


![Adnanh Webhook Service Logs](images/27-adnanh-webhook-service-logs.png)






Part 3 


How to enable GitHub to send payloads to the EC2 webhook listener:
Creating a webhook in github and having pay loads send to the webhook listener on the EC2 instance.

Payload URL: http://52.87.106.170:9000/webhook

Content type: application/json

Secret: A shared secret stored securely in GitHub Actions secrets and in the EC2 listener's .env file.

Event: Push 

![GitHub Webhook Configuration](images/github-webhook-configuration.png)


Which event you chose, what triggers it to send a payload to the EC2 webhook listener, and why you chose it over the other events you considered, including push: I did workflow runs because it  showed  when my workflow was completed  i wanted to be able to refresh the website ans it would change to what i changed it too.

![GitHub Workflow Runs Event](images/workflow-runs-event.png)

How to verify a successful payload delivery:
github then settings then webhooks then recent deliveries and it will show the response 200 


![GitHub Webhook Response 200](images/github-webhook-response-200.png)



How to validate that your webhook only triggers when requests are coming from GitHub:The listener  said to me missing signiture and then unauthorized 

    Negative Webhook Test
![Negative Webhook Test](images/negative-webhook-test.png)


Webhook Rejection Log
![Webhook Rejection Log](images/negative-webhook-rejection-log.png)


Container Unchanged After Negative Test
![Container Unchanged After Negative Test](images/negative-test-container-unchanged.png)


What event sends a payload, and when that happens in your pipeline:workflow run  event sends a payload  it pushed my image listener runs my refresh.sh

**GitHub Workflow Run Success**

![GitHub Workflow Run Success](images/github-webhook-workflow-success.png)

**Automatic Deployment Success*

![Automatic Deployment Success](images/automatic-deployment-success.png)

How the receiving server can verify who sent the payload:
By the signiture and by the secret 
Which you would use for this deployment, and why:
workflow run because that is the main part where my webpage could change by refreshing the page using push would trigger deployment.








Testing and proof



Instance and Security Group - your EC2 instance running, and its Security Group inbound rules, including the port your webhook listens on.


![EC2 Security Group](images/ec2-security-group.png)


Docker on the instance - docker --version, and docker ps running without sudo.

![Docker Version and Running Containers](images/docker-version-ps.png)


Site from your image - docker ps showing your DockerHub image running with its port mapping, and a browser showing your site at the instance's public IP.

![Docker Container Running](<images/docker ps.png>)

![Website Running in Browser](images/Browser.png)

Refresh script - docker ps before and after running your script, showing a new container ID running the latest image.

![Container Before Refresh](images/06-container-before-refresh.png)

![Refresh Script](images/07-refresh-script.png)

![Refresh Script Successful](images/08-refresh-script-success.png)

![Container After Refresh](images/09-container-after-refresh.png)

![Website After Refresh](images/11-website-after-refresh.png)



Restart behavior - docker inspect --format '{{.HostConfig.RestartPolicy.Name}}' <container> showing your restart policy, and uptime with docker ps after a reboot showing the container came back on its own.


![Docker Restart Policy](images/10-restart-policy.png)

![Docker Enabled at Boot](images/12-docker-enabled-at-boot.png)

![Container Before Reboot](images/13-container-before-reboot.png)

![Container After Reboot](images/14-container-after-reboot.png)

![Website After Reboot](images/15-website-after-reboot.png)




Hook loaded - webhook log output showing your definition file was loaded and your hook is available.





Service - systemctl status webhook showing the service active and enabled, including after the reboot from item 5.



![Webhook Service Active and Enabled](images/webhook-service-active-enabled.png)



Payload delivery - your GitHub webhook's Recent Deliveries showing a successful delivery to your instance, and the webhook log entry for that delivery.

![GitHub Workflow Run Successful Delivery](images/github-webhook-workflow-success.png)




Negative test - send a request to your hook that does not meet your trigger rules (for example, a curl POST without a valid signature). Show the response, the webhook log entry, and docker ps showing that the container ID did not change.


![Negative Webhook Test](images/negative-webhook-test.png)

![Invalid Signature Rejection Log](images/negative-webhook-rejection-log.png)

![Container Unchanged After Negative Test](images/negative-test-container-unchanged.png)





End to end - after pushing a new tag with a visible change, the site in a browser and docker ps before and after, showing a new container ID and your change without you logging in to the instance.

![Automatic Deployment Success](images/automatic-deployment-success.png)

![Website Version 1.0.8](images/version-1.0.8-live-website.png)

![Deployment Version 1.0.8](images/deployment-version-1.0.8.png)
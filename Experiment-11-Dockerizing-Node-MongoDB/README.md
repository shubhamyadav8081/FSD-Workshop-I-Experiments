\# Experiment 11: Dockerizing a Node.js and MongoDB Application



\## Student Details

\- \*\*Name:\*\* SHUBHAM YADAV

\- \*\*Roll Number:\*\* 2500320310122

\- \*\*Branch:\*\* ECE



\## Aim

To understand Docker and containerization and to create and run a Docker image for a Node.js REST API connected to MongoDB.



\## Objectives

1\. Understand Docker images, containers, Dockerfile and port mapping.

2\. Create a Docker image for a Node.js application.

3\. Run the Node.js application inside a Docker container.

4\. Connect the application container to MongoDB.

5\. Test the REST API and check container logs.



\## Theory



\- \*\*Docker:\*\* A platform used to build and run applications inside containers.

\- \*\*Docker Image:\*\* A package containing the application and its required dependencies.

\- \*\*Docker Container:\*\* A running instance of a Docker image.

\- \*\*Dockerfile:\*\* A file containing instructions to build a Docker image.

\- \*\*Port Mapping:\*\* It connects a port on the host machine to a port inside a container.



\## Procedure



\### Step 1: Prepare the Node.js Application

The Express REST API created in Experiment 09 was used for this experiment.



\### Step 2: Create Dockerfile

The following Dockerfile was created:



```dockerfile

FROM node:22

WORKDIR /app

COPY package\*.json ./

RUN npm ci

COPY . .

EXPOSE 3000

CMD \["npm", "start"]

```



\### Step 3: Create .dockerignore

The following files and folders were excluded:



```text

node\_modules

.env

.git

```



\### Step 4: Build Docker Image



```powershell

docker build -t student-api .

```



\### Step 5: Create Docker Network



```powershell

docker network create student-network

```



\### Step 6: Run MongoDB Container



```powershell

docker run -d --name student-mongo --network student-network -p 27017:27017 mongo:7

```



\### Step 7: Run Node.js API Container



```powershell

docker run -d --name student-api-container --network student-network -p 3001:3000 -e PORT=3000 -e MONGODB\_URI=mongodb://student-mongo:27017/studentDB student-api

```



\### Step 8: Test the API



The API was tested in a web browser using:



`http://localhost:3001/students`



The API returned the student records successfully.



\### Step 9: Check Docker Logs



```powershell

docker logs student-api-container

```



The logs confirmed that MongoDB connected successfully and the Node.js server started.



\### Step 10: Stop Containers



```powershell

docker stop student-api-container student-mongo

```



\## Result

Successfully


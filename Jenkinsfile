
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                dir('Inventory-API') {
                    sh 'npm ci'
                }
            }
        }

        stage('Test') {
            steps {
                dir('Inventory-API') {
                    sh 'npm test'
                }
            }
        }

        stage('Build Docker Image') {
            steps {
                dir('Inventory-API') {
                    sh 'docker build -t inventory-api .'
                }
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f inventory-container || true

                    docker run -d \
                      --restart unless-stopped \
                      -p 3000:3000 \
                      --name inventory-container \
                      inventory-api

                    docker ps
                '''
            }
        }
    }

    post {
        success {
            echo 'Deployment successful!'
        }

        failure {
            echo 'Pipeline failed. Deployment blocked.'
        }
    }
}

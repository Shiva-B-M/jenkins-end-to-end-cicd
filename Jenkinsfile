
pipeline {

    agent { label 'Slave 1' }

    stages {

        stage('Git Checkout') {
            steps {
                echo 'Downloading source code from GitHub'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                echo 'Installing Node.js dependencies'
                sh 'npm install'
            }
        }

        stage('Run Test Cases') {
            steps {
                echo 'Executing application test cases'
                sh 'node ./node_modules/jest/bin/jest.js'
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building Docker image'
                sh '''
            docker build \
            -t shivabm/jenkins-cicd-app:${BUILD_NUMBER} \
            -t shivabm/jenkins-cicd-app:latest .
        '''
            }
        }

        stage('Push Docker Image') {
            steps {
                echo 'Pushing Docker image to Docker Hub'

                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        set +x

                        echo "$DOCKERHUB_TOKEN" | docker login \
                        -u "$DOCKERHUB_USER" --password-stdin

                        docker push shivabm/jenkins-cicd-app:${BUILD_NUMBER}

                        docker push shivabm/jenkins-cicd-app:latest

                        docker logout
                    '''
                }
            }
        }

    }    
    post {
        success {
            echo 'CI Pipeline completed successfully!'
        }

        failure {
            echo 'CI Pipeline failed. Check the console output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}


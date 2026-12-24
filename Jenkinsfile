
pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
    }

    stages {

        stage('Clone Repository') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/nikhil-programmer-official/CodeAlpha_Socialsky.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t socialsky:v1 .'
            }
        }

        stage('Deploy Application') {
            steps {
                sh '''
                    docker compose down || true
                    docker compose up -d --build
                '''
            }
        }
    }
}

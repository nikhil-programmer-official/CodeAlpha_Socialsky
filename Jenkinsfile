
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
                    docker rm -f socialsky-container || true

                    docker run -d \
                        --name socialsky-container \
                        --restart unless-stopped \
                        -p 80:3000 \
                        socialsky:v1
                '''
            }
        }
    }
}

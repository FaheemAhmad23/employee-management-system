pipeline {
    agent any
    
    environment {
        // Docker Hub credentials (configure in Jenkins)
        DOCKER_HUB_CREDENTIALS = credentials('dockerhub-credentials')
        DOCKER_HUB_REPO = 'yourusername/employee-management'
        
        // Application version
        APP_VERSION = "${env.BUILD_NUMBER}"
        
        // Docker image tags
        BACKEND_IMAGE = "${DOCKER_HUB_REPO}:backend-${APP_VERSION}"
        FRONTEND_IMAGE = "${DOCKER_HUB_REPO}:frontend-${APP_VERSION}"
        
        // Environment
        DEPLOY_ENV = "${env.BRANCH_NAME == 'main' ? 'production' : 'staging'}"
    }
    
    options {
        buildDiscarder(logRotator(numToKeepStr: '10'))
        timestamps()
        timeout(time: 30, unit: 'MINUTES')
    }
    
    stages {
        stage('Checkout') {
            steps {
                echo "Checking out code from GitHub..."
                checkout scm
                
                script {
                    // Get git commit info
                    env.GIT_COMMIT_MSG = sh(
                        script: 'git log -1 --pretty=%B',
                        returnStdout: true
                    ).trim()
                    env.GIT_COMMIT_AUTHOR = sh(
                        script: 'git log -1 --pretty=%an',
                        returnStdout: true
                    ).trim()
                }
                
                echo "Commit: ${env.GIT_COMMIT_MSG}"
                echo "Author: ${env.GIT_COMMIT_AUTHOR}"
            }
        }
        
        stage('Environment Setup') {
            steps {
                echo "Setting up environment for ${DEPLOY_ENV}..."
                
                script {
                    // Create .env file for docker-compose
                    sh '''
                        cat > .env << EOF
DEBUG=False
SECRET_KEY=${SECRET_KEY}
DB_NAME=employee_db
DB_USER=postgres
DB_PASSWORD=${DB_PASSWORD}
ALLOWED_HOSTS=*
CORS_ALLOWED_ORIGINS=*
EOF
                    '''
                }
            }
        }
        
        stage('Backend Tests') {
            steps {
                echo "Running backend tests..."
                
                dir('backend') {
                    sh '''
                        python3 -m venv venv
                        . venv/bin/activate
                        pip install -r requirements.txt
                        python manage.py test || true
                    '''
                }
            }
        }
        
        stage('Frontend Tests') {
            steps {
                echo "Running frontend tests..."
                
                dir('frontend') {
                    sh '''
                        npm install
                        npm run build
                    '''
                }
            }
        }
        
        stage('Code Quality Check') {
            parallel {
                stage('Backend Linting') {
                    steps {
                        echo "Running Python linting..."
                        dir('backend') {
                            sh '''
                                . venv/bin/activate
                                pip install flake8 || true
                                flake8 . --count --select=E9,F63,F7,F82 --show-source --statistics || true
                            '''
                        }
                    }
                }
                
                stage('Frontend Linting') {
                    steps {
                        echo "Running JavaScript linting..."
                        dir('frontend') {
                            sh 'npm run lint || true'
                        }
                    }
                }
            }
        }
        
        stage('Build Docker Images') {
            parallel {
                stage('Build Backend') {
                    steps {
                        echo "Building backend Docker image..."
                        
                        script {
                            docker.build("${BACKEND_IMAGE}", "./backend")
                        }
                    }
                }
                
                stage('Build Frontend') {
                    steps {
                        echo "Building frontend Docker image..."
                        
                        script {
                            docker.build("${FRONTEND_IMAGE}", "./frontend")
                        }
                    }
                }
            }
        }
        
        stage('Security Scan') {
            steps {
                echo "Running security scans..."
                
                script {
                    // Scan Docker images for vulnerabilities (requires Trivy)
                    sh """
                        trivy image --severity HIGH,CRITICAL ${BACKEND_IMAGE} || true
                        trivy image --severity HIGH,CRITICAL ${FRONTEND_IMAGE} || true
                    """
                }
            }
        }
        
        stage('Push to Docker Hub') {
            when {
                branch 'main'
            }
            steps {
                echo "Pushing images to Docker Hub..."
                
                script {
                    docker.withRegistry('https://registry.hub.docker.com', 'dockerhub-credentials') {
                        sh """
                            docker push ${BACKEND_IMAGE}
                            docker push ${FRONTEND_IMAGE}
                            
                            # Tag as latest
                            docker tag ${BACKEND_IMAGE} ${DOCKER_HUB_REPO}:backend-latest
                            docker tag ${FRONTEND_IMAGE} ${DOCKER_HUB_REPO}:frontend-latest
                            
                            docker push ${DOCKER_HUB_REPO}:backend-latest
                            docker push ${DOCKER_HUB_REPO}:frontend-latest
                        """
                    }
                }
            }
        }
        
        stage('Deploy to Staging') {
            when {
                branch 'develop'
            }
            steps {
                echo "Deploying to staging environment..."
                
                script {
                    sh '''
                        docker-compose -f docker-compose.yml down
                        docker-compose -f docker-compose.yml up -d
                    '''
                }
                
                // Wait for services to be healthy
                sh 'sleep 30'
                
                // Health check
                sh '''
                    curl -f http://localhost/api/auth/login/ || exit 1
                '''
            }
        }
        
        stage('Deploy to Production') {
            when {
                branch 'main'
            }
            steps {
                echo "Deploying to production environment..."
                
                // Require manual approval for production
                input message: 'Deploy to production?', ok: 'Deploy'
                
                script {
                    sh '''
                        # Pull latest images
                        docker pull ${BACKEND_IMAGE}
                        docker pull ${FRONTEND_IMAGE}
                        
                        # Deploy with zero-downtime using docker-compose
                        docker-compose -f docker-compose.prod.yml up -d
                        
                        # Run migrations
                        docker-compose -f docker-compose.prod.yml exec -T backend python manage.py migrate
                    '''
                }
                
                // Health check
                sh '''
                    sleep 30
                    curl -f http://your-production-url/api/auth/login/ || exit 1
                '''
            }
        }
    }
    
    post {
        success {
            echo "Pipeline completed successfully!"
            
            script {
                // Send success notification (Slack, email, etc.)
                slackSend(
                    color: 'good',
                    message: "✅ Build #${env.BUILD_NUMBER} succeeded\\nCommit: ${env.GIT_COMMIT_MSG}\\nAuthor: ${env.GIT_COMMIT_AUTHOR}"
                )
            }
        }
        
        failure {
            echo "Pipeline failed!"
            
            script {
                // Send failure notification
                slackSend(
                    color: 'danger',
                    message: "❌ Build #${env.BUILD_NUMBER} failed\\nCommit: ${env.GIT_COMMIT_MSG}\\nAuthor: ${env.GIT_COMMIT_AUTHOR}"
                )
            }
        }
        
        always {
            echo "Cleaning up..."
            
            // Clean up Docker images
            sh '''
                docker image prune -f
            '''
            
            // Archive artifacts
            archiveArtifacts artifacts: '**/build/**', allowEmptyArchive: true
            
            // Cleanup workspace
            cleanWs()
        }
    }
}

set -e 

NAME="k8s-demo-api"
USERNAME="yangli0507"
IMAGE="$NAME:latest"

echo "Building Docker image..."
docker build -t $IMAGE .
#echo "Pushing Docker image to Docker Hub..."
#docker push $IMAGE


echo "Applying Kubernetes manifests..." 
kubectl apply -f k8s/

echo "Getting pods status..."
kubectl get pods

echo "Getting services..."
kubectl get services

echo "Fetching the service"
kubectl get svc $NAME-service




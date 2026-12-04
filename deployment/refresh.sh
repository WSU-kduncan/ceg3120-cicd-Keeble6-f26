
#!/bin/bash

set -e

IMAGE="jadakeeble/ceg3120-cicd:latest"
CONTAINER="project7-website"

echo "Starting website refresh..."

docker pull "$IMAGE"

docker rm -f "$CONTAINER" 2>/dev/null || true

docker run -d \
  --restart unless-stopped \
  --name "$CONTAINER" \
  -p 80:80 \
  "$IMAGE"

echo "Website refresh completed successfully!"

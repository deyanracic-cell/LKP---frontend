#!/bin/bash

set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <image_name>" >&2
  echo "Example: $0 samberi/rn-lkp02/lkp_front" >&2
  exit 1
fi

IMAGE_NAME="$1"
KEY=$(basename "$IMAGE_NAME")
VALUE=$(grep -oP "^${KEY}=\K.*" choose_branch.txt 2>/dev/null)

if [ -z "$VALUE" ]; then
  echo "Error: No value found after ${KEY}= in choose_branch.txt" >&2
  exit 1
fi

# Получаем список всех тегов
TAG_LIST=$(curl -s "https://nexus.samberi.com/repository/docker-hosted/v2/${IMAGE_NAME}/tags/list" | jq -r '.tags[]' 2>/dev/null || true)

if [ -z "$TAG_LIST" ]; then
  echo "Error: Failed to get tags for image ${IMAGE_NAME}" >&2
  exit 1
fi

# Фильтруем по $VALUE и получаем last modified
declare -A TAGS

for TAG in $TAG_LIST; do
  if [[ "$TAG" == *"$VALUE"* ]]; then
    # Получаем дату последнего обновления
    HEADER=$(curl -sI -H "Accept: application/vnd.docker.distribution.manifest.v2+json" \
      "https://nexus.samberi.com/repository/docker-hosted/v2/${IMAGE_NAME}/manifests/${TAG}")

    DATE=$(echo "$HEADER" | grep -i '^Last-Modified:' | cut -d' ' -f2-)

    if [ -n "$DATE" ]; then
      TIMESTAMP=$(date -d "$DATE" +%s 2>/dev/null || date -j -f "%a, %d %b %Y %T %Z" "$DATE" +%s) # macOS fallback
      TAGS["$TAG"]=$TIMESTAMP
    fi
  fi
done

# Если нет подходящих тегов
if [ ${#TAGS[@]} -eq 0 ]; then
  echo "Error: No tags found matching '$VALUE'" >&2
  exit 1
fi

# Сортируем по дате
LATEST_TAG=$(for tag in "${!TAGS[@]}"; do
  echo "${TAGS[$tag]} $tag"
done | sort -nr | head -n1 | awk '{print $2}')

echo "$LATEST_TAG"

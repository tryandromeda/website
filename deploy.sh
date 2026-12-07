#!/usr/bin/env bash
set -euo pipefail

repo_dir="$(CDPATH= cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
app_name="${FLY_APP:-andromeda-website}"
platform="${DOCKER_PLATFORM:-linux/amd64}"
andromeda_version="${ANDROMEDA_VERSION:-latest}"
image_tag="${IMAGE_TAG:-deploy-$(date -u +%Y%m%d%H%M%S)}"
image="registry.fly.io/${app_name}:${image_tag}"
build_only=false

usage() {
  printf '%s\n' \
    'Build and deploy the Andromeda website.' \
    '' \
    'Usage ./deploy.sh [--build-only]' \
    '' \
    'FLY_APP selects the Fly app, default andromeda-website.' \
    'ANDROMEDA_VERSION selects a GitHub release tag, default latest.' \
    'DOCKER_PLATFORM selects the image platform, default linux/amd64.' \
    'IMAGE_TAG overrides the timestamped image tag.'
}
case "${1:-}" in
  --help|-h) usage; exit 0 ;;
  --build-only) build_only=true; shift ;;
esac
if [[ $# -ne 0 ]]; then usage >&2; exit 2; fi

command -v docker >/dev/null || { printf 'Docker is required.\n' >&2; exit 1; }
if ! docker info >/dev/null 2>&1; then
  printf 'Start Docker before building.\n' >&2
  exit 1
fi
if [[ "${build_only}" == false ]]; then
  command -v fly >/dev/null || { printf 'The Fly CLI is required.\n' >&2; exit 1; }
fi

printf 'Building %s\n' "${image}"
docker buildx build \
  --platform "${platform}" \
  --no-cache-filter download,app \
  --build-arg "ANDROMEDA_VERSION=${andromeda_version}" \
  --tag "${image}" --load "${repo_dir}"

if [[ "${build_only}" == true ]]; then exit 0; fi
fly auth docker
docker push "${image}"
fly deploy "${repo_dir}" --app "${app_name}" \
  --config "${repo_dir}/fly.toml" --image "${image}"

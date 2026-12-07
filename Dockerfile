FROM ubuntu:24.04 AS download

ARG TARGETARCH
ARG ANDROMEDA_VERSION=latest

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates curl \
    && rm -rf /var/lib/apt/lists/*

RUN set -eu; \
    case "${TARGETARCH}" in amd64|arm64) ;; *) exit 1 ;; esac; \
    case "${ANDROMEDA_VERSION}" in \
      latest) release_url="https://github.com/tryandromeda/andromeda/releases/latest/download" ;; \
      *) release_url="https://github.com/tryandromeda/andromeda/releases/download/${ANDROMEDA_VERSION}" ;; \
    esac; \
    curl --fail --location --retry 3 \
      "${release_url}/andromeda-linux-${TARGETARCH}" --output /andromeda; \
    chmod 0755 /andromeda

FROM ubuntu:24.04 AS runtime

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates libgcc-s1 libstdc++6 \
    && rm -rf /var/lib/apt/lists/* \
    && useradd --create-home --uid 10001 andromeda

COPY --from=download /andromeda /usr/local/bin/andromeda

FROM runtime AS app

WORKDIR /app
COPY --chown=10001:10001 . /app

ENV PORT=8000 ANDROMEDA_DIR=/home/andromeda/.cache/andromeda
USER andromeda
RUN andromeda --version && andromeda run --reload tests/check-content.ts

EXPOSE 8000
CMD ["andromeda", "run", "server.tsx"]

FROM mcr.microsoft.com/devcontainers/typescript-node:1-22-bookworm

RUN mkdir -p /home/node/.codex \
    && chown -R node:node /home/node/.codex

RUN npm install -g @openai/codex

WORKDIR /workspaces/ticktick-summary

FROM node:20-alpine

WORKDIR /app

RUN apk add --no-cache tzdata
ENV TZ="Asia/Shanghai"

# 依赖清单优先，利用 Docker 层缓存
COPY package.json ./
RUN npm config set registry https://registry.npmmirror.com && npm install --omit=dev

# 拷贝预编译产物（dist 由本地 mwtsc 生成，云端不跑 build，避免清空/重编译风险）
COPY . .

ENV NODE_ENV=production
EXPOSE 8001

# Render 通过 PORT 环境变量注入端口，server.js 会自动读取
CMD ["node", "server.js"]

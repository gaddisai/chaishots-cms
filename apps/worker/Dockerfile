FROM node:18

WORKDIR /app

# copy worker package files
COPY apps/worker/package*.json ./
RUN npm install --no-audit --no-fund


# copy worker source
COPY apps/worker ./

# copy prisma schema from api
COPY apps/api/prisma ./prisma

# generate prisma client
RUN npx prisma@5.22.0 generate --schema=./prisma/schema.prisma

CMD ["node", "index.js"]

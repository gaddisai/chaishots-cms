FROM node:18

WORKDIR /app

COPY package*.json ./
RUN npm install --no-audit --no-fund


COPY . .

# 🔑 Prisma schema exists here:
# /app/prisma/schema.prisma
RUN npx prisma@5.22.0 generate

EXPOSE 3000
CMD ["npm", "run", "start"]

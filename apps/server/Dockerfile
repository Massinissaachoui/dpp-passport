#imorter linux node.js npm ...
FROM node:24-alpine 

RUN apk add --no-cache curl

#chemin absolu 
WORKDIR /apps 

#source destination 
COPY package*.json ./ 

#executé lors de docker build 
RUN npm ci --omit=dev 

RUN mkdir -p logs && chown -R node:node /apps

USER node

COPY . .

EXPOSE 5000

CMD ["node", "src/server.js"] 
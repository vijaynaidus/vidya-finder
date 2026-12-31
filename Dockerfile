FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production PORT=10000
COPY server.js ./
COPY index.html manifest.webmanifest icon.svg icon-192.png icon-512.png ./public/
COPY host.js content.js guides.js plusdata.js mapdata.js index-data.js land.js tools.js plus.js extra.js coursedata.js courses.js app.js shell.js live.js sw.js ./public/
COPY data ./public/data
USER node
EXPOSE 10000
CMD ["node","server.js"]

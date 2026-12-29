FROM nginx:alpine
ENV PORT=10000
RUN mkdir -p /etc/nginx/templates && printf '%s\n' \
  'server {' \
  '  listen ${PORT};' \
  '  root /usr/share/nginx/html;' \
  '  index index.html;' \
  '  gzip on;' \
  '  gzip_types text/css application/javascript application/json;' \
  '}' > /etc/nginx/templates/default.conf.template
COPY index.html *.js /usr/share/nginx/html/
COPY data /usr/share/nginx/html/data
EXPOSE 10000

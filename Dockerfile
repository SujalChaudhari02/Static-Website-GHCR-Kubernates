FROM nginx:alpine

COPY index.html /usr/share/nginx/html/
COPY careers.html /usr/share/nginx/html/
COPY discover.html /usr/share/nginx/html/
COPY download.html /usr/share/nginx/html/
COPY login.html /usr/share/nginx/html/
COPY nitro.html /usr/share/nginx/html/
COPY safety.html /usr/share/nginx/html/

COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/

EXPOSE 80
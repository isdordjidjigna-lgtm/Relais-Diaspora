FROM docker.1ms.run/owasp/modsecurity-crs:4.25-nginx-alpine-lts

COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY docker/waf/modsec.conf /etc/nginx/modsec/main.conf
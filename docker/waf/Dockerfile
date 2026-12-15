FROM docker.1ms.run/owasp/modsecurity-crs:4.25-nginx-alpine-lts

# Les chemins sont relatifs au contexte de build (la racine du projet)
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
COPY docker/waf/modsec.conf /etc/nginx/modsec/main.conf
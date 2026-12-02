# Utilise PHP 8.4 avec FPM (version précise pour éviter les erreurs de manifeste)
FROM php:8.4.13-fpm-alpine

# Installe les dépendances...

# Installe les dépendances système nécessaires pour Laravel et PostgreSQL
RUN apk add --no-cache \
    git \
    curl \
    libpng-dev \
    oniguruma-dev \
    libxml2-dev \
    zip \
    unzip \
    postgresql-dev

# Installe les extensions PHP requises
RUN docker-php-ext-install pdo pdo_pgsql mbstring exif pcntl bcmath gd

# Installe Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Définit le dossier de travail
WORKDIR /var/www/html

# Copie le code (le reste sera monté par le volume en dev)
COPY . .

# Expose le port par défaut de PHP-FPM
EXPOSE 9000

CMD ["php-fpm"]
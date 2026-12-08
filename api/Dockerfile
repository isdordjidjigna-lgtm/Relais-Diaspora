# Utilise PHP 8.4 avec FPM
FROM docker.m.daocloud.io/library/php:8.4-fpm-alpine

# Installe les dépendances système
RUN apk add --no-cache \
    git \
    curl \
    libpng-dev \
    oniguruma-dev \
    libxml2-dev \
    zip \
    unzip \
    postgresql-dev \
    $PHPIZE_DEPS

# Installe les extensions PHP (PostgreSQL, etc.)
RUN docker-php-ext-install pdo pdo_pgsql mbstring exif pcntl bcmath gd

# Installe l'extension Redis
RUN pecl install redis && docker-php-ext-enable redis

# Installe Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Définit le dossier de travail
WORKDIR /var/www/html

# Copie le code
COPY . .

# Expose le port par défaut de PHP-FPM
EXPOSE 9000

CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
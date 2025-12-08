# Étape 1: Construction de l'image avec Node.js
FROM node:16 AS build

# Crée le répertoire de travail
WORKDIR /usr/src/app

# Copie les fichiers package.json et package-lock.json
COPY package*.json ./

# Installe les dépendances
RUN npm install

# Copie le reste du code source de l'application
COPY . .

# Étape 2: Compilation du code TypeScript (si tu utilises TypeScript)
RUN npm run build

# Étape 3: Créer une image plus petite pour exécuter l'application
FROM node:16

# Crée le répertoire de travail
WORKDIR /usr/src/app

# Copie les fichiers nécessaires depuis l'étape de construction
COPY --from=build /usr/src/app/package*.json ./
COPY --from=build /usr/src/app/dist ./dist

# Installe uniquement les dépendances de production
RUN npm install --only=production

# Expose le port sur lequel l'application va tourner
EXPOSE 3000

# Démarre l'application avec la commande de production
CMD ["node", "dist/main"]

# Pokedex React Application

## Overview

This project is a React-based Pokédex application that consumes the PokeAPI.

Features:

* Fetches first 20 Pokémon
* Displays Pokémon details on click
* Shows image, types, abilities and stats
* Loading and error handling

## Technologies Used

* React
* Docker
* Nginx
* OpenSSL
* PokeAPI

## Build React Application

```bash
npm install
npm start
```

## Build Docker Image

```bash
docker build -t pokedex-app .
```

## Run Application

```bash
docker run -d --name pokedex-container -p 8080:80 pokedex-app
```

## Run with Docker Compose

```bash
docker-compose up -d
```

## SSL Certificate

A self-signed SSL certificate was generated using OpenSSL.

## Nginx

Nginx is configured to:

* Redirect HTTP to HTTPS
* Terminate SSL
* Reverse proxy traffic to the React application

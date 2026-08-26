# boilerplate-node-clear

![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.2-000000?style=for-the-badge&logo=express&logoColor=white)
![pnpm](https://img.shields.io/badge/pnpm-11.21-F69220?style=for-the-badge&logo=pnpm&logoColor=white)
![dotenv](https://img.shields.io/badge/dotenv-17.4-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black)

Boilerplate de servidor Node.js con TypeScript y Express siguiendo una arquitectura limpia, con carga de variables de entorno mediante `dotenv` y `env-var`.

## Requisitos previos

- [Node.js](https://nodejs.org/) 24 o superior
- [pnpm](https://pnpm.io/) 11.21 o superior

## Descarga

Esta plantilla está pensada para arrancar un proyecto nuevo, así que ambos comandos aceptan un último argumento con el nombre de tu proyecto: la carpeta se creará con ese nombre en vez de `boilerplate-node-clear`.

Con `git`:

```fish
git clone https://github.com/soyboqueronpacomac/boilerplate-node-clear.git mi-proyecto
cd mi-proyecto
```

Con [`gh`](https://cli.github.com/) (GitHub CLI):

```fish
gh repo clone soyboqueronpacomac/boilerplate-node-clear mi-proyecto
cd mi-proyecto
```

## Instalación

Instalar las dependencias del proyecto:

```fish
pnpm install
```

Crear un archivo `.env` en la raíz del proyecto con las variables de entorno necesarias:

```env
PORT=9000
```

## Uso

Levantar el servidor en modo desarrollo (con recarga automática):

```fish
pnpm dev
```

Compilar el proyecto a JavaScript:

```fish
pnpm build
```

Levantar el servidor ya compilado:

```fish
pnpm start
```

## Estructura del proyecto

```
src/
├── config/
│   ├── envs/
│   │   └── envs.adapter.ts   # Adaptador de variables de entorno
│   └── index.ts
├── presentation/
│   ├── routes/
│   │   └── AppRoutes.ts      # Definición de rutas de la aplicación
│   └── ServerExpress.ts      # Configuración del servidor Express
├── types/
│   └── OptionsExpress.ts
└── main.ts                   # Punto de entrada de la aplicación
```

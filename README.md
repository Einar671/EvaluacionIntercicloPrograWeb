
## Inicialización de la base de datos

`sqlite3`:

```sh
sqlite3 database/vehiculos.sqlite < database/schema.sql
```

## Backend

En una terminal, desde la raíz del proyecto:

```sh
cd backend
npm install
npm run dev
```

La API queda disponible en `http://localhost:3000`:

- `GET http://localhost:3000/vehiculos`
- `POST http://localhost:3000/vehiculos`


## Frontend

En otra terminal, desde la raíz del proyecto:

```sh
cd frontend
npm install
ng serve -o
```

Angular abrirá la aplicación en el navegador. Mantén el backend ejecutándose en la otra terminal.


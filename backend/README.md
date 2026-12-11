# API de matrícula vehicular

API REST en Node.js y Express con persistencia SQLite. La implementación sigue el flujo `rutas → controladores → servicios → repositorio`.

## Requisitos

- Node.js 20 o superior
- npm

## Instalación y ejecución

```sh
cd backend
npm install
cp .env.example .env
npm start
```

La API escucha por defecto en `http://localhost:3000`. La base de datos se crea automáticamente en `database/vehiculos.sqlite` al iniciar el primer acceso. `DATABASE_PATH` en `.env` se interpreta desde la carpeta `backend`.

Para desarrollo con reinicio al cambiar archivos: `npm run dev`.

## Endpoints

### `GET /vehiculos`

Devuelve un arreglo JSON con los vehículos persistidos.

### `POST /vehiculos`

Recibe `Content-Type: application/json` y los campos:

```json
{
  "placa": "ABC-123",
  "propietario": "Ana Perez",
  "marca": "Audi",
  "fabricacion": 2009,
  "valor_comercial": 10000
}
```

Responde `201` con el vehículo y `impuesto` y `codigo_revision` calculados en el servicio. Los errores de validación responden `400`, una placa duplicada responde `409`, y los errores internos responden `500`, todos como `{ "mensaje": "..." }`.

La placa requiere un guion en el cuarto carácter y se normaliza a mayúsculas. El impuesto es 2.5 % del valor, más 10 % del impuesto base para años anteriores a 2010, menos USD 30 si la marca empieza con vocal; el mínimo es cero y se redondea a centavos. El código concatena los tres primeros caracteres de la placa, la longitud del propietario sin espacios exteriores y el último dígito del año.

## Persistencia

El esquema inicial está en [`../database/schema.sql`](../database/schema.sql). La aplicación también crea la tabla al conectarse, por lo que no es necesario ejecutar el esquema manualmente. El archivo SQLite se genera localmente y no debe incluirse en el repositorio.

## Pruebas

Ejecutar la suite con:

```sh
npm test
```

Resultado verificado: 3 pruebas aprobadas y 0 fallidas. También se comprobaron con `node --check` los archivos principales de la API.

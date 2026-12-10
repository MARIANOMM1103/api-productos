# API Productos — MySQL + Express

API REST con Express y MySQL (driver `mysql2`, SQL directo con placeholders `?`, sin ORM).
CRUD de **productos** y **categorías** (relación `productos.categoria_id → categorias.id`).

## Requisitos
- Node.js 18 o superior
- MySQL 8

## Instalación
```bash
npm install
cp .env.example .env      # y escribe tu contraseña de MySQL
mysql -u root -p < database.sql
npm start
```

## Endpoints

| Método | Ruta | SQL | Respuesta |
|---|---|---|---|
| GET | /productos | SELECT + INNER JOIN categorias | 200 + lista con el nombre de la categoría |
| GET | /productos/:id | SELECT | 200 · 404 |
| POST | /productos | INSERT (valida que exista la categoría) | 201 · 400 |
| PUT | /productos/:id | UPDATE | 200 · 400 · 404 |
| DELETE | /productos/:id | DELETE | 204 · 404 |
| GET/POST/PUT/DELETE | /categorias, /categorias/:id | CRUD completo | igual que productos |

## Pruebas
```bash
curl localhost:3000/productos
curl localhost:3000/productos/1
curl -X POST localhost:3000/productos -H "Content-Type: application/json" -d '{"nombre":"Refresco","precio":18.5,"categoria_id":1}'
curl -X PUT localhost:3000/productos/3 -H "Content-Type: application/json" -d '{"nombre":"Refresco 600ml","precio":20,"categoria_id":1}'
curl -X DELETE localhost:3000/productos/3 -i
```

Respuesta esperada de `GET /productos`:
```json
[
  { "id": 1, "nombre": "Café", "precio": "35.00", "categoria": "Bebidas" },
  { "id": 2, "nombre": "Galletas", "precio": "22.50", "categoria": "Snacks" }
]
```
> `mysql2` devuelve las columnas `DECIMAL` como texto (`"35.00"`) para no perder precisión.

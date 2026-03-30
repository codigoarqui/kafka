## Requisitos

- Node.js 18+
- Docker y Docker Compose

## Instalación

```bash
npm install
```

## Ejecución

### 1. Iniciar RabbitMQ

```bash
# Si es la primera vez (crea el contenedor):
docker run -d --name rabbitmq \
  -p 5672:5672 \
  -p 15672:15672 \
  rabbitmq:3-management

# Si el contenedor ya existe:
docker start rabbitmq
```

RabbitMQ estará disponible en:
- Broker: `localhost:5672`
- Panel de administración: `http://localhost:15672` (guest/guest)

### 2. Ejecutar la aplicación

```bash
npm run dev
```

### 3. Ver mensajes en RabbitMQ

Accede a `http://localhost:15672`.
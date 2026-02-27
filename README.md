# 🚀 Aplicación de Chat en Tiempo Real con WebSocket - Spring Boot

Este proyecto es una aplicación de chat en tiempo real desarrollada con **Spring Boot** utilizando el protocolo **WebSocket**.

Permite que múltiples usuarios se conecten simultáneamente y envíen mensajes que se transmiten en tiempo real a todos los clientes conectados.

---

## 📌 Tecnologías Utilizadas

- Java 17
- Spring Boot
- Spring Web
- WebSocket
- Thymeleaf
- Maven
- Postman (para pruebas de conexión WebSocket)

---

## 📂 Estructura del Proyecto

```
src/main/java/com/example/demo
│
├── GeeksforgeeksApplication.java
├── configuration/
│   └── WebSocketConfig.java
├── controller/
│   └── HomeController.java
└── handlers/
    └── SocketConnectionHandler.java

src/main/resources
├── static/
│   └── app.js
├── templates/
│   └── client.html
└── application.properties
```

---

## ⚙️ Funcionamiento

- El endpoint WebSocket está disponible en:

```
ws://localhost:8080/hello
```

- Cuando un usuario se conecta, se crea una sesión WebSocket.
- Los mensajes enviados por un usuario se retransmiten a todos los clientes conectados.
- El frontend utiliza la API WebSocket de JavaScript para conectarse al servidor.
- El backend gestiona las sesiones activas y realiza el broadcast de mensajes.

---

## ▶️ Cómo Ejecutar el Proyecto

1. Clonar el repositorio:

```
git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

2. Abrir el proyecto en Spring Tool Suite (STS) o IntelliJ IDEA.

3. Ejecutar la clase principal:

```
GeeksforgeeksApplication.java
```

4. Abrir el navegador en:

```
http://localhost:8080/
```

5. Abrir una segunda pestaña del navegador para probar el chat en tiempo real.

---

## 🧪 Prueba de Conexión con Postman

1. Abrir Postman.
2. Crear una nueva solicitud de tipo **WebSocket Request**.
3. Conectarse a:

```
ws://localhost:8080/hello
```

4. Enviar el siguiente mensaje en formato JSON:

```json
{
  "name": "Oscar",
  "message": "Hola desde Postman"
}
```

5. Verificar que el mensaje se retransmite correctamente.

---

## 🎯 Objetivos del Proyecto

- Comprender el funcionamiento del protocolo WebSocket.
- Implementar comunicación en tiempo real con Spring Boot.
- Configurar un endpoint WebSocket.
- Manejar sesiones activas en el servidor.
- Realizar pruebas de conexión con Postman.
- Implementar un sistema básico de chat en tiempo real.

---

## 👨‍💻 Autor

Oscar  
Proyecto académico – Implementación de WebSocket con Spring Boot.

---

## 📄 Licencia

Este proyecto fue desarrollado con fines educativos.

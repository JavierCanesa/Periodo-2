import express from "express";
import usersRouter from "./Routes/users.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());

//ruta GET en la raíz del servidor.
app.get("/", (req, res) => {
  res.send("Esto es una prueba con Express");
});

app.use("/users", usersRouter);

app.listen(process.env.PORT || 3000, () => {
  console.log(
    `Servidor corriendo en http://localhost: ${process.env.PORT || 3000}`,
  );
});

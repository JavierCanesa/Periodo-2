import { Router } from "express";
import {
  getAllusers,
  getBuscarNombre,
  getUserByEmail,
  postCrearUsuarios,
  ActualizarUsuario,
  EliminarUsuario,
} from "../Services/usersServices.js";

const router = Router();

router.get("/", getAllusers);
router.get("/buscarPorEmail/:email", getUserByEmail);
router.get("/buscarPorNombre/:nombre", async (req, res) => {
  const { nombre } = req.params;
  try {
    const allUsersByName = await getBuscarNombre(nombre);
    res.json(allUsersByName);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/", async (req, res) => {
  const { nombre, documento, carnet, email, contrasenia } = req.body;
  try {
    const newUser = await postCrearUsuarios(
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
    );
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put("/:id_usuario", async (req, res) => {
  try {
    const { nombre, documento, carnet, email, contrasenia } = req.body;
    const { id_usuario } = req.params;
    const usuario = [nombre, documento, carnet, email, contrasenia, id_usuario];
    const updatedUser = await ActualizarUsuario(usuario);
    if (!updatedUser) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.status(201).json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete("/:id_usuario", async (req, res) => {
  try {
    const { id_usuario } = req.params;
    const result = await EliminarUsuario(id_usuario);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
export default router;

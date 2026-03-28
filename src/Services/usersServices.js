import { pool } from "../db.js";

export const getAllusers = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM doc.usuarios");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserByEmail = async (req, res) => {
  const { email } = req.params;

  try {
    const result = await pool.query(
      "SELECT * FROM doc.usuarios WHERE email = $1",
      [email],
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getBuscarNombre = async (nombre) => {
  const buscar = `%${nombre}%%`;
  const result = await pool.query(
    "SELECT * FROM doc.usuarios WHERE nombre LIKE $1",
    [buscar],
  );
  return result.rows;
};

export const postCrearUsuarios = async (
  nombre,
  documento,
  carnet,
  email,
  contrasenia,
) => {
  try {
    const query = `
      INSERT INTO doc.usuarios
        (nombre, documento, carnet, email, contrasenia, bloqueado, ultimo_login, activo)
      VALUES
        ($1, $2, $3, $4, $5, 'N', NULL, 'A')
      RETURNING *;
    `;
    const result = await pool.query(query, [
      nombre,
      documento,
      carnet,
      email,
      contrasenia,
    ]);
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

export const ActualizarUsuario = async (usuario) => {
  const query = `
    UPDATE doc.usuarios
    SET nombre = $1, documento = $2, carnet = $3, email = $4, contrasenia = $5
    WHERE id_usuario = $6
    RETURNING *;
  `;

  try {
    const result = await pool.query(query, usuario);
    if (result.rowCount === 0) {
      return null;
    }
    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

export const EliminarUsuario = async (id_usuario) => {
  try {
    const usuarioAEliminar = await pool.query(
      "SELECT * FROM doc.usuarios WHERE id_usuario = $1",
      [id_usuario],
    );
    if (usuarioAEliminar.rowCount === 0) {
      throw new error("Usuario no encontrado");
    }
    return {
      message: "Usuario eliminado con éxito",
      usuario: usuarioAEliminar.rows[0],
    };
  } catch (error) {
    return { error: error.message };
  }
};

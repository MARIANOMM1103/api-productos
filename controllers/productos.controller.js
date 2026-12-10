import db from '../db.js'

// Valida los datos del cuerpo de la petición
const validar = ({ nombre, precio, categoria_id }) => {
  if (!nombre || typeof nombre !== 'string') return 'nombre es obligatorio'
  if (precio === undefined || isNaN(Number(precio)) || Number(precio) < 0) {
    return 'precio debe ser un número mayor o igual a 0'
  }
  if (!Number.isInteger(Number(categoria_id))) return 'categoria_id debe ser un entero'
  return null
}

// Verifica que la categoría exista
const existeCategoria = async (id) => {
  const [rows] = await db.query('SELECT id FROM categorias WHERE id = ?', [id])
  return rows.length > 0
}

// GET /productos  →  ACTIVIDAD EVALUADA: JOIN con categorías
export const getAll = async (req, res) => {
  try {
    const [productos] = await db.query(`
      SELECT p.id, p.nombre, p.precio,
             c.nombre AS categoria
      FROM productos p
      INNER JOIN categorias c
      ON p.categoria_id = c.id
    `)
    res.json(productos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// GET /productos/:id  →  sin JOIN
export const getOne = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [req.params.id])
    const producto = rows.at(0)
    if (!producto) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.json(producto)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// POST /productos
export const create = async (req, res) => {
  try {
    const error = validar(req.body)
    if (error) return res.status(400).json({ error })

    const { nombre, precio, categoria_id } = req.body
    if (!(await existeCategoria(categoria_id))) {
      return res.status(400).json({ error: 'La categoría no existe' })
    }

    const [result] = await db.query(
      'INSERT INTO productos (nombre, precio, categoria_id) VALUES (?, ?, ?)',
      [nombre, precio, categoria_id]
    )
    const [rows] = await db.query('SELECT * FROM productos WHERE id = ?', [result.insertId])
    res.status(201).json(rows.at(0))
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// PUT /productos/:id
export const update = async (req, res) => {
  try {
    const error = validar(req.body)
    if (error) return res.status(400).json({ error })

    const { nombre, precio, categoria_id } = req.body
    if (!(await existeCategoria(categoria_id))) {
      return res.status(400).json({ error: 'La categoría no existe' })
    }

    const [result] = await db.query(
      'UPDATE productos SET nombre = ?, precio = ?, categoria_id = ? WHERE id = ?',
      [nombre, precio, categoria_id, req.params.id]
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.json({ actualizado: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// DELETE /productos/:id
export const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM productos WHERE id = ?', [req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.status(204).end()
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

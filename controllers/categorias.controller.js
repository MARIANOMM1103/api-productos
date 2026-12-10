import db from '../db.js'

// GET /categorias
export const getAll = async (req, res) => {
  try {
    const [categorias] = await db.query('SELECT * FROM categorias')
    res.json(categorias)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// GET /categorias/:id
export const getOne = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categorias WHERE id = ?', [req.params.id])
    const categoria = rows.at(0)
    if (!categoria) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.json(categoria)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// POST /categorias
export const create = async (req, res) => {
  try {
    const { nombre } = req.body
    if (!nombre) return res.status(400).json({ error: 'nombre es obligatorio' })

    const [result] = await db.query('INSERT INTO categorias (nombre) VALUES (?)', [nombre])
    const [rows] = await db.query('SELECT * FROM categorias WHERE id = ?', [result.insertId])
    res.status(201).json(rows.at(0))
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// PUT /categorias/:id
export const update = async (req, res) => {
  try {
    const { nombre } = req.body
    if (!nombre) return res.status(400).json({ error: 'nombre es obligatorio' })

    const [result] = await db.query(
      'UPDATE categorias SET nombre = ? WHERE id = ?',
      [nombre, req.params.id]
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.json({ actualizado: true })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// DELETE /categorias/:id
export const remove = async (req, res) => {
  try {
    const [result] = await db.query('DELETE FROM categorias WHERE id = ?', [req.params.id])
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'No encontrado' })
    }
    res.status(204).end()
  } catch (error) {
    // La FK impide borrar una categoría que todavía tiene productos
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ error: 'La categoría tiene productos asociados' })
    }
    res.status(500).json({ error: error.message })
  }
}

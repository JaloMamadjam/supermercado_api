import db from '../db.js';

// GET /lojas
export const listarLojas = (req, res) => {
  db.query('SELECT * FROM lojas', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// POST /lojas
export const criarLoja = (req, res) => {
  const { nome, endereco } = req.body;

  const query = `
    INSERT INTO lojas (nome, endereco)
    VALUES (?, ?)
  `;

  db.query(query, [nome, endereco], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Loja criada!', id: result.insertId });
  });
};

// PUT /lojas/:id
export const atualizarLoja = (req, res) => {
  const { id } = req.params;
  const { nome, endereco } = req.body;

  const query = `
    UPDATE lojas
    SET nome = ?, endereco = ?
    WHERE id = ?
  `;

  db.query(query, [nome, endereco, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Loja atualizada!' });
  });
};

// DELETE /lojas/:id
export const deletarLoja = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM lojas WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Loja removida!' });
  });
};

// GET /lojas/:id
export const buscarLojaPorId = (req, res) => {
  const { id } = req.params;

  db.query('SELECT * FROM lojas WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results[0]);
  });
};
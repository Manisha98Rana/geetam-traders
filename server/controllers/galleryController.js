const db = require('../config/db');

exports.getGalleryItems = async (req, res, next) => {
  try {
    const { category, admin = 'false' } = req.query;
    let whereClauses = [];
    let params = [];

    if (admin !== 'true') {
      whereClauses.push('status = 1');
    }

    if (category && category !== 'All') {
      whereClauses.push('category = ?');
      params.push(category);
    }

    const whereSql = whereClauses.length > 0 ? 'WHERE ' + whereClauses.join(' AND ') : '';

    const items = await db.query(`SELECT * FROM gallery ${whereSql} ORDER BY id DESC`, params);
    const categories = await db.query('SELECT DISTINCT category FROM gallery WHERE status = 1 ORDER BY category ASC');

    res.json({
      success: true,
      data: items,
      categories: categories.map(c => c.category)
    });
  } catch (err) {
    next(err);
  }
};

exports.createGalleryItem = async (req, res, next) => {
  try {
    const { title, category, description, status = 1 } = req.body;
    if (!title || !req.file) {
      return res.status(400).json({ success: false, message: 'Title and image file are required' });
    }

    const image_path = `/uploads/gallery/${req.file.filename}`;

    const result = await db.query(
      'INSERT INTO gallery (title, category, description, image_path, status) VALUES (?, ?, ?, ?, ?)',
      [title, category || 'General', description || '', image_path, status ? 1 : 0]
    );

    res.status(201).json({ success: true, message: 'Gallery item added successfully', id: result.insertId });
  } catch (err) {
    next(err);
  }
};

exports.updateGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.queryOne('SELECT * FROM gallery WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Gallery item not found' });
    }

    const { title, category, description, status } = req.body;
    let image_path = existing.image_path;
    if (req.file) {
      image_path = `/uploads/gallery/${req.file.filename}`;
    }

    await db.query(
      'UPDATE gallery SET title=?, category=?, description=?, image_path=?, status=? WHERE id=?',
      [
        title || existing.title,
        category || existing.category,
        description !== undefined ? description : existing.description,
        image_path,
        status !== undefined ? (status ? 1 : 0) : existing.status,
        id
      ]
    );

    res.json({ success: true, message: 'Gallery item updated successfully' });
  } catch (err) {
    next(err);
  }
};

exports.deleteGalleryItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM gallery WHERE id = ?', [id]);
    res.json({ success: true, message: 'Gallery item deleted successfully' });
  } catch (err) {
    next(err);
  }
};

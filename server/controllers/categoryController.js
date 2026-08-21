const db = require('../config/db');

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-');
}

exports.getCategories = async (req, res, next) => {
  try {
    const { admin = 'false' } = req.query;
    let sql = `
      SELECT c.*, COUNT(p.id) as product_count 
      FROM product_categories c 
      LEFT JOIN products p ON c.id = p.category_id AND p.status = 1 
    `;
    if (admin !== 'true') {
      sql += ` WHERE c.status = 1 `;
    }
    sql += ` GROUP BY c.id ORDER BY c.name ASC `;

    const categories = await db.query(sql);
    res.json({ success: true, data: categories });
  } catch (err) {
    next(err);
  }
};

exports.getCategoryBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const category = await db.queryOne('SELECT * FROM product_categories WHERE slug = ? OR id = ?', [slug, slug]);
    if (!category) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    res.json({ success: true, data: category });
  } catch (err) {
    next(err);
  }
};

exports.createCategory = async (req, res, next) => {
  try {
    const { name, description, status = 1 } = req.body;
    if (!name) {
      return res.status(400).json({ success: false, message: 'Category name is required' });
    }
    const slug = slugify(name);
    let image = null;

    if (req.file) {
      image = `/uploads/categories/${req.file.filename}`;
    }

    const result = await db.query(
      'INSERT INTO product_categories (name, slug, description, image, status) VALUES (?, ?, ?, ?, ?)',
      [name, slug, description || '', image, status ? 1 : 0]
    );

    res.status(201).json({ success: true, message: 'Category created successfully', id: result.insertId, slug });
  } catch (err) {
    next(err);
  }
};

exports.updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, status } = req.body;

    const existing = await db.queryOne('SELECT * FROM product_categories WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }

    let image = existing.image;
    if (req.file) {
      image = `/uploads/categories/${req.file.filename}`;
    }

    const slug = name ? slugify(name) : existing.slug;

    await db.query(
      'UPDATE product_categories SET name = ?, slug = ?, description = ?, image = ?, status = ? WHERE id = ?',
      [
        name || existing.name,
        slug,
        description !== undefined ? description : existing.description,
        image,
        status !== undefined ? (status ? 1 : 0) : existing.status,
        id
      ]
    );

    res.json({ success: true, message: 'Category updated successfully' });
  } catch (err) {
    next(err);
  }
};

exports.deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM product_categories WHERE id = ?', [id]);
    res.json({ success: true, message: 'Category deleted successfully' });
  } catch (err) {
    next(err);
  }
};

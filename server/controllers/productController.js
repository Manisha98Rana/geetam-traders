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

exports.getProducts = async (req, res, next) => {
  try {
    const { category, search, featured, page = 1, limit = 12, admin = 'false' } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereClauses = [];
    let params = [];

    if (admin !== 'true') {
      whereClauses.push('p.status = 1');
    }

    if (category) {
      whereClauses.push('(c.slug = ? OR c.id = ?)');
      params.push(category, category);
    }

    if (search) {
      whereClauses.push('(p.name LIKE ? OR p.short_description LIKE ? OR p.full_description LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    if (featured === 'true' || featured === '1') {
      whereClauses.push('p.featured = 1');
    }

    const whereSql = whereClauses.length > 0 ? 'WHERE ' + whereClauses.join(' AND ') : '';

    const countSql = `
      SELECT COUNT(*) as total
      FROM products p
      LEFT JOIN product_categories c ON p.category_id = c.id
      ${whereSql}
    `;
    const countRes = await db.queryOne(countSql, params);
    const total = countRes ? countRes.total : 0;

    const sql = `
      SELECT p.*, c.name as category_name, c.slug as category_slug
      FROM products p
      LEFT JOIN product_categories c ON p.category_id = c.id
      ${whereSql}
      ORDER BY p.id DESC
      LIMIT ${parseInt(limit)} OFFSET ${offset}
    `;
    const products = await db.query(sql, params);

    res.json({
      success: true,
      data: products,
      pagination: {
        total: parseInt(total),
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getProductBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const product = await db.queryOne(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM products p 
       LEFT JOIN product_categories c ON p.category_id = c.id 
       WHERE p.slug = ? OR p.id = ?`,
      [slug, slug]
    );

    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const images = await db.query('SELECT * FROM product_images WHERE product_id = ? ORDER BY sort_order ASC', [product.id]);
    product.images = images;

    // Also fetch related products in same category
    const related = await db.query(
      `SELECT p.*, c.name as category_name, c.slug as category_slug 
       FROM products p 
       LEFT JOIN product_categories c ON p.category_id = c.id 
       WHERE p.category_id = ? AND p.id != ? AND p.status = 1 
       LIMIT 4`,
      [product.category_id, product.id]
    );
    product.relatedProducts = related;

    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

exports.createProduct = async (req, res, next) => {
  try {
    const { category_id, name, short_description, full_description, specifications, features, featured = 0, status = 1 } = req.body;

    if (!name || !category_id) {
      return res.status(400).json({ success: false, message: 'Product name and category are required' });
    }

    const slug = slugify(name) + '-' + Date.now().toString().slice(-4);
    let main_image = null;

    if (req.file) {
      main_image = `/uploads/products/${req.file.filename}`;
    }

    const result = await db.query(
      `INSERT INTO products (category_id, name, slug, short_description, full_description, specifications, features, main_image, featured, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [category_id, name, slug, short_description || '', full_description || '', specifications || '', features || '', main_image, featured ? 1 : 0, status ? 1 : 0]
    );

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      id: result.insertId,
      slug
    });
  } catch (err) {
    next(err);
  }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { category_id, name, short_description, full_description, specifications, features, featured, status } = req.body;

    const existing = await db.queryOne('SELECT * FROM products WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    let main_image = existing.main_image;
    if (req.file) {
      main_image = `/uploads/products/${req.file.filename}`;
    }

    const updatedSlug = name !== existing.name ? slugify(name) + '-' + Date.now().toString().slice(-4) : existing.slug;

    await db.query(
      `UPDATE products 
       SET category_id = ?, name = ?, slug = ?, short_description = ?, full_description = ?, specifications = ?, features = ?, main_image = ?, featured = ?, status = ? 
       WHERE id = ?`,
      [
        category_id || existing.category_id,
        name || existing.name,
        updatedSlug,
        short_description !== undefined ? short_description : existing.short_description,
        full_description !== undefined ? full_description : existing.full_description,
        specifications !== undefined ? specifications : existing.specifications,
        features !== undefined ? features : existing.features,
        main_image,
        featured !== undefined ? (featured ? 1 : 0) : existing.featured,
        status !== undefined ? (status ? 1 : 0) : existing.status,
        id
      ]
    );

    res.json({ success: true, message: 'Product updated successfully' });
  } catch (err) {
    next(err);
  }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (err) {
    next(err);
  }
};

exports.toggleFeatured = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.queryOne('SELECT featured FROM products WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const newFeatured = existing.featured ? 0 : 1;
    await db.query('UPDATE products SET featured = ? WHERE id = ?', [newFeatured, id]);
    res.json({ success: true, featured: newFeatured, message: 'Featured status updated' });
  } catch (err) {
    next(err);
  }
};

exports.toggleStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.queryOne('SELECT status FROM products WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    const newStatus = existing.status ? 0 : 1;
    await db.query('UPDATE products SET status = ? WHERE id = ?', [newStatus, id]);
    res.json({ success: true, status: newStatus, message: 'Product status updated' });
  } catch (err) {
    next(err);
  }
};

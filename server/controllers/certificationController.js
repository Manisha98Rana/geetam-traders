const db = require('../config/db');

exports.getCertifications = async (req, res, next) => {
  try {
    const { admin = 'false' } = req.query;
    let sql = 'SELECT * FROM certifications';
    if (admin !== 'true') {
      sql += ' WHERE status = 1';
    }
    sql += ' ORDER BY id ASC';

    const certs = await db.query(sql);
    res.json({ success: true, data: certs });
  } catch (err) {
    next(err);
  }
};

exports.createCertification = async (req, res, next) => {
  try {
    const { name, certificate_number, description, issued_date, status = 1 } = req.body;
    if (!name || !certificate_number) {
      return res.status(400).json({ success: false, message: 'Certification name and number are required' });
    }

    let certificate_image = null;
    if (req.file) {
      certificate_image = `/uploads/certifications/${req.file.filename}`;
    }

    const result = await db.query(
      `INSERT INTO certifications (name, certificate_number, description, certificate_image, issued_date, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, certificate_number, description || '', certificate_image, issued_date || null, status ? 1 : 0]
    );

    res.status(201).json({ success: true, message: 'Certification added successfully', id: result.insertId });
  } catch (err) {
    next(err);
  }
};

exports.updateCertification = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.queryOne('SELECT * FROM certifications WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Certification not found' });
    }

    const { name, certificate_number, description, issued_date, status } = req.body;

    let certificate_image = existing.certificate_image;
    if (req.file) {
      certificate_image = `/uploads/certifications/${req.file.filename}`;
    }

    await db.query(
      `UPDATE certifications SET name=?, certificate_number=?, description=?, certificate_image=?, issued_date=?, status=? WHERE id=?`,
      [
        name || existing.name,
        certificate_number || existing.certificate_number,
        description !== undefined ? description : existing.description,
        certificate_image,
        issued_date || existing.issued_date,
        status !== undefined ? (status ? 1 : 0) : existing.status,
        id
      ]
    );

    res.json({ success: true, message: 'Certification updated successfully' });
  } catch (err) {
    next(err);
  }
};

exports.deleteCertification = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM certifications WHERE id = ?', [id]);
    res.json({ success: true, message: 'Certification deleted successfully' });
  } catch (err) {
    next(err);
  }
};

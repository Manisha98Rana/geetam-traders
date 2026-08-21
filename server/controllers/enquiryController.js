const db = require('../config/db');

exports.createEnquiry = async (req, res, next) => {
  try {
    const { name, company, phone, email, product_name, quantity, message } = req.body;

    if (!name || !phone || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, phone, email and message are required' });
    }

    const result = await db.query(
      `INSERT INTO enquiries (name, company, phone, email, product_name, quantity, message, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'New')`,
      [name, company || '', phone, email, product_name || 'General Quote', quantity || '1', message]
    );

    res.status(201).json({
      success: true,
      message: 'Quote request submitted successfully. Our team will contact you shortly.',
      id: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

exports.getEnquiries = async (req, res, next) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let whereSql = '';
    let params = [];
    if (status && status !== 'All') {
      whereSql = 'WHERE status = ?';
      params.push(status);
    }

    const countRes = await db.queryOne(`SELECT COUNT(*) as total FROM enquiries ${whereSql}`, params);
    const total = countRes ? countRes.total : 0;

    const enquiries = await db.query(
      `SELECT * FROM enquiries ${whereSql} ORDER BY id DESC LIMIT ${parseInt(limit)} OFFSET ${offset}`,
      params
    );

    res.json({
      success: true,
      data: enquiries,
      pagination: {
        total: parseInt(total),
        page: parseInt(page),
        limit: parseInt(limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.updateEnquiryStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ['New', 'Contacted', 'In Progress', 'Completed', 'Rejected'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    await db.query('UPDATE enquiries SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: `Enquiry status updated to ${status}` });
  } catch (err) {
    next(err);
  }
};

exports.deleteEnquiry = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM enquiries WHERE id = ?', [id]);
    res.json({ success: true, message: 'Enquiry deleted successfully' });
  } catch (err) {
    next(err);
  }
};

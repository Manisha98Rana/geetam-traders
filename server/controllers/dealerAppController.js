const db = require('../config/db');

exports.submitApplication = async (req, res, next) => {
  try {
    const {
      name,
      company_name,
      phone,
      email,
      address,
      city,
      state,
      pincode,
      business_type,
      years_in_business,
      products_interested,
      message
    } = req.body;

    if (!name || !company_name || !phone || !email || !city || !state || !business_type) {
      return res.status(400).json({ success: false, message: 'All required fields must be filled' });
    }

    const result = await db.query(
      `INSERT INTO dealer_applications 
       (name, company_name, phone, email, address, city, state, pincode, business_type, years_in_business, products_interested, message, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending')`,
      [
        name,
        company_name,
        phone,
        email,
        address || '',
        city,
        state,
        pincode || '',
        business_type,
        years_in_business ? parseInt(years_in_business) : 0,
        products_interested || '',
        message || ''
      ]
    );

    res.status(201).json({
      success: true,
      message: 'Dealer application submitted successfully. We will evaluate and get back to you.',
      id: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

exports.getApplications = async (req, res, next) => {
  try {
    const { status } = req.query;
    let whereSql = '';
    let params = [];

    if (status && status !== 'All') {
      whereSql = 'WHERE status = ?';
      params.push(status);
    }

    const applications = await db.query(`SELECT * FROM dealer_applications ${whereSql} ORDER BY id DESC`, params);
    res.json({ success: true, data: applications });
  } catch (err) {
    next(err);
  }
};

exports.updateApplicationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowed = ['Pending', 'Under Review', 'Approved', 'Rejected'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    await db.query('UPDATE dealer_applications SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true, message: `Application status updated to ${status}` });
  } catch (err) {
    next(err);
  }
};

exports.deleteApplication = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM dealer_applications WHERE id = ?', [id]);
    res.json({ success: true, message: 'Application deleted successfully' });
  } catch (err) {
    next(err);
  }
};

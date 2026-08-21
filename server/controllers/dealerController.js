const db = require('../config/db');

exports.getDealers = async (req, res, next) => {
  try {
    const { state, city, dealer_type, search, admin = 'false' } = req.query;

    let whereClauses = [];
    let params = [];

    if (admin !== 'true') {
      whereClauses.push('status = 1');
    }

    if (state) {
      whereClauses.push('state = ?');
      params.push(state);
    }

    if (city) {
      whereClauses.push('city = ?');
      params.push(city);
    }

    if (dealer_type) {
      whereClauses.push('dealer_type = ?');
      params.push(dealer_type);
    }

    if (search) {
      whereClauses.push('(name LIKE ? OR company_name LIKE ? OR city LIKE ? OR state LIKE ?)');
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    const whereSql = whereClauses.length > 0 ? 'WHERE ' + whereClauses.join(' AND ') : '';

    const dealers = await db.query(`SELECT * FROM dealers ${whereSql} ORDER BY state ASC, city ASC, company_name ASC`, params);

    // Get distinct states and cities for filter dropdowns
    const states = await db.query('SELECT DISTINCT state FROM dealers WHERE status = 1 ORDER BY state ASC');
    const cities = await db.query('SELECT DISTINCT city FROM dealers WHERE status = 1 ORDER BY city ASC');
    const types = await db.query('SELECT DISTINCT dealer_type FROM dealers WHERE status = 1 ORDER BY dealer_type ASC');

    res.json({
      success: true,
      data: dealers,
      filters: {
        states: states.map(s => s.state),
        cities: cities.map(c => c.city),
        types: types.map(t => t.dealer_type)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getDealerById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dealer = await db.queryOne('SELECT * FROM dealers WHERE id = ?', [id]);
    if (!dealer) {
      return res.status(404).json({ success: false, message: 'Dealer not found' });
    }
    res.json({ success: true, data: dealer });
  } catch (err) {
    next(err);
  }
};

exports.createDealer = async (req, res, next) => {
  try {
    const { name, company_name, dealer_type, address, city, state, pincode, phone, email, website, description, status = 1 } = req.body;

    if (!company_name || !phone || !email || !city || !state) {
      return res.status(400).json({ success: false, message: 'Company name, contact info, city, and state are required' });
    }

    let logo = null;
    if (req.file) {
      logo = `/uploads/dealers/${req.file.filename}`;
    }

    const result = await db.query(
      `INSERT INTO dealers (name, company_name, dealer_type, logo, address, city, state, pincode, phone, email, website, description, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        name || company_name,
        company_name,
        dealer_type || 'Authorized Dealer',
        logo,
        address || '',
        city,
        state,
        pincode || '',
        phone,
        email,
        website || '',
        description || '',
        status ? 1 : 0
      ]
    );

    res.status(201).json({ success: true, message: 'Dealer added successfully', id: result.insertId });
  } catch (err) {
    next(err);
  }
};

exports.updateDealer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const existing = await db.queryOne('SELECT * FROM dealers WHERE id = ?', [id]);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Dealer not found' });
    }

    const { name, company_name, dealer_type, address, city, state, pincode, phone, email, website, description, status } = req.body;

    let logo = existing.logo;
    if (req.file) {
      logo = `/uploads/dealers/${req.file.filename}`;
    }

    await db.query(
      `UPDATE dealers SET name=?, company_name=?, dealer_type=?, logo=?, address=?, city=?, state=?, pincode=?, phone=?, email=?, website=?, description=?, status=? WHERE id=?`,
      [
        name || existing.name,
        company_name || existing.company_name,
        dealer_type || existing.dealer_type,
        logo,
        address !== undefined ? address : existing.address,
        city || existing.city,
        state || existing.state,
        pincode !== undefined ? pincode : existing.pincode,
        phone || existing.phone,
        email || existing.email,
        website !== undefined ? website : existing.website,
        description !== undefined ? description : existing.description,
        status !== undefined ? (status ? 1 : 0) : existing.status,
        id
      ]
    );

    res.json({ success: true, message: 'Dealer updated successfully' });
  } catch (err) {
    next(err);
  }
};

exports.deleteDealer = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM dealers WHERE id = ?', [id]);
    res.json({ success: true, message: 'Dealer deleted successfully' });
  } catch (err) {
    next(err);
  }
};

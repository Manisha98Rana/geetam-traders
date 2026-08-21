const db = require('../config/db');

exports.getStats = async (req, res, next) => {
  try {
    const products = await db.queryOne('SELECT COUNT(*) as total FROM products');
    const categories = await db.queryOne('SELECT COUNT(*) as total FROM product_categories');
    const dealers = await db.queryOne('SELECT COUNT(*) as total FROM dealers');
    const certs = await db.queryOne('SELECT COUNT(*) as total FROM certifications');
    const enquiries = await db.queryOne('SELECT COUNT(*) as total FROM enquiries');
    const newEnquiries = await db.queryOne("SELECT COUNT(*) as total FROM enquiries WHERE status = 'New'");
    const contactMessages = await db.queryOne('SELECT COUNT(*) as total FROM contact_messages');
    const dealerApps = await db.queryOne('SELECT COUNT(*) as total FROM dealer_applications');
    const pendingDealerApps = await db.queryOne("SELECT COUNT(*) as total FROM dealer_applications WHERE status = 'Pending'");

    res.json({
      success: true,
      stats: {
        totalProducts: products ? products.total : 0,
        totalCategories: categories ? categories.total : 0,
        totalDealers: dealers ? dealers.total : 0,
        totalCertifications: certs ? certs.total : 0,
        totalEnquiries: enquiries ? enquiries.total : 0,
        newEnquiries: newEnquiries ? newEnquiries.total : 0,
        totalContactMessages: contactMessages ? contactMessages.total : 0,
        totalDealerApps: dealerApps ? dealerApps.total : 0,
        pendingDealerApps: pendingDealerApps ? pendingDealerApps.total : 0
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getSettings = async (req, res, next) => {
  try {
    const settings = await db.query('SELECT * FROM site_settings');
    const map = {};
    settings.forEach(s => {
      map[s.setting_key] = s.setting_value;
    });
    res.json({ success: true, settings: map });
  } catch (err) {
    next(err);
  }
};

exports.updateSettings = async (req, res, next) => {
  try {
    const settings = req.body; // Key-value object
    for (const key of Object.keys(settings)) {
      const val = typeof settings[key] === 'object' ? JSON.stringify(settings[key]) : String(settings[key]);
      const existing = await db.queryOne('SELECT id FROM site_settings WHERE setting_key = ?', [key]);
      if (existing) {
        await db.query('UPDATE site_settings SET setting_value = ? WHERE setting_key = ?', [val, key]);
      } else {
        await db.query('INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?)', [key, val]);
      }
    }
    res.json({ success: true, message: 'Settings saved successfully' });
  } catch (err) {
    next(err);
  }
};

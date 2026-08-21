const db = require('../config/db');

exports.submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, subject and message are required' });
    }

    const result = await db.query(
      `INSERT INTO contact_messages (name, email, phone, subject, message, status) 
       VALUES (?, ?, ?, ?, ?, 'Unread')`,
      [name, email, phone || '', subject, message]
    );

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting Geetam Traders. We have received your message.',
      id: result.insertId
    });
  } catch (err) {
    next(err);
  }
};

exports.getMessages = async (req, res, next) => {
  try {
    const messages = await db.query('SELECT * FROM contact_messages ORDER BY id DESC');
    res.json({ success: true, data: messages });
  } catch (err) {
    next(err);
  }
};

exports.updateMessageStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    await db.query('UPDATE contact_messages SET status = ? WHERE id = ?', [status || 'Read', id]);
    res.json({ success: true, message: 'Status updated' });
  } catch (err) {
    next(err);
  }
};

exports.deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM contact_messages WHERE id = ?', [id]);
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    next(err);
  }
};

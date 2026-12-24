/* ==========================================================================
   MukhoshGram — Backend (Express + MongoDB Atlas)
   - Admin access: allow-listed emails only
   - Seller login: unique username + email, OTP via Email (Brevo)
   - Buyer login: name + email (phone optional), OTP via Email (Brevo)
   - Data stored in MongoDB Atlas (cloud database)
   ========================================================================== */

require('dotenv').config();

const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const axios = require('axios');
const QRCode = require('qrcode');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const OTP_TTL_MS = Number(process.env.OTP_TTL_MINUTES || 10) * 60 * 1000;

/* ==========================================================================
   MongoDB Atlas Connection
   ========================================================================== */

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => {
    console.error('❌ MongoDB Atlas connection failed:', err.message);
    process.exit(1);
  });

/* ==========================================================================
   Mongoose Schemas & Models
   ========================================================================== */

const otpSchema = new mongoose.Schema({
  code: { type: String, required: true },
  contact: { type: String, required: true, index: true },
  purpose: { type: String, required: true },
  meta: mongoose.Schema.Types.Mixed,
  expires: { type: Date, required: true, index: { expires: 0 } }
}, { timestamps: true });

const userSchema = new mongoose.Schema({
  type: { type: String, enum: ['admin', 'seller', 'buyer'], required: true, index: true },
  email: { type: String, lowercase: true, index: true },
  phone: { type: String, index: true },
  name: String,
  username: { type: String, index: true, sparse: true },
  buyerId: { type: String, index: true, sparse: true },
  products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }]
}, { timestamps: true });

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  title: String,
  category: String,
  artisan: String,
  size: String,
  price: Number,
  image: String,
  giId: String,
  inStock: { type: Boolean, default: true },
  backstory: String,
  seller: String,
  qrDataUrl: String
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  buyerId: String,
  buyerName: String,
  phone: String,
  address: String,
  pin: String,
  payment: String,
  upiTransactionId: String,
  upiStatus: String,
  upiIntent: mongoose.Schema.Types.Mixed,
  items: [{ id: String, title: String, qty: Number, price: Number }],
  total: Number,
  status: { type: String, default: 'New' },
  createdAt: String
}, { timestamps: true });

const ticketSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true, index: true },
  buyerId: String,
  program: String,
  tier: String,
  qty: Number,
  unitPrice: Number,
  total: Number,
  guestName: String,
  contact: String,
  payment: String,
  upiTransactionId: String,
  upiStatus: String,
  upiIntent: mongoose.Schema.Types.Mixed,
  checkedIn: { type: Boolean, default: false },
  bookedAt: String
}, { timestamps: true });

const notificationSchema = new mongoose.Schema({
  recipient: mongoose.Schema.Types.Mixed,
  type: String,
  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  orderId: String,
  buyerName: String,
  total: Number,
  itemSummary: String
}, { timestamps: true });

const eventSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  date: String,
  type: String,
  venue: String,
  desc: String,
  reminded: { type: Boolean, default: false }
}, { timestamps: true });

const sessionSchema = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  user: mongoose.Schema.Types.Mixed,
  createdAt: { type: Date, default: Date.now, expires: 86400 }
});

const Otp = mongoose.model('Otp', otpSchema);
const User = mongoose.model('User', userSchema);
const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);
const Ticket = mongoose.model('Ticket', ticketSchema);
const Notification = mongoose.model('Notification', notificationSchema);
const Event = mongoose.model('Event', eventSchema);
const Session = mongoose.model('Session', sessionSchema);


/* ==========================================================================
   EmailJS API (Email Service)
   ========================================================================== */

const EMAILJS_SERVICE_ID = process.env.EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.EMAILJS_TEMPLATE_ID;
const EMAILJS_USER_ID = process.env.EMAILJS_USER_ID;

async function sendEmail(to, subject, text) {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_USER_ID) {
    // Demo mode without EmailJS config — do NOT log the OTP
    return { sent: true, demo: true };
  }
  try {
    await axios.post('https://api.emailjs.com/api/v1.0/email/send', {
      service_id: EMAILJS_SERVICE_ID,
      template_id: EMAILJS_TEMPLATE_ID,
      user_id: EMAILJS_USER_ID,
      template_params: {
        to_email: to,
        otp: text.match(/\d{6}/)?.[0] || '123456',  // Extract OTP from message if needed
        subject: subject,
        message: text
      }
    });
    return { sent: true, provider: 'emailjs' };
  } catch (e) {
    throw new Error('Email sending failed: ' + (e.response ? e.response.data : e.message));
  }
}

/* ==========================================================================
   Helpers
   ========================================================================== */

function genId(prefix) {
  return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
}

function genOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function isPhone(v) {
  return typeof v === 'string' && /^\+?[0-9][0-9\s-]{5,14}$/.test(v.trim());
}

function isEmail(v) {
  return typeof v === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

/* ==========================================================================
   Sessions
   ========================================================================== */

const sessions = new Map();

function createSession(user) {
  const token = genId('tok');
  sessions.set(token, user);
  return token;
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'unauthorized' });
  }
  const token = header.slice('Bearer '.length);
  const user = sessions.get(token);
  if (!user) return res.status(401).json({ ok: false, error: 'unauthorized' });
  req.user = user;
  next();
}

function badRequest(res, error) {
  return res.status(400).json({ ok: false, error: error });
}

/* ==========================================================================
   Auth Routes
   ========================================================================== */

// Admin login
app.post('/api/admin/login', async (req, res) => {
  const email = String((req.body && req.body.email) || '').trim().toLowerCase();
  if (!email) return badRequest(res, 'email_required');
  if (!process.env.ADMIN_EMAILS.split(',').includes(email)) {
    return res.status(403).json({ ok: false, error: 'admin_email_not_allowed' });
  }
  const token = createSession({ type: 'admin', email });
  res.json({ ok: true, token, role: 'admin', email });
});

app.get('/api/admin/emails', requireAuth, (req, res) => {
  res.json({ ok: true, emails: process.env.ADMIN_EMAILS.split(',').map(e => e.trim()) });
});

// Seller request OTP — email (Brevo API)
app.post('/api/seller/request-otp', async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const email = String((req.body && req.body.email) || '').trim();
  const phone = String((req.body && req.body.phone) || '').trim();
  const name = String((req.body && req.body.name) || '').trim();
  if (!username) return badRequest(res, 'username_required');
  if (!email) return badRequest(res, 'email_required');
  if (!isEmail(email)) return badRequest(res, 'invalid_email');

  let seller = await User.findOne({ type: 'seller', username });
  if (!seller) {
    seller = new User({ type: 'seller', username, email, phone: isPhone(phone) ? phone : undefined, name: name || username, products: [] });
    await seller.save();
  } else if (seller.email !== email) {
    return res.status(409).json({ ok: false, error: 'username_email_mismatch' });
  } else if (name && !seller.name) {
    seller.name = name;
    await seller.save();
  }

  const otpEntry = new Otp({ code: genOtp(), contact: email, purpose: 'seller-login', meta: { username }, expires: new Date(Date.now() + OTP_TTL_MS) });
  await otpEntry.save();
  const message = 'MukhoshGram OTP: ' + otpEntry.code + '. Valid for 10 minutes.';
  try {
    await sendEmail(email, 'MukhoshGram OTP Verification', message);
  } catch (e) {
    console.error('Email sending failed:', e.message);
  }

  res.json({ ok: true, channel: 'email', contact: email, message: 'OTP sent to ' + email + '. Please enter the 6-digit code you received.' });
});

app.post('/api/seller/verify-otp', async (req, res) => {
  const username = String((req.body && req.body.username) || '').trim();
  const email = String((req.body && req.body.email) || '').trim();
  const code = String((req.body && req.body.otp) || '').trim();
  if (!username || !email || !code) return badRequest(res, 'username_email_and_otp_required');
  if (!isEmail(email)) return badRequest(res, 'invalid_email');

  const seller = await User.findOne({ type: 'seller', username, email });
  if (!seller) return res.status(404).json({ ok: false, error: 'seller_not_found' });

  const otp = await Otp.findOne({
    contact: email,
    purpose: 'seller-login',
    code,
    expires: { $gt: new Date() }
  }).sort({ createdAt: -1 });

  if (!otp) return res.status(400).json({ ok: false, error: 'otp_invalid' });

  const token = createSession({ type: 'seller', username, email });
  res.json({ ok: true, token, role: 'seller', username });
});

// Buyer register — email mandatory (OTP via Brevo API)
app.post('/api/buyer/register', async (req, res) => {
  const name = String((req.body && req.body.name) || '').trim();
  if (!name) return badRequest(res, 'name_required');
  const phone = String((req.body && req.body.phone) || '').trim();
  const email = String((req.body && req.body.email) || '').trim();
  if (!isEmail(email)) return badRequest(res, 'email_required');

  let buyer = null;
  if (email && isEmail(email)) buyer = await User.findOne({ type: 'buyer', email });
  if (!buyer && phone && isPhone(phone)) buyer = await User.findOne({ type: 'buyer', phone });
  if (!buyer) {
    buyer = new User({
      type: 'buyer',
      name,
      email: isEmail(email) ? email : undefined,
      phone: isPhone(phone) ? phone : undefined,
      buyerId: genId('BUY')
    });
    await buyer.save();
  }

  const contact = email;
  const otpEntry = new Otp({ code: genOtp(), contact, purpose: 'buyer-login', meta: { buyerId: buyer.buyerId }, expires: new Date(Date.now() + OTP_TTL_MS) });
  await otpEntry.save();
  const message = 'MukhoshGram OTP: ' + otpEntry.code + '. Valid for 10 minutes.';
  try {
    await sendEmail(email, 'MukhoshGram OTP Verification', message);
  } catch (e) {
    console.error('Email sending failed:', e.message);
  }

  res.json({
    ok: true,
    channel: 'email',
    contact,
    message: 'OTP sent to ' + contact + '. Please enter the 6-digit code you received.'
  });
});

app.post('/api/buyer/verify-otp', async (req, res) => {
  const contact = String((req.body && req.body.contact) || '').trim();
  const code = String((req.body && req.body.otp) || '').trim();
  if (!contact || !code) return badRequest(res, 'contact_and_otp_required');

  let buyer = null;
  if (isPhone(contact)) buyer = await User.findOne({ type: 'buyer', phone: contact });
  if (!buyer && isEmail(contact)) buyer = await User.findOne({ type: 'buyer', email: contact });
  if (!buyer) return res.status(404).json({ ok: false, error: 'buyer_not_found' });

  const otp = await Otp.findOne({
    contact,
    purpose: 'buyer-login',
    code,
    expires: { $gt: new Date() }
  }).sort({ createdAt: -1 });

  if (!otp) return res.status(400).json({ ok: false, error: 'otp_invalid' });

  const token = createSession({ type: 'buyer', buyerId: buyer.buyerId, buyer });
  res.json({ ok: true, token, role: 'buyer', buyer });
});

app.get('/api/me', requireAuth, (req, res) => {
  const u = req.user;
  if (u.type === 'admin') {
    res.json({ ok: true, user: { type: 'admin', email: u.email } });
  } else if (u.type === 'seller') {
    res.json({ ok: true, user: { type: 'seller', username: u.username, phone: u.phone } });
  } else {
    res.json({ ok: true, user: { type: 'buyer', name: u.buyer ? u.buyer.name : '', phone: u.buyer ? u.buyer.phone : '', email: u.buyer ? u.buyer.email : '' } });
  }
});

/* ==========================================================================
   Products
   ========================================================================== */

app.get('/api/masks', async (req, res) => {
  let query = Product.find({});
  if (req.query.mine === 'true') {
    const auth = String(req.headers.authorization || '');
    const token = auth.startsWith('Bearer ') ? auth.slice('Bearer '.length) : '';
    const user = token ? sessions.get(token) : null;
    if (!user) return res.status(401).json({ ok: false, error: 'unauthorized' });
    req.user = user;
    const u = user.username || user.email || '';
    query = Product.find({ seller: u });
  }
  const masks = await query.sort({ createdAt: -1 });
  res.json({ ok: true, masks });
});

app.get('/api/masks/:id', async (req, res) => {
  const id = String(req.params.id || '');
  let mask = await Product.findOne({ id });
  if (mask && (!mask.qrDataUrl || !mask.giId)) {
    if (!mask.giId) mask.giId = 'GI-WB-CHHAU-' + String(Math.floor(1000 + Math.random() * 9000));
    mask.qrDataUrl = await maskQrDataUrl(mask);
    await mask.save();
  }
  if (!mask) return res.status(404).json({ ok: false, error: 'mask_not_found' });
  res.json({ ok: true, mask });
});

app.post('/api/masks', requireAuth, async (req, res) => {
  const body = req.body || {};
  const title = String(body.title || '').trim();
  const artisan = String(body.artisan || '').trim();
  const backstory = String(body.backstory || '').trim();
  const price = Number(body.price);
  if (!title) return badRequest(res, 'title_required');
  if (!artisan) return badRequest(res, 'artisan_required');
  if (!backstory) return badRequest(res, 'backstory_required');
  if (!Number.isFinite(price) || price <= 0) return badRequest(res, 'invalid_price');

  const user = req.user;
  const sellerName = user.type === 'seller' ? user.username : (user.username || user.email || 'unknown');
  const p = new Product({
    id: genId('chhau-seller-'),
    title,
    category: body.category || 'mythological',
    artisan,
    size: body.size || '',
    price,
    image: body.image || 'assets/mask-durga.jpg',
    backstory,
    giId: 'GI-WB-CHHAU-' + String(Math.floor(1000 + Math.random() * 9000)),
    inStock: true,
    seller: sellerName
  });
  p.qrDataUrl = await maskQrDataUrl(p);
  await p.save();

  if (user.type === 'seller') {
    await User.findOneAndUpdate({ type: 'seller', username: user.username }, { $push: { products: p._id } });
  }

  res.json({ ok: true, mask: p });
});

/* ==========================================================================
   Orders
   ========================================================================== */

app.get('/api/orders', requireAuth, async (req, res) => {
  let query = Order.find({});
  if (req.user.type === 'buyer') query = Order.find({ buyerId: req.user.buyerId });
  const orders = await query.sort({ createdAt: -1 });
  res.json({ ok: true, orders });
});

app.post('/api/orders', requireAuth, async (req, res) => {
  if (req.user.type !== 'buyer') return res.status(403).json({ ok: false, error: 'buyer_only' });
  const body = req.body || {};
  const items = body.items;
  if (!Array.isArray(items) || items.length === 0) return badRequest(res, 'items_required');
  for (const it of items) {
    if (!it || typeof it.id !== 'string' || !Number.isInteger(it.qty) || it.qty < 1) return badRequest(res, 'invalid_item');
  }

  const total = items.reduce((sum, it) => {
    const price = Number(it.price) || 0;
    return sum + price * it.qty;
  }, 0);

  const buyer = req.user.buyer;
  const orderId = genId('ORD-CHH-');
  const upiIntent = upiPaymentIntent(total, orderId);

  const order = new Order({
    id: orderId,
    buyerId: buyer.buyerId,
    buyerName: buyer.name,
    phone: buyer.phone || body.phone || '',
    address: body.address || '',
    pin: body.pin || '',
    payment: body.payment || 'UPI Zero-Commission Escrow',
    upiTransactionId: body.upiTransactionId || null,
    upiStatus: body.upiStatus || (body.payment === 'UPI Zero-Commission Escrow' ? 'Pending' : 'N/A'),
    upiIntent,
    items: items.map(it => ({
      id: it.id,
      title: it.title || it.id,
      qty: it.qty,
      price: Number(it.price) || 0
    })),
    total,
    status: 'New',
    createdAt: new Date().toLocaleString('en-IN', { hour: 'numeric', minute: '2-digit' })
  });
  await order.save();

  // Notify sellers and admin
  const sellerNames = new Set();
  for (const it of items) {
    const prod = await Product.findOne({ id: it.id });
    if (prod && prod.seller) sellerNames.add(prod.seller);
  }

  const notePayload = { orderId, buyerName: order.buyerName, total: order.total, itemSummary: order.items.map(i => `${i.title} ×${i.qty}`).join(', '), order };

  const recipients = sellerNames.size ? Array.from(sellerNames) : (await User.find({ type: 'seller' })).map(s => s.username);
  for (const sellerName of recipients) {
    await pushNotification({ type: 'seller', username: sellerName }, 'new_order', notePayload);
  }
  await pushNotification({ type: 'admin' }, 'new_order', notePayload);

  res.json({ ok: true, order });
});

app.post('/api/orders/:id/status', requireAuth, async (req, res) => {
  const id = String(req.params.id || '');
  const status = String((req.body && req.body.status) || '').trim();
  const allowed = ['New', 'Packed', 'Dispatched', 'Delivered'];
  if (!allowed.includes(status)) return badRequest(res, 'invalid_status');
  const order = await Order.findOne({ id });
  if (!order) return res.status(404).json({ ok: false, error: 'order_not_found' });
  order.status = status;
  await order.save();
  res.json({ ok: true, order });
});

/* ==========================================================================
   Tickets
   ========================================================================== */

app.get('/api/tickets', requireAuth, async (req, res) => {
  let query = Ticket.find({});
  if (req.user.type === 'buyer') query = Ticket.find({ buyerId: req.user.buyerId });
  const tickets = await query.sort({ createdAt: -1 });
  res.json({ ok: true, tickets });
});

app.post('/api/tickets', requireAuth, async (req, res) => {
  if (req.user.type !== 'buyer') return res.status(403).json({ ok: false, error: 'buyer_only' });
  const body = req.body || {};
  const program = String(body.program || '').trim();
  const tier = String(body.tier || '').trim();
  const qty = Number(body.qty);
  const unitPrice = Number(body.unitPrice);
  const guestName = String(body.guestName || '').trim();
  if (!program) return badRequest(res, 'program_required');
  if (!tier) return badRequest(res, 'tier_required');
  if (!Number.isInteger(qty) || qty < 1) return badRequest(res, 'invalid_qty');
  if (!Number.isFinite(unitPrice) || unitPrice <= 0) return badRequest(res, 'invalid_unit_price');
  if (!guestName) return badRequest(res, 'guestName_required');

  const buyer = req.user.buyer;
  const ticketId = genId('TKT-CHH-');
  const ticketTotal = unitPrice * qty;

  const ticket = new Ticket({
    id: ticketId,
    buyerId: buyer.buyerId,
    program,
    tier,
    qty,
    unitPrice,
    total: ticketTotal,
    guestName,
    contact: body.contact || buyer.phone || '',
    payment: body.payment || 'UPI Zero-Commission Escrow',
    upiTransactionId: body.upiTransactionId || null,
    upiStatus: body.upiStatus || (body.payment === 'UPI Zero-Commission Escrow' ? 'Pending' : 'N/A'),
    upiIntent: upiPaymentIntent(ticketTotal, ticketId),
    checkedIn: false,
    bookedAt: new Date().toLocaleString('en-IN', { hour: 'numeric', minute: '2-digit' })
  });
  await ticket.save();
  res.json({ ok: true, ticket });
});

app.post('/api/tickets/checkin', requireAuth, async (req, res) => {
  const id = String((req.body && req.body.id) || '').trim();
  const ticket = await Ticket.findOne({ id });
  if (!ticket) return res.status(404).json({ ok: false, error: 'ticket_not_found' });
  ticket.checkedIn = true;
  await ticket.save();
  res.json({ ok: true, ticket });
});

/* ==========================================================================
   UPI Endpoints
   ========================================================================== */

app.get('/api/test-email', async (req, res) => {
  const to = process.env.TEST_EMAIL || process.env.SMTP_USER || '';
  if (!to) return res.status(400).json({ ok: false, error: 'set TEST_EMAIL or SMTP_USER in .env' });
  try {
    const result = await sendEmail(to, 'MukhoshGram Email Test', 'If you receive this, Brevo Email API is working.');
    res.json({ ok: true, result });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

app.get('/api/upi/config', (req, res) => {
  const upiId = process.env.UPI_ID || 'mukhoshgram.villagers@upi';
  res.json({
    ok: true,
    upiId,
    merchantName: 'MukhoshGram Artisan Collective',
    merchantCode: 'MGCHRIDA001',
    bank: 'State Bank of India (SBI) — Charida Branch, Purulia, West Bengal',
    accountName: 'MukhoshGram Artisan Collective (Joint Villager Account)',
    accountNumber: '41298765302',
    ifsc: 'SBIN0001234',
    note: 'Pay to the artisan joint village account. 100% settlement to artisans on dispatch.'
  });
});

app.post('/api/upi/verify', requireAuth, async (req, res) => {
  const body = req.body || {};
  const reference = String(body.reference || '').trim();
  const transactionId = String(body.transactionId || '').trim();
  const amount = Number(body.amount);
  const type = String(body.type || 'order');
  if (!reference || !transactionId || !Number.isFinite(amount) || amount <= 0) return badRequest(res, 'upi_verification_failed');

  if (type === 'order') {
    const order = await Order.findOne({ id: reference });
    if (!order) return res.status(404).json({ ok: false, error: 'order_not_found' });
    order.upiTransactionId = transactionId;
    order.upiStatus = 'Completed';
    await order.save();
    return res.json({ ok: true, status: 'Completed', reference: order.id, transactionId });
  }
  if (type === 'ticket') {
    const ticket = await Ticket.findOne({ id: reference });
    if (!ticket) return res.status(404).json({ ok: false, error: 'ticket_not_found' });
    ticket.upiTransactionId = transactionId;
    ticket.upiStatus = 'Completed';
    await ticket.save();
    return res.json({ ok: true, status: 'Completed', reference: ticket.id, transactionId });
  }
  return badRequest(res, 'invalid_type');
});

/* ==========================================================================
   Events
   ========================================================================== */

app.get('/api/events', async (req, res) => {
  const events = await Event.find({}).sort({ createdAt: -1 });
  res.json({ ok: true, events });
});

app.post('/api/events', requireAuth, async (req, res) => {
  if (req.user.type !== 'seller' && req.user.type !== 'admin') return res.status(403).json({ ok: false, error: 'seller_or_admin_only' });
  const body = req.body || {};
  const title = String(body.title || '').trim();
  const date = String(body.date || '').trim();
  if (!title) return badRequest(res, 'title_required');
  if (!date) return badRequest(res, 'date_required');

  const event = new Event({
    id: genId('evt-'),
    title,
    date,
    type: String(body.type || '').trim() || 'Cultural Event',
    venue: String(body.venue || '').trim(),
    desc: String(body.desc || '').trim(),
    reminded: false
  });
  await event.save();
  res.json({ ok: true, event });
});

/* ==========================================================================
   Notifications
   ========================================================================== */

app.get('/api/notifications', requireAuth, async (req, res) => {
  const notes = await notificationForUser(req.user);
  res.json({ ok: true, notifications: notes, unread: notes.filter(n => !n.read).length });
});

app.post('/api/notifications/read', requireAuth, async (req, res) => {
  const body = req.body || {};
  const id = String(body.id || '').trim();
  const notes = await notificationForUser(req.user);
  const targets = body.all === true ? notes : notes.filter(n => n.id === id);
  if (!targets.length) return res.status(404).json({ ok: false, error: 'notification_not_found' });
  for (const n of targets) {
    n.read = true;
    await n.save();
  }
  res.json({ ok: true, updated: targets.length });
});

/* ==========================================================================
   Buyers / Sellers (admin dashboard)
   ========================================================================== */

app.get('/api/buyers', async (req, res) => {
  const buyers = await User.find({ type: 'buyer' });
  res.json({ ok: true, buyers });
});

app.get('/api/sellers', async (req, res) => {
  const sellers = await User.find({ type: 'seller' });
  res.json({ ok: true, sellers });
});

/* ==========================================================================
   Static Files
   ========================================================================== */

app.use(express.static(ROOT));

app.get('/', (req, res) => {
  res.sendFile(path.join(ROOT, 'index.html'));
});

app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ ok: false, error: 'not_found' });
  res.status(404).send('Not found');
});

app.use((err, req, res, next) => {
  res.status(400).json({ ok: false, error: 'bad_request' });
});

/* ==========================================================================
   Push Notification
   ========================================================================== */

async function pushNotification(recipient, type, payload) {
  const note = new Notification({
    recipient,
    type,
    read: false,
    createdAt: new Date(),
    orderId: payload.orderId,
    buyerName: payload.buyerName,
    total: payload.total,
    itemSummary: payload.itemSummary
  });
  await note.save();
  return note;
}

async function notificationForUser(user) {
  if (!user) return [];
  const notes = await Notification.find({}).sort({ createdAt: -1 });
  return notes.filter(n => {
    const r = n.recipient;
    if (typeof r === 'string') {
      if (user.type === 'admin') return r === 'admin';
      if (user.type === 'seller') return r === 'seller' || r === user.username;
      if (user.type === 'buyer') return r === 'buyer' || r === user.buyerId;
      return false;
    }
    if (user.type === 'admin') return r.type === 'admin';
    if (user.type === 'seller') return r.type === 'seller' && r.username === user.username;
    if (user.type === 'buyer') return r.type === 'buyer' && r.buyerId === user.buyerId;
    return false;
  });
}

/* ==========================================================================
   Boot
   ========================================================================== */

// For Vercel serverless deployment
module.exports = app;

// For traditional hosting (local/Heroku/Render)
app.listen(PORT, () => {
  console.log('MukhoshGram backend running on port ' + PORT);
});

/* ==========================================================================
   UPI Payment Intent Helper
   ========================================================================== */

function upiPaymentIntent(amount, reference) {
  return {
    upiId: process.env.UPI_ID || 'mukhoshgram.villagers@upi',
    merchantName: 'MukhoshGram Artisan Collective',
    merchantCode: 'MGCHRIDA001',
    amount: Number(amount),
    currency: 'INR',
    reference: reference,
    bank: 'State Bank of India (SBI) — Charida Branch, Purulia, West Bengal',
    accountName: 'MukhoshGram Artisan Collective',
    ifsc: 'SBIN0001234',
    payUrl: `upi://pay?pa=${encodeURIComponent(process.env.UPI_ID || 'mukhoshgram.villagers@upi')}&pn=${encodeURIComponent('MukhoshGram Artisan Collective')}&mc=MGCHRIDA001&tn=MukhoshGram%20Order%20${reference}&am=${Number(amount)}&cu=INR`
  };
}
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connection String
const MONGODB_URI = "mongodb+srv://Yxkek:Yxkek@cluster0.yubatrl.mongodb.net/?appName=Cluster0";

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB Successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// Fix: Use 'any' cast to resolve type mismatch errors between @types/cors and @types/express handlers and app.use overloads
app.use(cors() as any);
app.use(express.json() as any);

// --- Types & Schemas ---

enum LeadStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  CONVERTED = 'converted',
  CLOSED = 'closed'
}

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String },
  email: { type: String },
  message: { type: String },
  source: { type: String, default: 'website' },
  productInterest: { type: String, default: 'General' },
  status: { 
    type: String, 
    enum: Object.values(LeadStatus), 
    default: LeadStatus.NEW 
  }
}, { timestamps: true });

const LeadModel = mongoose.model('Lead', leadSchema);

interface Product {
  id: string;
  name: string;
  model: 'mark1' | 'mark2';
  positions: 1 | 2 | 3;
  color: 'white' | 'black' | 'gray';
  price: number;
  features: string[];
  imageUrl: string;
  inStock: boolean;
}

// Products kept in-memory as static catalog
const products: Product[] = [
  {
    id: "p1",
    name: "סיור מעיינות בוטיק",
    model: "mark1",
    positions: 1,
    color: "white",
    price: 850,
    features: ["מדריכה צמודה", "ארוחת שטח", "מים חיים"],
    imageUrl: "https://images.unsplash.com/photo-1548685913-fe6574346a1e?auto=format&fit=crop&w=600&q=80",
    inStock: true
  },
  {
    id: "p2",
    name: "סדנת ניווט יחידה",
    model: "mark2",
    positions: 3,
    color: "black",
    price: 1200,
    features: ["כושר מנהיגות", "עבודה עם מפה", "אתגר פיזי"],
    imageUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=600&q=80",
    inStock: true
  },
  {
    id: "p3",
    name: "טרק מדבר יהודה",
    model: "mark1",
    positions: 2,
    color: "gray",
    price: 1500,
    features: ["לינת כוכבים", "בישול שטח", "שקט מדברי"],
    imageUrl: "https://images.unsplash.com/photo-1516422317951-dc081f211831?auto=format&fit=crop&w=800&q=80",
    inStock: false
  }
];

// --- Endpoints: Products ---

app.get('/api/products', (req: any, res: any) => {
  res.json(products);
});

app.get('/api/products/:id', (req: any, res: any) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "המוצר לא נמצא" });
  res.json(product);
});

// --- Endpoints: Leads (MongoDB) ---

app.post('/api/leads', async (req: any, res: any) => {
  const { name, phone, email, message, source, productInterest } = req.body;

  if (!name) return res.status(400).json({ error: "שם מלא הוא שדה חובה" });
  if (!phone && !email) return res.status(400).json({ error: "חובה לספק טלפון או אימייל" });

  try {
    const newLead = new LeadModel({
      name,
      phone,
      email,
      message,
      source,
      productInterest,
      status: LeadStatus.NEW
    });
    await newLead.save();
    res.status(201).json(newLead);
  } catch (err) {
    res.status(500).json({ error: "שגיאה בשמירת הליד" });
  }
});

app.get('/api/leads', async (req: any, res: any) => {
  const { status } = req.query;
  const filter: any = {};

  if (status && Object.values(LeadStatus).includes(status as LeadStatus)) {
    filter.status = status;
  }

  try {
    const leads = await LeadModel.find(filter).sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: "שגיאה בשליפת הלידים" });
  }
});

app.get('/api/leads/:id', async (req: any, res: any) => {
  try {
    const lead = await LeadModel.findById(req.params.id);
    if (!lead) return res.status(404).json({ error: "הליד לא נמצא" });
    res.json(lead);
  } catch (err) {
    res.status(500).json({ error: "שגיאה בשליפת הליד" });
  }
});

app.patch('/api/leads/:id', async (req: any, res: any) => {
  const { status } = req.body;
  if (!status || !Object.values(LeadStatus).includes(status as LeadStatus)) {
    return res.status(400).json({ error: "סטטוס לא תקין" });
  }

  try {
    const updatedLead = await LeadModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updatedLead) return res.status(404).json({ error: "הליד לא נמצא" });
    res.json(updatedLead);
  } catch (err) {
    res.status(500).json({ error: "שגיאה בעדכון הליד" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
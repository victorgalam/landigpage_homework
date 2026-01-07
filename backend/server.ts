import 'dotenv/config'; // Load env vars
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Connection String


// Fix: Use 'any' cast to resolve type mismatch errors between @types/cors and @types/express handlers and app.use overloads
app.use(cors() as any);
app.use(express.json() as any);

// Serve static files from public directory (frontend build)
app.use(express.static(path.join(__dirname, 'public')));

// Serve Dashboard at /dashboard route
app.get('/dashboard', (req: any, res: any) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});


import fs from 'fs';
import path from 'path';

const LOG_FILE = path.join(__dirname, 'backend_debug.log');

function logToFile(message: string) {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(LOG_FILE, logLine);
    console.log(message);
}

logToFile("Server starting...");

// MongoDB Connection String
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://Yxkek:Yxkek@cluster0.yubatrl.mongodb.net/?appName=Cluster0";

mongoose.connect(MONGODB_URI)
    .then(() => logToFile('Connected to MongoDB Successfully'))
    .catch(err => logToFile(`MongoDB connection error: ${err.message}`));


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
        imageUrl: "/assets/springs.jpg", // Local asset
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
        imageUrl: "/assets/navigation.jpg", // Local asset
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
        imageUrl: "/assets/desert.jpg", // Local asset
        inStock: false
    }
];

// --- Local Storage Fallback ---
const LEADS_FILE = path.join(__dirname, 'leads.json');

// Ensure leads file exists
if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([]));
}

function getLocalLeads() {
    try {
        const data = fs.readFileSync(LEADS_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
}

function saveLocalLead(lead: any) {
    const leads = getLocalLeads();
    leads.push(lead);
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
}

const isMongoConnected = () => mongoose.connection.readyState === 1;

// --- Endpoints: Products ---

app.get('/api/products', (req: any, res: any) => {
    res.json(products);
});

app.get('/api/products/:id', (req: any, res: any) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ error: "המוצר לא נמצא" });
    res.json(product);
});

// --- Endpoints: Leads ---

app.post('/api/leads', async (req: any, res: any) => {
    const { name, phone, email, message, source, productInterest } = req.body;

    if (!name) return res.status(400).json({ error: "שם מלא הוא שדה חובה" });
    if (!phone && !email) return res.status(400).json({ error: "חובה לספק טלפון או אימייל" });

    const newLeadData = {
        name,
        phone,
        email,
        message,
        source,
        productInterest,
        status: LeadStatus.NEW,
        createdAt: new Date(),
        updatedAt: new Date()
    };

    try {
        if (isMongoConnected()) {
            const newLead = new LeadModel(newLeadData);
            await newLead.save();
            res.status(201).json(newLead);
        } else {
            console.log("MongoDB disconnected. Saving to local file.");
            // Add fake ID for local
            const localLead = { ...newLeadData, _id: new Date().getTime().toString() };
            saveLocalLead(localLead);
            res.status(201).json(localLead);
        }
    } catch (err: any) {
        logToFile(`Error saving lead: ${err.message}`);
        if (err.errors) logToFile(`Validation errors: ${JSON.stringify(err.errors)}`);

        // Final fallback: even if Mongo threw an error, try local
        try {
            const localLead = { ...newLeadData, _id: new Date().getTime().toString() };
            saveLocalLead(localLead);
            logToFile("Saved to local file after DB error.");
            res.status(201).json(localLead);
        } catch (localErr) {
            res.status(500).json({ error: "שגיאה בשמירת הליד", details: err.message });
        }
    }
});

app.get('/api/leads', async (req: any, res: any) => {
    const { status } = req.query;

    try {
        if (isMongoConnected()) {
            const filter: any = {};
            if (status && Object.values(LeadStatus).includes(status as LeadStatus)) {
                filter.status = status;
            }
            const leads = await LeadModel.find(filter).sort({ createdAt: -1 });
            res.json(leads);
        } else {
            let leads = getLocalLeads();
            // Sort desc
            leads.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            if (status) {
                leads = leads.filter((l: any) => l.status === status);
            }
            res.json(leads);
        }
    } catch (err: any) {
        logToFile(`Error fetching leads: ${err.message}`);
        res.json(getLocalLeads()); // Fallback to local on error
    }
});

app.get('/api/leads/:id', async (req: any, res: any) => {
    try {
        if (isMongoConnected()) {
            const lead = await LeadModel.findById(req.params.id);
            if (!lead) return res.status(404).json({ error: "הליד לא נמצא" });
            res.json(lead);
        } else {
            const leads = getLocalLeads();
            const lead = leads.find((l: any) => l._id === req.params.id);
            if (!lead) return res.status(404).json({ error: "הליד לא נמצא" });
            res.json(lead);
        }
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
        if (isMongoConnected()) {
            const updatedLead = await LeadModel.findByIdAndUpdate(
                req.params.id,
                { status },
                { new: true }
            );
            if (!updatedLead) return res.status(404).json({ error: "הליד לא נמצא" });
            res.json(updatedLead);
        } else {
            const leads = getLocalLeads();
            const idx = leads.findIndex((l: any) => l._id === req.params.id);
            if (idx === -1) return res.status(404).json({ error: "הליד לא נמצא" });

            leads[idx].status = status;
            leads[idx].updatedAt = new Date();
            fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
            res.json(leads[idx]);
        }
    } catch (err) {
        res.status(500).json({ error: "שגיאה בעדכון הליד" });
    }
});

// Catch-all route: serve React app for client-side routing (must be AFTER API routes)
app.get('*', (req: any, res: any) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    logToFile(`Server is running on http://localhost:${PORT}`);
});

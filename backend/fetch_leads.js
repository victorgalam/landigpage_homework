const mongoose = require('mongoose');

const MONGODB_URI = "mongodb+srv://Yxkek:Yxkek@cluster0.yubatrl.mongodb.net/?appName=Cluster0";

const leadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
    message: { type: String },
    source: { type: String, default: 'website' },
    productInterest: { type: String, default: 'General' },
    status: { type: String, default: 'new' }
}, { timestamps: true });

const LeadModel = mongoose.model('Lead', leadSchema);

async function run() {
    try {
        await mongoose.connect(MONGODB_URI);
        const leads = await LeadModel.find({}).sort({ createdAt: -1 });
        console.log("Total Leads:", leads.length);
        console.log(JSON.stringify(leads, null, 2));
    } catch (err) {
        console.error("Detailed DB Error:", err);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
}

run();

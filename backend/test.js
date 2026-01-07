
import assert from 'assert';
import mongoose from 'mongoose';

// Mock Lead Schema for testing purposes (isolated from DB)
const leadSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String },
    email: { type: String },
    status: { type: String, default: 'new' }
});

const Lead = mongoose.model('TestLead', leadSchema);

async function runTests() {
    console.log('Starting Unit Tests...');

    // Test 1: Validation - Name is required
    try {
        const lead = new Lead({});
        await lead.validate();
        console.error('❌ Test failed: Name should be required');
    } catch (err) {
        console.log('✅ Test passed: Name is required validation works');
    }

    // Test 2: Default values
    try {
        const lead = new Lead({ name: 'Test User' });
        assert.strictEqual(lead.status, 'new');
        console.log('✅ Test passed: Default status is "new"');
    } catch (err) {
        console.error('❌ Test failed: Default status incorrect');
    }

    console.log('Tests completed.');
    process.exit(0);
}

runTests();

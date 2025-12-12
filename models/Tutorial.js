import mongoose from 'mongoose';

const TutorialSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Tutorial', TutorialSchema);

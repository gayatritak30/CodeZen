import mongoose from 'mongoose';

const QuizSchema = new mongoose.Schema({
    title: { type: String, required: true },
    questions: [
        {
            question: String,
            options: [String],
            answer: String
        }
    ]
}, { timestamps: true });

export default mongoose.model('Quiz', QuizSchema);

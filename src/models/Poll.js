import mongoose from 'mongoose';
const optionSchema = new mongoose.Schema({ text: String, votes: { type:Number, default:0 } }, { _id: false });
const pollSchema = new mongoose.Schema({ question: String, options: [optionSchema], allowMultiple: { type:Boolean, default:false } }, { timestamps: true });
export default mongoose.model('Poll', pollSchema);

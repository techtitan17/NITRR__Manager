import mongoose from "mongoose";
const studentSchema = new mongoose.Schema({
  name: {
    type: String,   
    required: true,
  },
  email: {  
    type: String,
    required: true,
    unique: true,   
    lowercase: true,
  },
  rollNumber: { 
    type: String,
    required: true,
    unique: true,
    },
    enrollmentNumber: { 
    type: String,
    required: true,
    unique: true,
    },
    mobileNumber: { 
    type: String,
    required: true,
    },
    department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true,
  },
    graduationYear: {
    type: Number,
    required: true,
  },    
  isgraduated: {
    type: Boolean,
    default: false,
  },
  course:{
    type: String,
    required: true,
  },
    subjects: [{
    type: String,
  }],  
  facultyAdvisor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
  },
  currentSemester: {
    type: Number,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
}, { timestamps: true });


const Student = mongoose.model("Student", studentSchema);
export default Student;
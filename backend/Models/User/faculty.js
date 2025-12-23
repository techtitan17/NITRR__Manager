import mongoose from "mongoose";
const facultySchema = new mongoose.Schema({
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
  employeeId: {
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
  isFacultyAdvisor: {
    type: Boolean,
    default: false,
  },
  isHOD: {
    type: Boolean,
    default: false,
  },
  subjectsTaught: [{
  name: {
    type: String,
    required: true
  },
  subjectCode: {
    type: String,
    required: true
  },
  semester: {
    type: Number,
    required: true
  } 
}], 
password: {
    type: String,
    required: true,
  },
},
{ timestamps: true });

const Faculty = mongoose.model("Faculty", facultySchema);
export default Faculty;
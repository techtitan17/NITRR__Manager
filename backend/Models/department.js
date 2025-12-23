import mongoose from "mongoose";
const departmentSchema = new mongoose.Schema({
  name: {
    type: String, 
    required: true,
    unique: true,
  },
    code: {
    type: String,
    required: true,
    unique: true,
  },
    headOfDepartment: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty', 
    },
    subjectsOffered: [{
  name: {
    type: String,
    required: true
  },
  subjectCode: {
    type: String,
    required: true
  }
}],
 faculty: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Faculty',
  }],

}, { timestamps: true });

const Department = mongoose.model("Department", departmentSchema);
export default Department;
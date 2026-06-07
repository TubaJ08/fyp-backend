import mongoose from "mongoose";

const emailSchema = new mongoose.Schema(
  {
    email: { type: String, required: true },
  },
  { timestamps: true }
);

const EmailSubmission = mongoose.model("EmailSubmission", emailSchema);
export default EmailSubmission;

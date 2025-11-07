import mongoose from "mongoose";

const lessonProgressSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lesson",
    required: true,
  }, 
  title: String,
  watched: {
    type: Boolean,
    default: false,
  }, 
  watchedAt: Date, 
  score: {
    type: Number,
    default: 0,
  },
});

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    course: {
      title: { type: String, default: "JavaScript Learning" },
      progress: [lessonProgressSchema],
      completedAt: Date,
    },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
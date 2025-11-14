import mongoose from "mongoose";

const albumSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    artist: { type: String, required: true },
    genre: { type: String },
    release_year: { type: Number },
    rating: { type: Number, min: 1, max: 5 },
    is_deleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Album = mongoose.model("Album", albumSchema);
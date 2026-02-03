// models/Album.js
const mongoose = require("mongoose");

const albumSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    releaseDate: {
      type: Date,
      default: Date.now
    },

    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Artist",
      required: true
    },

    songs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Song"
      }
    ]
  },
  {
    timestamps: true // optional but good practice
  }
);

module.exports = mongoose.model("Album", albumSchema);

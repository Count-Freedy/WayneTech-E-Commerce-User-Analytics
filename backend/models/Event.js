import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  session_id: { type: String, required: true },
  event_type: { type: String, required: true },
  page_url: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  x_coordinate: { type: Number },
  y_coordinate: { type: Number },
  element_tag: { type: String },
  element_text: { type: String },
  scroll_depth: { type: Number },
  duration: { type: Number },
});

export const Event = mongoose.model('Event', eventSchema);

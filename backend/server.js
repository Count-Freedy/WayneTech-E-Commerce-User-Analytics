import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { Event } from './models/Event.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/user-analytics';
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('Failed to connect to MongoDB', err));

app.post('/api/events', async (req, res) => {
  try {
    const { session_id, event_type, page_url, timestamp, x_coordinate, y_coordinate, element_tag, element_text, scroll_depth, duration } = req.body;

    if (!session_id || !event_type || !page_url) {
      return res.status(400).json({ success: false, error: 'Missing required fields' });
    }

    const event = new Event({
      session_id,
      event_type,
      page_url,
      timestamp: timestamp || new Date(),
      x_coordinate,
      y_coordinate,
      element_tag,
      element_text,
      scroll_depth,
      duration
    });

    await event.save();
    res.status(201).json({ success: true, event });
  } catch (error) {
    console.error('Error saving event:', error);
    res.status(500).json({ success: false, error: 'Failed to save event' });
  }
});

app.delete('/api/events/clear', async (req, res) => {
  try {
    await Event.deleteMany({});
    res.json({ success: true, message: 'Database cleared' });
  } catch (error) {
    console.error('Error clearing database:', error);
    res.status(500).json({ success: false, error: 'Failed to clear database' });
  }
});

app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = await Event.aggregate([
      {
        $group: {
          _id: '$session_id',
          eventCount: { $sum: 1 },
          firstEventAt: { $min: '$timestamp' },
          lastEventAt: { $max: '$timestamp' },
        }
      },
      { $sort: { lastEventAt: -1 } }
    ]);
    res.json({ success: true, sessions });
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch sessions' });
  }
});

app.get('/api/sessions/:sessionId/events', async (req, res) => {
  try {
    const { sessionId } = req.params;
    const events = await Event.find({ session_id: sessionId }).sort({ timestamp: 1 });
    res.json({ success: true, events });
  } catch (error) {
    console.error('Error fetching session events:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch session events' });
  }
});

app.get('/api/pages/heatmap', async (req, res) => {
  try {
    const { url } = req.query;
    if (!url) {
      return res.status(400).json({ success: false, error: 'URL parameter is required' });
    }

    const safeUrl = url.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regexUrl = new RegExp(`^${safeUrl}/?$`, 'i');

    const clicks = await Event.find({
      event_type: 'click',
      page_url: { $regex: regexUrl }
    }).select('x_coordinate y_coordinate timestamp element_tag element_text -_id');

    res.json({ success: true, clicks });
  } catch (error) {
    console.error('Error fetching heatmap data:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch heatmap data' });
  }
});

app.get('/api/analytics/metrics', async (req, res) => {
  try {
    const timeSpent = await Event.aggregate([
      { $match: { event_type: 'page_leave', duration: { $exists: true, $ne: null } } },
      { $group: { _id: '$page_url', avgDuration: { $avg: '$duration' }, count: { $sum: 1 } } },
      { $sort: { avgDuration: -1 } }
    ]);

    const topClicks = await Event.aggregate([
      { $match: { event_type: 'click', element_tag: { $exists: true, $ne: 'UNKNOWN_TAG' } } },
      { $group: { 
          _id: { tag: '$element_tag', text: '$element_text' }, 
          clicks: { $sum: 1 } 
        } 
      },
      { $sort: { clicks: -1 } },
      { $limit: 10 }
    ]);

    const scrollDepths = await Event.aggregate([
      { $match: { event_type: 'page_leave', scroll_depth: { $exists: true, $ne: null } } },
      { $group: { _id: '$page_url', avgScroll: { $avg: '$scroll_depth' } } },
      { $sort: { avgScroll: -1 } }
    ]);

    res.json({
      success: true,
      data: {
        timeSpent,
        topClicks: topClicks.map(t => ({ tag: t._id.tag, text: t._id.text || 'N/A', clicks: t.clicks })),
        scrollDepths
      }
    });
  } catch (error) {
    console.error('Error fetching analytics metrics:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch metrics' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

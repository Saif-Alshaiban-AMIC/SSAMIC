import { Router, Request, Response } from 'express';
import multer from 'multer';
import Report from '../models/Report';

const router = Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.post('/', upload.single('file'), async (req: Request, res: Response) => {
  try {
    const { name, email, site, department, message, language } = req.body;

    if (!site || !message?.trim()) {
      res.status(400).json({ error: 'Site and message are required' });
      return;
    }

    const reportData: Partial<{
      name: string;
      email: string;
      site: string;
      department: string;
      message: string;
      language: 'en' | 'ar';
      file: { name: string; data: Buffer; contentType: string; size: number };
    }> = {
      name:       name?.trim()       || 'Anonymous',
      email:      email?.trim()      || 'Anonymous',
      site,
      department: department?.trim() || 'Anonymous',
      message,
      language:   (language === 'ar' ? 'ar' : 'en'),
    };

    if (req.file) {
      reportData.file = {
        name:        req.file.originalname,
        data:        req.file.buffer,
        contentType: req.file.mimetype,
        size:        req.file.size,
      };
    }

    const report = new Report(reportData);
    await report.save();

    // Optional: forward to Power Automate
    if (process.env.POWER_AUTOMATE_URL) {
      const paPayload = {
        ...reportData,
        file: req.file
          ? { name: req.file.originalname, base64: req.file.buffer.toString('base64') }
          : null,
        timestamp: new Date().toISOString(),
      };
      fetch(process.env.POWER_AUTOMATE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paPayload),
      }).catch(err => console.error('Power Automate forward failed:', err));
    }

    res.status(201).json({ success: true, id: report._id });
  } catch (err) {
    console.error('Error saving report:', err);
    res.status(500).json({ error: 'Failed to save report' });
  }
});

export default router;

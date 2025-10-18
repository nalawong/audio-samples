import { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs';
import path from 'path';
import { parseCSV, Voice } from '../../lib/utils';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const csvPath = path.join(process.cwd(), 'public', 'data', 'tts-samples.csv');
    const csvContent = fs.readFileSync(csvPath, 'utf-8');
    const voices = parseCSV(csvContent);
    
    res.status(200).json(voices);
  } catch (error) {
    console.error('Error reading voices data:', error);
    res.status(500).json({ error: 'Failed to load voices data' });
  }
}

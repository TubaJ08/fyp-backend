import express from 'express';
import * as dialogflow from '@google-cloud/dialogflow';
import { v4 as uuid } from 'uuid';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const router = express.Router();

// Load the service account key
const CREDENTIALS = JSON.parse(fs.readFileSync('./dialogflow-key.json'));
const projectId = CREDENTIALS.project_id;

const sessionClient = new dialogflow.SessionsClient({
  credentials: CREDENTIALS,
});

router.post('/', async (req, res) => {
  const { message } = req.body;

  const sessionId = uuid();
  const sessionPath = sessionClient.projectAgentSessionPath(projectId, sessionId);

  const request = {
    session: sessionPath,
    queryInput: {
      text: {
        text: message,
        languageCode: 'en-US',
      },
    },
  };

  try {
    const responses = await sessionClient.detectIntent(request);
    const result = responses[0].queryResult;
    res.json({ reply: result.fulfillmentText });
  } catch (error) {
    console.error('Dialogflow error:', error);
    res.status(500).json({ error: 'Dialogflow error' });
  }
});

export default router;

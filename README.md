# Butki Backend

Upload these files to a GitHub repository and deploy on Render as a Node Web Service.

## Render Settings

Build Command:
```bash
npm install
```

Start Command:
```bash
npm start
```

Environment Variables:
```env
PORT=10000
AI_PROVIDER=gemini
GEMINI_API_KEY=your_real_key
OPENAI_API_KEY=your_real_key_optional
```

After deployment, open your Render URL. It should show:
```json
{"ok":true,"name":"Butki backend running"}
```

Use the Render URL in your Android app as the backend URL.

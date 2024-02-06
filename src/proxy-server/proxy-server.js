import express from 'express';
import fetch from 'node-fetch';

import cors from 'cors';

const app = express();
const PORT = 5174; // Use your actual port number

// app.use('/models', async (req, res) => {
//   try {
//     const response = await fetch('https://traumwerkdesign.de/models' + req.url);
//     const modelData = await response.arrayBuffer();
//     res.send(Buffer.from(modelData));
//   } catch (error) {
//     console.error('Error fetching 3D model:', error);
//     res.status(500).send('Internal Server Error');
//   }
// });
const corsOptions = {
  origin: "https://traumwerkdesign.de/models",
};


app.use(cors(corsOptions));


app.listen(PORT, () => {
  console.log(`Proxy server listening on port ${PORT}`);
});





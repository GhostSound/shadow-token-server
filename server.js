const express = require('express');
const { AccessToken } = require('livekit-server-sdk');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.get('/token', (req, res) => {
  const { room, user } = req.query;
  const token = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
    identity: user,
  });
  token.addGrant({ room, roomJoin: true });
  res.send({ token: token.toJwt() });
});

app.listen(port, () => {
  console.log(`Token server running on port ${port}`);
});
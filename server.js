require('rootpath')();
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const errorHandler = require('_middleware/error-handler');

const app = express();

/* ================================
   CORS CONFIGURATION
================================ */
app.use(cors({
  origin: 'http://localhost:4200', // Angular frontend
  credentials: true
}));

/* ================================
   MIDDLEWARE
================================ */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cookieParser());

/* ================================
   STATIC FILES
================================ */
app.use(express.static(path.join(__dirname, 'products')));

/* ================================
   ROUTES / CONTROLLERS
================================ */
app.use('/accounts', require('./accounts/account.controller'));
app.use('/chatbot', require('./chatbot/chatbot.controller'));
app.use('/api-docs', require('./_helpers/swagger'));

/* ================================
   GLOBAL ERROR HANDLER
   (must be after all routes)
================================ */
app.use(errorHandler);

/* ================================
   START SERVER
================================ */
const port = process.env.NODE_ENV === 'production'
  ? (process.env.PORT || 80)
  : 4000;

app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});


//openAI api key = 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
//gemini key = AIzaSyCDoQSuzhDpbAq_LvyOft0muWvXVZmtN2I
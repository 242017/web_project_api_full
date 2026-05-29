const fs = require('fs');
const path = require('path');
const winston = require('winston');

const logsDirectory = path.join(__dirname, '../logs');

fs.mkdirSync(logsDirectory, { recursive: true });

const jsonFormat = winston.format.combine(
  winston.format.timestamp(),
  winston.format.json(),
);

const requestLoggerInstance = winston.createLogger({
  level: 'info',
  transports: [
    new winston.transports.File({ filename: path.join(logsDirectory, 'request.log') }),
  ],
  format: jsonFormat,
});

const errorLoggerInstance = winston.createLogger({
  level: 'error',
  transports: [
    new winston.transports.File({ filename: path.join(logsDirectory, 'error.log') }),
  ],
  format: jsonFormat,
});

const requestLogger = (req, res, next) => {
  res.on('finish', () => {
    requestLoggerInstance.info({
      method: req.method,
      url: req.originalUrl,
      statusCode: res.statusCode,
    });
  });

  next();
};

const errorLogger = (err, req, res, next) => {
  errorLoggerInstance.error({
    method: req.method,
    url: req.originalUrl,
    statusCode: err.statusCode || 500,
    message: err.message,
    stack: err.stack,
  });

  next(err);
};

module.exports = {
  requestLogger,
  errorLogger,
};

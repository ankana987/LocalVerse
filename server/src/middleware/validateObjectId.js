const mongoose = require('mongoose');

function validateObjectId(parameter) {
  return (req, res, next) => {
    if (!mongoose.isObjectIdOrHexString(req.params[parameter])) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${parameter}`,
      });
    }

    next();
  };
}

module.exports = validateObjectId;

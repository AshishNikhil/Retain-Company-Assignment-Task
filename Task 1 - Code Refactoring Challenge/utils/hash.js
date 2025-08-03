const bcrypt = require('bcryptjs');

exports.hashPassword = async (plain) => {
  return await bcrypt.hash(plain, 10);
};

exports.checkPassword = async (plain, hash) => {
  return await bcrypt.compare(plain, hash);
};

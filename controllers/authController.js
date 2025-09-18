const User = require('../models/User');

exports.register = async (req, res) => {
  const { username, password } = req.body;
  try {
    await User.create({ username, password });
    res.redirect('/auth/login');
  } catch (err) {
    res.send('Register failed: ' + err.message);
  }
};

exports.login = async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (!user || !(await user.comparePassword(password))) {
      return res.send('Invalid credentials');
    }
    req.session.user = user;
    res.redirect('/');
  } catch (err) {
    res.send('Login failed: ' + err.message);
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/auth/login');
  });
};

exports.forgotPassword = (req, res) => {
  res.render('forgot');
};

exports.forgotPasswordPost = async (req, res) => {
  const { email, newPassword } = req.body;
  const user = await User.findOne({ email });

  if (!user) return res.send('Email không tồn tại');

  user.password = newPassword;
  await user.save();

  res.send('Đã đổi mật khẩu. <a href="/auth/login">Đăng nhập</a>');
};

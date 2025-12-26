export const register = (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // TODO: Hash password using bcryptjs
    // TODO: Create user in database
    // TODO: Generate JWT token

    res.status(201).json({
      message: 'User registered successfully',
      user: { email, name }
    });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

export const login = (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // TODO: Find user in database
    // TODO: Compare password using bcryptjs
    // TODO: Generate JWT token

    res.json({
      message: 'Login successful',
      token: 'mock_token_here',
      user: { email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

export const logout = (req, res) => {
  res.json({ message: 'Logout successful' });
};

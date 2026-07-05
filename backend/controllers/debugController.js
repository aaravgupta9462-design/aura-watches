const fs = require('fs');
const path = require('path');

// @desc    Save cart data for debugging
// @route   POST /api/debug/cart
// @access  Private (any authenticated user)
const saveCart = async (req, res) => {
  try {
    const data = req.body; // expect { items: [...] }
    const filePath = path.join(__dirname, '..', 'debug', 'cartData.json');
    await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2));
    res.json({ message: 'Cart data saved for debugging' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to write cart data' });
  }
};

module.exports = { saveCart };

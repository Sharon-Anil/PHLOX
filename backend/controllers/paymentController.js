const createRazorpayOrder = async (req, res) => {
    try {
        const { amount } = req.body;
        const mockOrder = {
            id: "order_mock_" + Math.random().toString(36).substring(7),
            amount: amount * 100, // paise
            currency: "INR",
            receipt: "receipt#" + Math.floor(Math.random() * 1000)
        };

        // Simulate network delay
        setTimeout(() => {
            res.json(mockOrder);
        }, 500);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = { createRazorpayOrder };

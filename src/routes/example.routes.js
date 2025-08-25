const { Router } = require('express');
const router = Router();
router.get('/example', (req, res) => {
  res.json({ message: 'Example route' });
});
module.exports = router;

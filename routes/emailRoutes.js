import express from 'express';
import multer from 'multer';
import emailController from '../controllers/emailController.js';

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed'), false);
    }
  }
});

router.post('/validate', emailController.validateSingle);
router.post('/validate-bulk', emailController.validateBulk);
router.post('/upload-csv', upload.single('file'), emailController.parseCSV);

export default router;
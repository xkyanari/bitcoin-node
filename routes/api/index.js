const express = require('express');
const router = express.Router();

const getBlockCount = require('./v1/getBlockCount');
const ls = require('./v1/ls'); 

router.get('/getBlockCount', getBlockCount);
router.get('/ls', ls); 

module.exports = router;

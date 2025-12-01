import {body, param, query} from 'express-validator'

export const createPropertyValidation = [
  body('name').optional().isString().trim().isLength({ max: 120 }),

  body('type')
    .isIn(['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot'])
    .withMessage('Invalid property type'),

  body('location').isString().trim().notEmpty().withMessage('Location is required'),

  body('city').isString().trim().notEmpty().withMessage('City is required'),

  body('pincode').isString().trim().notEmpty().withMessage('Pincode is required'),

  body('sizeSqFt')
    .isFloat({ min: 0 })
    .toFloat()
    .withMessage('The size of the property is required'),

  body('listingType')
    .isIn(['rent', 'sell'])
    .withMessage('Listing type is required'),

  body('rentPricePerMonth').optional().isFloat({ min: 0 }).toFloat(),

  body('salePrice').optional().isFloat({ min: 0 }).toFloat(),

  body('bhk').optional().isInt({ min: 0 }).toInt(),

  body('parkingSpots').optional().isInt({ min: 0 }).toInt(),

  body('floors').optional().isInt({ min: 0 }).toInt(),

  body('privateGarden').optional().isBoolean().toBoolean(),
]

export const listQueryValidation = [
  query('owner').optional().isMongoId(),
  query('city').optional().isString(),
  query('type').optional().isIn(['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot']),
  query('listingType').optional().isIn(['rent', 'sell']),
]


export const idParamValidation = [param('id').isMongoId()]


export const updatePropertyValidation = [
  param('id').isMongoId(),
  body('name').optional().isString().trim().isLength({
    max:120
  }),
  body('type').optional().isIn(['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot']),
  body('location').optional().isString().trim(),
  body('city').optional().isString().trim(),
  body('pincode').optional().isString().trim().isLength({ 
    min: 4,
    max: 10
  }),
  body('sizeSqFt').optional().isFloat({ min: 0 }).toFloat(),
  body('listingType').optional().isIn(['rent', 'sell']),
  body('rentPricePerMonth').optional().isFloat({ 
    min: 0 
  }).toFloat(),
  body('salePrice').optional().isFloat({
    min: 0 
  }).toFloat(),
  body('bhk').optional().isInt({ 
    min: 0 
  }).toInt(),
  body('parkingSpots').optional().isInt({ 
    min: 0 
  }).toInt(),
  body('floors').optional().isInt({
    min: 0 
  }).toInt(),
  body('privateGarden').optional().isBoolean().toBoolean(),
]
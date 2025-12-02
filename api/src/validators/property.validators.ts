import {body, param, query} from 'express-validator'

export const createPropertyValidation = [
  body('name').optional().isString().trim().isLength({ max: 120 }),

  body('type')
    .isIn(['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot'])
    .withMessage('Invalid property type'),

  body('description').optional().isString().trim(),

  body('location').isString().trim().notEmpty().withMessage('Location is required'),

  body('city').isString().trim().notEmpty().withMessage('City is required'),

  body('pincode').isString().trim().isLength({ 
    min: 4,
    max: 10
  }).notEmpty().withMessage('Pincode is required'),

  body('address').optional().isString().trim(),
  body('landmark').optional().isString().trim(),

  body('builtYear').optional().isInt({min: 0}).toInt(),
  
  body('sizeSqFt')
    .isFloat({ min: 0 })
    .toFloat()
    .withMessage('The size of the property is required'),

  body('lotSizeSqFt')
    .optional()
    .isFloat({ min: 0 })
    .toFloat(),
  
  body('bhk').optional().isInt({ min: 0 }).toInt(),
  body('bathrooms').optional().isInt({ min: 0 }).toInt(),
  body('balconies').optional().isInt({ min: 0 }).toInt(),
  body('floors').optional().isInt({ min: 0 }).toInt(),
  body('furnishing').optional().isIn(['unfurnished', 'semi-furnished', 'fully-furnished']),
  body('parkingSpots').optional().isInt({ min: 0 }).toInt(),

  body('hasNaturalLight').optional().isBoolean().toBoolean(),
  body('hasCrossVentilation').optional().isBoolean().toBoolean(),
  body('windowCount').optional().isInt({min: 0}).toInt(),
  body('ventilationType').optional().isIn(['natural', 'mechanical', 'both']),
  body('ventilationFeatures').optional().isArray(),


  body('listingType')
    .isIn(['rent', 'sale'])
    .withMessage('Listing type is required'),

  body('rentPricePerMonth').optional().isFloat({ min: 0 }).toFloat(),

  body('salePrice').optional().isFloat({ min: 0 }).toFloat(),
  body('securityDeposit').optional().isFloat({ min: 0 }).toFloat(),
  body('maintenanceFee').optional().isFloat({ min: 0 }).toFloat(),
  body('availabilityStatus').optional().isIn(['available', 'sold', 'occupied']),

  body('amenities').optional().isArray(),

  body('privateGarden').optional().isBoolean().toBoolean(),
  body('terrace').optional().isBoolean().toBoolean(),
  body('lawnAreaSqFt').optional().isFloat({min: 0}).toFloat(),
]

export const listQueryValidation = [
  query('owner').optional().isMongoId(),
  query('city').optional().isString(),
  query('type').optional().isIn(['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot']),
  query('listingType').optional().isIn(['rent', 'sale']),
]


export const idParamValidation = [param('id').isMongoId()]


export const updatePropertyValidation = [
  param('id').isMongoId(),
  body('name').optional().isString().trim().isLength({
    max:120
  }),
  body('type').optional().isIn(['bungalow', 'flat', 'villa', 'commercial', 'shop', 'plot']),
  body('description').optional().isString().trim(),

  body('location').optional().isString().trim(),

  body('city').optional().isString().trim(),
  body('pincode').optional().isString().trim().isLength({ 
    min: 4,
    max: 10
  }),
  body('address').optional().isString().trim(),
  body('landmark').optional().isString().trim(),
  body('builtYear').optional().isInt({min: 0}).toInt(),

  body('sizeSqFt').optional().isFloat({ min: 0 }).toFloat(),

  body('lotSizeSqFt')
    .optional()
    .isFloat({ min: 0 })
    .toFloat(),
  body('bhk').optional().isInt({ 
    min: 0 
  }).toInt(),
  body('bathrooms').optional().isInt({ min: 0 }).toInt(),
  body('balconies').optional().isInt({ min: 0 }).toInt(),
  body('floors').optional().isInt({
    min: 0 
  }).toInt(),
  body('furnishing').optional().isIn(['unfurnished', 'semi-furnished', 'fully-furnished']),
  body('parkingSpots').optional().isInt({ 
    min: 0 
  }).toInt(),
  body('hasNaturalLight').optional().isBoolean().toBoolean(),
  body('hasCrossVentilation').optional().isBoolean().toBoolean(),
  body('windowCount').optional().isInt({min: 0}).toInt(),
  body('ventilationType').optional().isIn(['natural', 'mechanical', 'both']),
  body('ventilationFeatures').optional().isArray(),

  body('listingType').optional().isIn(['rent', 'sale']),

  body('rentPricePerMonth').optional().isFloat({ 
    min: 0 
  }).toFloat(),
  body('salePrice').optional().isFloat({
    min: 0 
  }).toFloat(),
  body('securityDeposit').optional().isFloat({ min: 0 }).toFloat(),
  body('maintenanceFee').optional().isFloat({ min: 0 }).toFloat(),
  body('availabilityStatus').optional().isIn(['available', 'sold', 'occupied']),

  body('amenities').optional().isArray(),
 
  body('privateGarden').optional().isBoolean().toBoolean(),
  body('terrace').optional().isBoolean().toBoolean(),
  body('lawnAreaSqFt').optional().isFloat({min: 0}).toFloat(),
]
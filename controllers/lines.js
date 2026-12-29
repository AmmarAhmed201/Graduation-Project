const Joi = require('joi');
const { Lines } = require('../models/lines-model');

// Only these fields, with these types, are accepted when creating a line
const lineSchema = Joi.object({
  id: Joi.number().integer().min(0),
  from: Joi.string().trim().min(2).max(30).required(),
  to: Joi.string().trim().min(2).max(30).required(),
  direction: Joi.boolean(),
  cost: Joi.number().positive().max(10000).required(),
  stations: Joi.array().items(Joi.string().trim().max(30)).max(100),
});

const lines = async (req, res) => {
  const { error, value } = lineSchema.validate(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  const line = new Lines({
    id: value.id,
    from: value.from,
    to: value.to,
    direction: value.direction,
    cost: value.cost,
    stations: value.stations,
  });
  await line.save();
  res.status(201).send(line);
};
module.exports.lines = lines;

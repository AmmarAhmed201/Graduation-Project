const Joi = require('joi');
const { Stations } = require('../models/stations-model');
const { Lines } = require('../models/lines-model');

// location must be plain coordinates: [lng, lat]
const locationSchema = Joi.object({
  location: Joi.array().items(Joi.number().min(-180).max(180)).length(2).required(),
});

const locStation = async (req, res) => {
  // GET requests send the location in the query string as "lng,lat"
  const input = req.method === 'GET'
    ? { location: String(req.query.location || '').split(',').filter(Boolean).map(Number) }
    : req.body;

  const { error, value } = locationSchema.validate(input);
  if (error) return res.status(400).send(error.details[0].message);

  const station = await Stations.findOne({ type: 'Point', coordinates: value.location });
  if (!station) return res.status(404).send('No station was found at this location.');

  // Per-request results (no shared variables between users)
  const avaLines = await Lines.find({ stations: station.name });
  if (!avaLines.length) return res.status(404).send('No lines at this location.');

  res.send(avaLines.map((line) => [line.id, line.cost]));
};

module.exports.locStation = locStation;

# Clax backend (early version)

The first version of the API for Clax, our 2020 graduation project at Tanta University: a microbus booking platform with passenger and driver apps.

**The finished backend is at [raaedserag/Clax](https://github.com/raaedserag/Clax)**, and the mobile apps are at [KareemAllam/Clax-Application](https://github.com/KareemAllam/Clax-Application). This repository is kept as a record of the early work.

`Node.js` `Express` `MongoDB` `Mongoose` `JWT`

## What's here

- Data models for passengers, drivers, cars, lines, stations, trips, offers, complaints and transactions
- Endpoints for bus lines and stations
- Admin-only access for creating lines, input validation and rate limiting

| Method | Path | Does | Access |
|---|---|---|---|
| `POST` | `/api/user/line` | Creates a bus line | Admin |
| `GET`, `POST` | `/api/user/station` | Finds the lines and fares at a station (`?location=31,30.78`, longitude first) | Public |

## Run it

You need Node 20 or later and a MongoDB database.

```bash
npm install
cp .env.example .env
npm start
```

Fill in `.env` before starting: `URI` (MongoDB connection string), `JWTPASSENGER`, `JWTDRIVER` and `JWTADMIN`.

## Team

A team project. See the [contributors to the final backend](https://github.com/raaedserag/Clax/graphs/contributors).

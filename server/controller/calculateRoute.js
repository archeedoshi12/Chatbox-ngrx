const axios = require("axios");

const calculateRoute = async (req, res) => {
  // console.log(req.body);
  const { origin, destination } = req.body;

  try {
    // Driving Response
    const drivingResponse = await axios.get(
      `${process.env.BASE_URL}/driving/${origin[0]},${origin[1]};${destination[0]},${destination[1]}?geometries=geojson&steps=true`,
      {
        params: {
          access_token: process.env.MAPBOX_API_KEY,
        },
      }
    );

    // Cycling Response
    const cyclingResponse = await axios.get(
      `${process.env.BASE_URL}/cycling/${origin[0]},${origin[1]};${destination[0]},${destination[1]}?geometries=geojson&steps=true`,
      {
        params: {
          access_token: process.env.MAPBOX_API_KEY,
        },
      }
    );

    // Walking Response
    const walkingResponse = await axios.get(
      `${process.env.BASE_URL}/walking/${origin[0]},${origin[1]};${destination[0]},${destination[1]}?geometries=geojson&steps=true`,
      {
        params: {
          access_token: process.env.MAPBOX_API_KEY,
        },
      }
    );

    // console.log("instructions",drivingResponse.data.routes[0].legs[0].steps);

    // Response Data
    res.json({
      drivingDistance: drivingResponse.data.routes[0]?.distance,
      drivingDuration: drivingResponse.data.routes[0]?.duration,
      drivingGeometry: drivingResponse.data.routes[0]?.geometry,
      drivingLegs: drivingResponse.data.routes[0]?.legs,
      cyclingDistance: cyclingResponse.data.routes[0]?.distance,
      cyclingDuration: cyclingResponse.data.routes[0]?.duration,
      cyclingGeometry: cyclingResponse.data.routes[0]?.geometry,
      cyclingLegs: cyclingResponse.data.routes[0]?.legs,
      walkingDistance: walkingResponse.data.routes[0]?.distance,
      walkingDuration: walkingResponse.data.routes[0]?.duration,
      walkingGeometry: walkingResponse.data.routes[0]?.geometry,
      walkingLegs: walkingResponse.data.routes[0]?.legs,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports = { calculateRoute };

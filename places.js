// Places I've been. A place counts if I stopped there, not if I only drove through.
// To add one, add a line. The map and the list on travel.html both update from this file.
//
//   name  what shows in the list (use the full state name)
//   note  optional extra text, such as a year or city:  { name: "Texas", note: "Austin, 2025" }
//   pin   optional [latitude, longitude] dot for places too small to see on the map
//   map   only needed if the map data uses a different name

const PLACES = {
  countries: [
    { name: "United States", map: "United States of America" },
    { name: "Iceland" },
    { name: "Costa Rica" },
    { name: "Bahamas", pin: [24.70, -77.80] },
    { name: "Aruba", pin: [12.52, -69.97] },
    { name: "Curaçao", pin: [12.17, -68.99] }
  ],

  states: [
    { name: "Alaska" },
    { name: "Georgia" },
    { name: "Massachusetts" },
    { name: "New York" },
    { name: "North Carolina" },
    { name: "Pennsylvania" },
    { name: "South Carolina" },
    { name: "Tennessee" },
    { name: "Texas" },
    { name: "Virginia" },
    // district: true keeps it out of the state count
    { name: "Washington, DC", map: "District of Columbia", district: true, pin: [38.905, -77.036] }
  ]
};

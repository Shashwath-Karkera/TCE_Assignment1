const express = require('express');
const server = express();
server.use(express.json());

let Events = [];
let Bookings = [];

server.get('/events', (req, res) => {
  res.send(Events);
});

server.post('/events/add', (req, res) => {
  const { id, ename, datetime, venue, type } = req.body;
  Events.push({ id, ename, datetime, venue, type });
  res.send("Event Added Successfully");
});


server.get('/events/:id', (req, res) => {
  const event = Events.find(e => e.id == req.params.id);
  if (event) {
    res.send(event);
  } else {
    res.send("Event not found");
  }
});

server.put('/events/:id', (req, res) => {
  const event = Events.find(e => e.id == req.params.id);
  if (event) {
    const { uename, udatetime, uvenue, utype } = req.body;
    if (uename) 
        event.ename = uename;
    if (udatetime) 
        event.datetime = udatetime;
    if (uvenue) 
        event.venue = uvenue;
    if (utype) 
        event.type = utype;
    res.send("Event updated successfully");
  } else {
    res.send("Event not found");
  }
});

server.delete('/events/:id', (req, res) => {
  const currentEvents = Events.length;
  Events = Events.filter(e => e.id != req.params.id);
  if (Events.length < currentEvents) {
    res.send("Event deleted successfully");
  } else {
    res.send("Event not found");
  }
});

server.get('/api/bookings', (req, res) => {
  res.send(Bookings);
});

server.post('/api/bookings/create', (req, res) => {
  const { id, eventId, participantName, teamName, teamMembers } = req.body;
  const event = Events.find(e => e.id == eventId);
  if (event) {
    Bookings.push({ id, eventId, participantName, teamName, teamMembers });
    res.send("Booking Added Successfully");
  } else {
    res.send("Event not found");
  }
});

server.get('/api/bookings/:id', (req, res) => {
  const booking = Bookings.find(b => b.id == req.params.id);
  if (booking) {
    res.send(booking);
  } else {
    res.send("Booking not found");
  }
});

server.put('/api/bookings/:id', (req, res) => {
  const booking = Bookings.find(b => b.id == req.params.id);
  if (booking) {
    const { ueventId, uparticipantName, uteamName, uteamMembers } = req.body;
    if (ueventId) 
        booking.eventId = ueventId;
    if (uparticipantName) 
        booking.participantName = uparticipantName;
    if (uteamName) 
        booking.teamName = uteamName;
    if (uteamMembers) 
        booking.teamMembers = uteamMembers;
    res.send("Booking updated successfully");
  } else {
    res.send("Booking not found");
  }
});

server.delete('/api/bookings/:id', (req, res) => {
  const currentBookings = Bookings.length;
  Bookings = Bookings.filter(booking => booking.id != req.params.id);
  if (Bookings.length < currentBookings) {
    res.send("Booking deleted successfully");
  } else {
    res.send("Booking not found");
  }
});

server.listen(3000, () => {
  console.log("Successfully Running on http://localhost:3000");
});

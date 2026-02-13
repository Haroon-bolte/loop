module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("Real-time engine: User connected:", socket.id);

    socket.on("joinIncident", (incidentId) => {
      socket.join(`incident-${incidentId}`);
      console.log(`Socket ${socket.id} joined incident-${incidentId}`);
    });

    socket.on("leaveIncident", (incidentId) => {
      socket.leave(`incident-${incidentId}`);
      console.log(`Socket ${socket.id} left incident-${incidentId}`);
    });

    socket.on("disconnect", () => {
      console.log("Real-time engine: User disconnected:", socket.id);
    });
  });
};

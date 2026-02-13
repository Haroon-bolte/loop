import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || "http://localhost:5000";

export const useSocket = (incidentId?: string) => {
  const [socket, setSocket] = useState<Socket | null>(null);

  useEffect(() => {
    const s = io(SOCKET_URL);
    setSocket(s);

    if (incidentId) {
      s.emit("joinIncident", incidentId);
    }

    return () => {
      if (incidentId) {
        s.emit("leaveIncident", incidentId);
      }
      s.disconnect();
    };
  }, [incidentId]);

  return socket;
};

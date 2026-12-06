"use client";

import { useState } from "react";

const SERVER_URL =
  process.env.NEXT_PUBLIC_HTTP_SERVER || "http://localhost:4000";

export default function Connections() {
  const [status, setStatus] = useState<object | null>(null);

  const readConnectionStatus = async () => {
    try {
      const response = await fetch(`${SERVER_URL}/lab6/status`);
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      setStatus({
        mongo: false,
        database: "unavailable",
        note: "Could not connect to the Express server.",
      });
    }
  };

  return (
    <div>
      <h3>MongoDB connection</h3>
      <p>
        Students set DATABASE_CONNECTION_STRING on Express.
        This demo checks the server's database connection status.
      </p>

      <button onClick={readConnectionStatus}>
        Read connection status
      </button>

      <pre>
        {status ? JSON.stringify(status, null, 2): "Click to read the connection status."}
      </pre>
      <hr />
    </div>
  );
}
import React from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { useWebSocketStore } from './store/useWebSocketStore';
import { useWebSocket } from './hooks/useWebSocket';

const App = () => {
  const data = useWebSocketStore((state) => state.data);
  const { isConnected } = useWebSocket('ws://localhost:4000');

  return (
    <main className="telemetry">
      <header className="telemetry-heading">
        <p>Monitoring / Demo stream</p>
        <h1>Live PulseBoard</h1>
      </header>
      <section className="telemetry-bento" aria-label="Telemetry overview">
      <div className="telemetry-cell flex items-center gap-2">
        <span
          className={`h-3 w-3 rounded-full ${
            isConnected ? 'bg-green-500' : 'bg-red-500'
          }`}
        />
        <span className="text-sm font-medium">
          {isConnected ? 'Connected' : 'Disconnected'}
        </span>
      </div>

      <p className="telemetry-cell"><strong>{data.length}</strong><span>Samples buffered</span></p>
      </section>
      <section className="telemetry-chart" aria-labelledby="signal-title">
      <h2 id="signal-title">Incoming signal</h2>
      <div className="telemetry-plot">

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
        <XAxis
          dataKey="timestamp"
          tickFormatter={(ts) => new Date(ts).toLocaleTimeString()}
        />
        <YAxis width={42} stroke="#9eabc1" />
        <Tooltip contentStyle={{ background: "#18243a", borderColor: "#4e6080", color: "#eff5ff" }} itemStyle={{ color: "#82edeb" }} />
        <Line type="monotone" dataKey="value" stroke="#38bdf8" dot={false} />
        </LineChart>
      </ResponsiveContainer>
      </div>
      </section>
    </main>
  );
};

export default App;
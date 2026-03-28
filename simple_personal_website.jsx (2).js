import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function TradingPlatform() {
  const [alertText, setAlertText] = useState("");
  const [alerts, setAlerts] = useState([]);

  const playBark = () => {
    const audio = new Audio("https://www.fesliyanstudios.com/play-mp3/387");
    audio.play();
  };

  const sendAlert = () => {
    if (!alertText) return;
    const newAlert = alertText;
    setAlerts([newAlert, ...alerts]);
    playBark();
    setAlertText("");
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="border-b border-gray-800 pb-4">
          <h1 className="text-3xl font-bold">Trading Alert System</h1>
          <p className="text-gray-400">Send real-time trade alerts to clients</p>
        </div>

        {/* Alert Input */}
        <Card className="bg-gray-950 border-gray-800">
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Create Trade Alert</h2>

            <Input
              value={alertText}
              onChange={(e) => setAlertText(e.target.value)}
              placeholder="e.g. BUY META $550 3/27/26 PUT @ $0.15"
              className="bg-gray-900 border-gray-700 mb-3"
            />

            <Button onClick={sendAlert}>Send Alert 🐕</Button>
          </CardContent>
        </Card>

        {/* Alerts Feed */}
        <Card className="bg-gray-950 border-gray-800">
          <CardContent>
            <h2 className="text-xl font-semibold mb-4">Live Alerts Feed</h2>

            {alerts.length === 0 && (
              <p className="text-gray-500">No alerts yet</p>
            )}

            <div className="space-y-2">
              {alerts.map((alert, index) => (
                <div key={index} className="bg-green-900 p-3 rounded text-lg font-medium">
                  🐕 {alert}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BetaGateProps {
  onUnlock: () => void;
}

export default function BetaGate({ onUnlock }: BetaGateProps) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "test") {
      sessionStorage.setItem("beta_access", "true");
      onUnlock();
      return;
    }
    setError("Incorrect password. Try again.");
  };

  return (
    <div className="min-h-screen bg-ios-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 bg-white p-6 rounded-lg shadow-lg">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold">last mile</h1>
          <p className="text-gray-600">Enter beta access password</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError(null);
              }}
              className="w-full"
            />
            {error && <p className="text-xs text-red-600">{error}</p>}
          </div>
          <Button type="submit" className="w-full">Continue</Button>
        </form>
      </div>
    </div>
  );
}



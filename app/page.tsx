"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Dashboard() {
  const [esgStatus, setEsgStatus] = useState(null);

  const checkESG = () => {
    setEsgStatus({
      eligible: true,
      programs: ["Carbon Credit", "Soil Health Incentive"],
      confidence: "92%",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">FarmFlex ESG Dashboard</h1>
      <Card>
        <CardContent className="p-4 space-y-4">
          <p>Connect your farm data to check eligibility for ESG and sustainability programs.</p>
          <Button onClick={checkESG}>Check ESG Eligibility</Button>
          {esgStatus && (
            <div className="mt-4 space-y-2">
              <p><strong>Status:</strong> {esgStatus.eligible ? "Eligible ✅" : "Not Eligible ❌"}</p>
              <p><strong>Programs:</strong> {esgStatus.programs.join(", ")}</p>
              <p><strong>Confidence:</strong> {esgStatus.confidence}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
import React, { useEffect, useState } from 'react';

export const DemoBanner: React.FC = () => {
  const [demoMode, setDemoMode] = useState(false);

  useEffect(() => {
    // Check backend status endpoint; fallback to demo mode if unreachable
    fetch('/api/debug')
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.dbConnected === 'boolean') {
          setDemoMode(!data.dbConnected);
        } else {
          setDemoMode(true);
        }
      })
      .catch(() => setDemoMode(true));
  }, []);

  if (!demoMode) return null;

  return (
    <div className="bg-yellow-200 text-yellow-900 text-center py-2">
      <strong>Demo mode:</strong> Database is not connected – product data may be unavailable.
    </div>
  );
};

import React from 'react';

interface StatusDropdownProps {
  currentStatus: string;
  disabled?: boolean;
  onChange: (newStatus: string) => void;
}

const statuses = ['Processing', 'Shipped', 'Delivered'];

export const StatusDropdown: React.FC<StatusDropdownProps> = ({ currentStatus, disabled = false, onChange }) => {
  return (
    <select
      value={currentStatus}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className="px-2 py-1 border rounded bg-white hover:bg-gray-50 disabled:opacity-50"
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
};

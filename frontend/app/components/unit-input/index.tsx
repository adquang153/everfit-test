import { Select } from "antd";
import React, { useMemo } from "react";

export default function UnitInput({ unitGroups, ...props }: any) {
  const formatUnitOptions = useMemo(() => {
    return unitGroups.map((group: any) => ({
      label: <span>{group.name}</span>,
      title: group.name,
      options: group.units.map((unit: any) => ({
        label: <span>{unit.name}</span>,
        value: unit.id,
      })),
    }));
  }, [unitGroups]);

  return (
    <Select
      {...props}
      placeholder="Unit"
      style={{ width: 150 }}
      options={formatUnitOptions}
    ></Select>
  );
}

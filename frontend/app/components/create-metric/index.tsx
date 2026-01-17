import { DatePicker, Form, Input, Select } from "antd";
import { useMemo } from "react";
import UnitInput from "../unit-input";

export default function CreateMetric({ unitGroups }: any) {

  return (
    <div>
      <Form.Item name="date" label="Date" rules={[{ required: true }]}>
        <DatePicker style={{ width: "100%" }} />
      </Form.Item>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Form.Item
          name="value"
          label="value"
          rules={[{ required: true }]}
          style={{ width: "calc(100% - 160px)" }}
        >
          <Input type="number" placeholder="Value" style={{ width: "100%" }} />
        </Form.Item>
        <Form.Item name="unit_id" label="Unit" rules={[{ required: true }]}>
          <UnitInput unitGroups={unitGroups} />
        </Form.Item>
      </div>
    </div>
  );
}

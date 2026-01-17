import { LineChart } from "@mui/x-charts";
import { Modal } from "antd";
import { useEffect, useState } from "react";

export default function ViewChart({
  selectUnit,
  openChart,
  handleCloseChart,
  data,
  unitGroups,
}: any) {
  const [xAxisData, setXAxisData] = useState<any[]>([]);
  const [series, setSeries] = useState<any[]>([]);

  useEffect(() => {
    if (!openChart) {
      return;
    }

    const xAxis: string[] = [];
    const dateIndexMap: Record<string, number> = {};
    const seriesMap: Record<
      number,
      { label: string; data: (number | null)[]; valueFormatter?:any|undefined }
    > = {};

    data.forEach((item: any) => {
      const { date, unit_group_id, convert_value, unit_group } = item;
      console.log({item});
      

      if (dateIndexMap[date] === undefined) {
        dateIndexMap[date] = xAxis.length;
        xAxis.push(date);

        Object.values(seriesMap).forEach((s) => s.data.push(null));
      }

      const index = dateIndexMap[date];

      if (!seriesMap[unit_group_id]) {
        seriesMap[unit_group_id] = {
          label: unit_group.name,
          data: Array(xAxis.length).fill(null),
        };
      }

      seriesMap[unit_group_id].data[index] = convert_value;
    });

    const series = Object.values(seriesMap);

    setSeries(series);
    setXAxisData(xAxis);

  }, [openChart, data]);

  return (
    <Modal
      open={openChart}
      title="View Chart"
      onOk={handleCloseChart}
      width={{ lg: "100%" }}
      onCancel={handleCloseChart}
    >
      <LineChart xAxis={[{data: xAxisData, scaleType: 'point'}]} series={series} width={700} height={400} />
    </Modal>
  );
}

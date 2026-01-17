import React, { useEffect, useMemo, useState } from "react";
import { Button, Col, DatePicker, Form, Modal, Row, Select, Table } from "antd";
import CreateMetric from "~/components/create-metric";
import { getUnitGroups } from "~/libs/api/unit-group.api";
import * as metricApi from "~/libs/api/metric.api";
import dayjs from "dayjs";
import { DATE_TIME_FORMAT, DEFAULT_PAGINATE } from "~/config/constants";
import type { ISearchMetric } from "~/common/interfaces/metric.interface";
import UnitInput from "~/components/unit-input";
import ViewChart from "~/components/view-chart";

export default function metrics() {
  const [form] = Form.useForm();
  const [open, setOpen] = React.useState(false);
  const [searchData, setSearchData] = useState<ISearchMetric>({});
  const [unitGroups, setUnitGroups] = useState([]);
  const [metrics, setMetrics] = useState([]);
  const [openChart, setOpenChart] = useState(false);
  const [pagination, setPagination] = useState(DEFAULT_PAGINATE)

  const [dataChart, setDataChart] = useState([]);

  const fetchMetrics = async (payload = searchData, paginate = pagination) => {
    const { data: responseData } = await metricApi.getMetrics({...payload, page: paginate.page, size: paginate.size});
    const { data, paginate: newPaginate } = responseData;
    setPagination(newPaginate);
    setMetrics(data);
  }

  useEffect(() => {
    (async () => {
      const { data: unitGroupData } = await getUnitGroups()
      setUnitGroups(unitGroupData)
      await fetchMetrics()
    })()
  }, []);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleOpenChart = async ()=>{
    const {data} = await metricApi.getFullMetrics(searchData);
    setDataChart(data);
    setOpenChart(true)
  };
  const handleCloseChart = ()=>setOpenChart(false);

  const onSubmit = async (values: any) => {
    values.date = dayjs(values.date).format(DATE_TIME_FORMAT.DATE_ONLY)
    await metricApi.createMetric(values);
    handleClose();
    await fetchMetrics();
  };

  const onSearch = (values:any) => {
    const { date_range } = values;
    const newSearchData: ISearchMetric = {};
    if(date_range && date_range.length){
      const [startDate, endDate] = date_range.map((i: any) => dayjs(i).format(DATE_TIME_FORMAT.DATE_ONLY));
      newSearchData.start_date = startDate;
      newSearchData.end_date = endDate;
    }
    if(values.unit_id){
      newSearchData.unit_id = values.unit_id;
    }
   
    setSearchData(newSearchData);
    fetchMetrics(newSearchData, DEFAULT_PAGINATE)
  };

  const onChangePaginate = (page:number) =>{
    fetchMetrics(searchData, {...pagination, page})
  }

  const columns = useMemo(() => [
    { title: '#', dataIndex: 'id' },
    {
      title: 'Date',
      dataIndex: 'date',
      render: (date: any) => {
        return dayjs(date).format('YYYY-MM-DD HH:mm:ss')
      }
    },
    { title: 'Value', dataIndex: 'convert_value', width: 150 },
    {
      title: 'Type', render: (record: any) => {
        return record.unit_group.name
      }
    },
    {
      title: 'Unit', render: (record: any) => {
        return record.unit.name
      }
    },
  ], [])

  return (
    <div className="wrapper">
      <Form
        form={form}
        layout="horizontal"
        onFinish={onSearch}
      >
        <Row gutter={16} justify={'end'}>
          <Col span={8}>
            <Form.Item
              label="Date range"
              name="date_range"
            >
              <DatePicker.RangePicker style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col span={5}>
            <Form.Item
              label="Unit"
              name="unit_id"
            >
               <UnitInput allowClear={true} unitGroups={unitGroups} />
            </Form.Item>
          </Col>

          <Col>
            <Button type="primary" htmlType="submit">
              Search
            </Button>
          </Col>
          <Col>
            <Button htmlType="button" onClick={handleOpen}>Add Metric</Button>
            </Col>
          <Col>
            <Button htmlType="button" onClick={handleOpenChart}>View Charts</Button>
            </Col>
        </Row>
      </Form>

      <Table
        columns={columns}
        rowKey={'id'}
        dataSource={metrics}
        pagination={{pageSize: pagination.size, current: pagination.page, onChange:onChangePaginate, total: pagination?.total ?? 0}}
      />
      <Modal
        okButtonProps={{ autoFocus: true, htmlType: "submit" }}
        open={open}
        title="Add Metric"
        destroyOnHidden
        modalRender={(dom) => (
          <Form
            layout="vertical"
            form={form}
            name="form_in_modal"
            initialValues={{ modifier: "public" }}
            clearOnDestroy
            onFinish={(values) => onSubmit(values)}
          >
            {dom}
          </Form>
        )}
        onCancel={handleClose}
      >
        <CreateMetric unitGroups={unitGroups} />
      </Modal>
      <ViewChart openChart={openChart} 
        handleCloseChart={handleCloseChart}
        unitGroups={unitGroups}
        data={dataChart}
        selectUnit={searchData.unit_id}
      />
    </div>
  );
}

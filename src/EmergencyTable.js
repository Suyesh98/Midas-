import { Table, Typography } from "antd";
import "./EmergencyTable.css";

const { Title } = Typography;

const tableData = [
  {
    category: "A. Respiratory Emergencies",
    entries: [
      {
        sn: 1,
        icd: "MD11.5",
        name: "Shortness of breath",
        female: "5",
        male: "8",
      },
      {
        sn: 2,
        icd: "CA22.0",
        name: "Acute exacerbation of (COPD)",
        female: "2",
        male: "10",
      },
      {
        sn: 3,
        icd: "CA23.32",
        name: "Bronchial Asthma",
        female: "15",
        male: "12",
      },
      { sn: 4, icd: "CA40.4", name: "Pneumonia", female: "7", male: "9" },
      {
        sn: 5,
        icd: "CA71.0",
        name: "Aspiration Pneumonia",
        female: "1",
        male: "3",
      },
      { sn: 6, icd: "CB21", name: "Pneumothorax", female: "0", male: "2" },
      { sn: 7, icd: "MD22", name: "Hemoptysis", female: "4", male: "4" },
      {
        sn: 8,
        icd: "BB00.0",
        name: "Acute Pulmonary Embolism",
        female: "1",
        male: "0",
      },
      {
        sn: 9,
        icd: "NF04",
        name: "Acute Mountain Sickness",
        female: "0",
        male: "1",
      },
      {
        sn: 10,
        icd: "CAB1.1",
        name: "High Altitude Pulmonary Edema (HAPE)",
        female: "0",
        male: "0",
      },
      {
        sn: 11,
        icd: "CCB01.0",
        name: "High Altitude Cerebral Edema (HACE)",
        female: "0",
        male: "0",
      },
      {
        sn: 12,
        icd: "CBA1.0",
        name: "Acute Respiratory Failure",
        female: "0",
        male: "0",
      },
      {
        sn: 13,
        icd: "CB00",
        name: "Acute Respiratory Distress Syndrome",
        female: "0",
        male: "0",
      },
    ],
  },
  {
    category: "B. Cardiac Emergencies",
    entries: [
      { sn: 14, icd: "MD30", name: "Chest pain", female: "8", male: "5" },
      {
        sn: 15,
        icd: "BA42",
        name: "Acute Coronary Syndrome",
        female: "3",
        male: "9",
      },
      {
        sn: 16,
        icd: "BA41",
        name: "Acute Myocardial Infarction",
        female: "6",
        male: "6",
      },
      {
        sn: 17,
        icd: "BC82",
        name: "Arrhythmias-tachyarrhythmias and bradyarrhythmias",
        female: "2",
        male: "4",
      },
      {
        sn: 18,
        icd: "CB01",
        name: "Acute Pulmonary Edema",
        female: "1",
        male: "3",
      },
      {
        sn: 19,
        icd: "BB23",
        name: "Cardiac Tamponade",
        female: "0",
        male: "1",
      },
      {
        sn: 20,
        icd: "ME60.0",
        name: "Cardiogenic Shock",
        female: "1",
        male: "0",
      },
      {
        sn: 21,
        icd: "BAD3",
        name: "Hypertensive Emergencies",
        female: "4",
        male: "5",
      },
    ],
  },
  {
    category: "C. Neurological Emergencies",
    entries: [
      { sn: 22, icd: "MB20.1", name: "Coma", female: "1", male: "1" },
      { sn: 23, icd: "BA6B", name: "Seizures", female: "5", male: "4" },
      {
        sn: 24,
        icd: "100Z",
        name: "Acute CNS Infections",
        female: "2",
        male: "3",
      },
      {
        sn: 25,
        icd: "BB20",
        name: "Cerebrovascular Accidents",
        female: "7",
        male: "8",
      },
      {
        sn: 26,
        icd: "BC01.0",
        name: "Guillain-Barre Syndrome (GBS)",
        female: "0",
        male: "1",
      },
      {
        sn: 27,
        icd: "BD80",
        name: "Raised Intracranial Pressure",
        female: "2",
        male: "2",
      },
    ],
  },
];

const flattenedData = [];
tableData.forEach((cat, i) => {
  flattenedData.push({
    key: `cat-${i}`,
    categoryRow: true,
    category: cat.category,
  });
  cat.entries.forEach((entry) => {
    flattenedData.push({ key: entry.sn, ...entry, categoryRow: false });
  });
});

const columns = [
  {
    title: "SN",
    dataIndex: "sn",
    key: "sn",
    align: "center",
    width: 70,
    render: (val, record) =>
      record.categoryRow
        ? { children: record.category, props: { colSpan: 5 } }
        : val,
  },
  {
    title: "ICD 11",
    dataIndex: "icd",
    key: "icd",
    width: 120,
    render: (val, record) =>
      record.categoryRow ? { children: "", props: { colSpan: 0 } } : val,
  },
  {
    title: "Name of Disease/Condition",
    dataIndex: "name",
    key: "name",
    render: (val, record) =>
      record.categoryRow ? { children: "", props: { colSpan: 0 } } : val,
  },
  {
    title: "Female",
    dataIndex: "female",
    key: "female",
    align: "center",
    width: 90,
    render: (val, record) =>
      record.categoryRow ? { children: "", props: { colSpan: 0 } } : val,
  },
  {
    title: "Male",
    dataIndex: "male",
    key: "male",
    align: "center",
    width: 90,
    render: (val, record) =>
      record.categoryRow ? { children: "", props: { colSpan: 0 } } : val,
  },
];

const EmergencyTable = () => {
  return (
   <div className="emergency-container">
      <Title className="emergency-title">
        Common Emergency Diseases
      </Title>
      <Table
        bordered
        size="large"
        columns={columns}
        dataSource={flattenedData}
         pagination={{ pageSize: 10 }}
        rowClassName={(record, index) => {
          if (record.categoryRow) return "category-row";
          return index % 2 === 0 ? "zebra-row" : "normal-row";
        }}
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

export default EmergencyTable;

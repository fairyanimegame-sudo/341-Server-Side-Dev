
export interface Equipment {
  id: number;
  name: string;
  assetCode: string;
  category: string;
  pricePerDay: number;
  stock: number;
}

export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R6',
    assetCode: 'CAM001',
    category: 'camera',
    pricePerDay: 500,
    stock: 5,
  },
  {
    id: 2,
    name: 'Sony A7 III',
    assetCode: 'CAM002',
    category: 'camera',
    pricePerDay: 450,
    stock: 0,
  },
  {
    id: 3,
    name: 'MacBook Pro M2',
    assetCode: 'LAP001',
    category: 'laptop',
    pricePerDay: 800,
    stock: 3,
  },
  {
    id: 4,
    name: 'Dell XPS 15',
    assetCode: 'LAP002',
    category: 'laptop',
    pricePerDay: 0,
    stock: 0,
  },
  {
    id: 5,
    name: 'Arduino Sensor Kit',
    assetCode: 'SNS001',
    category: 'sensor',
    pricePerDay: 150,
    stock: 10,
  },
  {
    id: 6,
    name: 'Temperature Sensor',
    assetCode: 'SNS002',
    category: 'sensor',
    pricePerDay: 100,
    stock: 0,
  },
  {
    id: 7,
    name: 'Epson Projector',
    assetCode: 'PROJ001',
    category: 'projector',
    pricePerDay: 350,
    stock: 4,
  },
  {
    id: 8,
    name: 'BenQ Projector',
    assetCode: 'PROJ002',
    category: 'projector',
    pricePerDay: 0,
    stock: 0,
  },
  {
    id: 9,
    name: 'Nikon Z6',
    assetCode: 'CAM003',
    category: 'camera',
    pricePerDay: 550,
    stock: 2,
  },
  {
    id: 10,
    name: 'Lenovo ThinkPad',
    assetCode: 'LAP003',
    category: 'laptop',
    pricePerDay: 400,
    stock: 0,
  },
];

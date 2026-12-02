import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  LayoutDashboard, Warehouse, ShoppingCart, Truck, Building2,
  ClipboardCheck, FileBarChart, QrCode, Settings, Search, Bell,
  ChevronRight, Plus, CheckCircle2, AlertTriangle, XCircle,
  Download, Printer, RefreshCw, ArrowUpRight, ArrowDownRight,
  Package, IndianRupee, Clock, Users, ShieldCheck, Eye, Edit3,
  Trash2, ExternalLink, Play, Check, Info, Menu, X, Filter,
  ChevronDown, ArrowRight, RotateCcw, Sparkles, UtensilsCrossed
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';

// ============================================================================
// 1. CONSTANTS, TYPES & REALISTIC HOSPITALITY SEED DATA
// ============================================================================

const TODAY = '2026-12-02';
const YESTERDAY = '2026-12-01';

const BRANCHES = [
  { id: 'hotel-1', name: 'Hotel 1 — Central Pune', shortName: 'Hotel 1 (Central)', manager: 'Rajesh Kulkarni', address: 'JM Road, Shivajinagar, Pune', phone: '+91 98220 11001' },
  { id: 'hotel-2', name: 'Hotel 2 — Hinjewadi', shortName: 'Hotel 2 (Hinjewadi)', manager: 'Sneha Deshmukh', address: 'Phase 1 IT Park, Hinjewadi, Pune', phone: '+91 98220 11002' },
  { id: 'hotel-3', name: 'Hotel 3 — Baner', shortName: 'Hotel 3 (Baner)', manager: 'Vikram Joshi', address: 'Baner High Street, Pune', phone: '+91 98220 11003' },
  { id: 'hotel-4', name: 'Hotel 4 — Kharadi', shortName: 'Hotel 4 (Kharadi)', manager: 'Priya Nair', address: 'EON Free Zone Rd, Kharadi, Pune', phone: '+91 98220 11004' },
  { id: 'hotel-5', name: 'Hotel 5 — Wakad', shortName: 'Hotel 5 (Wakad)', manager: 'Amitabh Patil', address: 'Datta Mandir Rd, Wakad, Pune', phone: '+91 98220 11005' },
];

const SUPPLIERS = [
  'Pune Wholesale Traders',
  'Sahyadri Agro & Grains',
  'Gokul Dairy & Fresh',
  'Deccan Spices & Oils',
  'Metro Hospitality Supplies'
];

const INITIAL_ITEMS = [
  { id: 'ITM-001', code: 'GRN-101', name: 'Basmati Rice (Royal)', category: 'Grains & Pulses', unit: 'kg', godownStock: 480.000, minStock: 150, unitCost: 68 },
  { id: 'ITM-002', code: 'GRN-102', name: 'Wheat Flour (Chakki Atta)', category: 'Grains & Pulses', unit: 'kg', godownStock: 350.000, minStock: 120, unitCost: 38 },
  { id: 'ITM-003', code: 'GRN-103', name: 'Toor Dal (Unpolished)', category: 'Grains & Pulses', unit: 'kg', godownStock: 185.500, minStock: 60, unitCost: 135 },
  { id: 'ITM-004', code: 'GRN-104', name: 'Sugar (Fine Crystal)', category: 'Grains & Pulses', unit: 'kg', godownStock: 240.000, minStock: 80, unitCost: 42 },
  { id: 'ITM-005', code: 'GRN-105', name: 'Chickpeas (Kabuli Chana)', category: 'Grains & Pulses', unit: 'kg', godownStock: 95.000, minStock: 40, unitCost: 110 },
  { id: 'ITM-006', code: 'OIL-201', name: 'Refined Sunflower Oil', category: 'Oils & Ghee', unit: 'litres', godownStock: 210.000, minStock: 100, unitCost: 128 },
  { id: 'ITM-007', code: 'OIL-202', name: 'Pure Cow Ghee', category: 'Oils & Ghee', unit: 'litres', godownStock: 42.500, minStock: 50, unitCost: 560 }, // Low stock
  { id: 'ITM-008', code: 'DRY-301', name: 'Full Cream Milk', category: 'Dairy', unit: 'litres', godownStock: 160.000, minStock: 80, unitCost: 64 },
  { id: 'ITM-009', code: 'DRY-302', name: 'Fresh Malai Paneer', category: 'Dairy', unit: 'kg', godownStock: 38.000, minStock: 45, unitCost: 340 }, // Low stock
  { id: 'ITM-010', code: 'DRY-303', name: 'Table Butter (500g)', category: 'Dairy', unit: 'packets', godownStock: 90.000, minStock: 30, unitCost: 265 },
  { id: 'ITM-011', code: 'DRY-304', name: 'Fresh Curd / Dahi', category: 'Dairy', unit: 'kg', godownStock: 75.000, minStock: 30, unitCost: 72 },
  { id: 'ITM-012', code: 'VEG-401', name: 'Red Onions (Nashik)', category: 'Fresh Produce', unit: 'kg', godownStock: 310.000, minStock: 100, unitCost: 32 },
  { id: 'ITM-013', code: 'VEG-402', name: 'Potatoes (Indore)', category: 'Fresh Produce', unit: 'kg', godownStock: 290.000, minStock: 100, unitCost: 26 },
  { id: 'ITM-014', code: 'VEG-403', name: 'Hybrid Tomatoes', category: 'Fresh Produce', unit: 'kg', godownStock: 115.000, minStock: 50, unitCost: 35 },
  { id: 'ITM-015', code: 'VEG-404', name: 'Ginger-Garlic Paste', category: 'Fresh Produce', unit: 'kg', godownStock: 48.000, minStock: 20, unitCost: 145 },
  { id: 'ITM-016', code: 'SPC-501', name: 'Kashmiri Chilli Powder', category: 'Spices & Masala', unit: 'kg', godownStock: 34.000, minStock: 15, unitCost: 380 },
  { id: 'ITM-017', code: 'SPC-502', name: 'Turmeric Powder (Salem)', category: 'Spices & Masala', unit: 'kg', godownStock: 29.500, minStock: 15, unitCost: 210 },
  { id: 'ITM-018', code: 'SPC-503', name: 'Garam Masala Blend', category: 'Spices & Masala', unit: 'kg', godownStock: 18.000, minStock: 20, unitCost: 520 }, // Low stock
  { id: 'ITM-019', code: 'SPC-504', name: 'Iodized Table Salt', category: 'Spices & Masala', unit: 'kg', godownStock: 140.000, minStock: 40, unitCost: 22 },
  { id: 'ITM-020', code: 'BEV-601', name: 'Assam CTC Tea Powder', category: 'Beverages', unit: 'kg', godownStock: 55.000, minStock: 20, unitCost: 310 },
  { id: 'ITM-021', code: 'BEV-602', name: 'Roasted Coffee Beans', category: 'Beverages', unit: 'kg', godownStock: 24.000, minStock: 10, unitCost: 680 },
  { id: 'ITM-022', code: 'BEV-603', name: 'Packaged Water (1L Case)', category: 'Beverages', unit: 'pieces', godownStock: 420.000, minStock: 150, unitCost: 14 },
  { id: 'ITM-023', code: 'HKP-701', name: 'Facial Tissue Boxes (100s)', category: 'Housekeeping', unit: 'pieces', godownStock: 260.000, minStock: 100, unitCost: 45 },
  { id: 'ITM-024', code: 'HKP-702', name: 'Floor Disinfectant Liquid', category: 'Housekeeping', unit: 'litres', godownStock: 130.000, minStock: 50, unitCost: 95 },
  { id: 'ITM-025', code: 'HKP-703', name: 'Liquid Dishwash Gel', category: 'Housekeeping', unit: 'litres', godownStock: 88.000, minStock: 40, unitCost: 110 },
];

const INITIAL_PURCHASES = [
  { id: 'PUR-2081', date: TODAY, supplier: 'Pune Wholesale Traders', invoiceNo: 'INV-9941', itemId: 'ITM-001', qty: 150, rate: 68, total: 10200, notes: 'Morning grain restock' },
  { id: 'PUR-2080', date: TODAY, supplier: 'Gokul Dairy & Fresh', invoiceNo: 'GD-4412', itemId: 'ITM-008', qty: 80, rate: 64, total: 5120, notes: 'Daily fresh milk lot' },
  { id: 'PUR-2079', date: YESTERDAY, supplier: 'Deccan Spices & Oils', invoiceNo: 'DSO-882', itemId: 'ITM-006', qty: 120, rate: 128, total: 15360, notes: '15L tins x 8' },
  { id: 'PUR-2078', date: '2026-11-30', supplier: 'Sahyadri Agro & Grains', invoiceNo: 'SAG-310', itemId: 'ITM-012', qty: 200, rate: 32, total: 6400, notes: 'Grade A Nashik onions' },
  { id: 'PUR-2077', date: '2026-11-29', supplier: 'Metro Hospitality Supplies', invoiceNo: 'MHS-7120', itemId: 'ITM-023', qty: 200, rate: 45, total: 9000, notes: 'Guest room & dining tissues' },
  { id: 'PUR-2076', date: '2026-11-28', supplier: 'Gokul Dairy & Fresh', invoiceNo: 'GD-4389', itemId: 'ITM-009', qty: 50, rate: 340, total: 17000, notes: 'Vacuum packed paneer' },
  { id: 'PUR-2075', date: '2026-11-27', supplier: 'Pune Wholesale Traders', invoiceNo: 'INV-9890', itemId: 'ITM-002', qty: 250, rate: 38, total: 9500, notes: 'Weekly flour supply' },
];

const INITIAL_DISPATCHES = [
  {
    id: 'DSP-1041',
    date: TODAY,
    branchId: 'hotel-1',
    status: 'Received',
    dispatchedBy: 'Suresh Menon (Godown)',
    receivedBy: 'Rajesh Kulkarni',
    notes: 'Morning kitchen supply van #1',
    items: [
      { itemId: 'ITM-001', dispatchedQty: 35, receivedQty: 35 },
      { itemId: 'ITM-006', dispatchedQty: 15, receivedQty: 15 },
      { itemId: 'ITM-009', dispatchedQty: 12, receivedQty: 12 },
      { itemId: 'ITM-012', dispatchedQty: 25, receivedQty: 25 },
    ]
  },
  {
    id: 'DSP-1042',
    date: TODAY,
    branchId: 'hotel-2',
    status: 'Discrepancy',
    dispatchedBy: 'Suresh Menon (Godown)',
    receivedBy: 'Sneha Deshmukh',
    notes: '1 kg transit leakage reported on rice sack',
    items: [
      { itemId: 'ITM-001', dispatchedQty: 30, receivedQty: 29 }, // 1 kg transit shortage
      { itemId: 'ITM-006', dispatchedQty: 12, receivedQty: 12 },
      { itemId: 'ITM-004', dispatchedQty: 10, receivedQty: 10 },
      { itemId: 'ITM-008', dispatchedQty: 20, receivedQty: 20 },
    ]
  },
  {
    id: 'DSP-1043',
    date: TODAY,
    branchId: 'hotel-3',
    status: 'Received',
    dispatchedBy: 'Suresh Menon (Godown)',
    receivedBy: 'Vikram Joshi',
    notes: 'Baner brunch prep restock',
    items: [
      { itemId: 'ITM-001', dispatchedQty: 25, receivedQty: 25 },
      { itemId: 'ITM-009', dispatchedQty: 10, receivedQty: 10 },
      { itemId: 'ITM-020', dispatchedQty: 5, receivedQty: 5 },
    ]
  },
  {
    id: 'DSP-1044',
    date: TODAY,
    branchId: 'hotel-4',
    status: 'Pending Receipt',
    dispatchedBy: 'Suresh Menon (Godown)',
    receivedBy: null,
    notes: 'En route to Kharadi via Nagar Road',
    items: [
      { itemId: 'ITM-001', dispatchedQty: 28, receivedQty: null },
      { itemId: 'ITM-006', dispatchedQty: 14, receivedQty: null },
      { itemId: 'ITM-012', dispatchedQty: 20, receivedQty: null },
      { itemId: 'ITM-023', dispatchedQty: 30, receivedQty: null },
    ]
  },
  {
    id: 'DSP-1045',
    date: TODAY,
    branchId: 'hotel-5',
    status: 'Pending Receipt',
    dispatchedBy: 'Suresh Menon (Godown)',
    receivedBy: null,
    notes: 'Afternoon dispatch to Wakad',
    items: [
      { itemId: 'ITM-002', dispatchedQty: 30, receivedQty: null },
      { itemId: 'ITM-008', dispatchedQty: 25, receivedQty: null },
      { itemId: 'ITM-013', dispatchedQty: 25, receivedQty: null },
    ]
  },
  {
    id: 'DSP-1038',
    date: YESTERDAY,
    branchId: 'hotel-1',
    status: 'Received',
    dispatchedBy: 'Suresh Menon (Godown)',
    receivedBy: 'Rajesh Kulkarni',
    notes: 'Completed yesterday',
    items: [
      { itemId: 'ITM-001', dispatchedQty: 40, receivedQty: 40 },
      { itemId: 'ITM-008', dispatchedQty: 30, receivedQty: 30 },
    ]
  }
];

// Branch stock balances & daily consumption/tally records
// Keyed by `${branchId}_${date}`
const INITIAL_TALLIES = {
  [`hotel-1_${TODAY}`]: {
    branchId: 'hotel-1',
    date: TODAY,
    status: 'Submitted',
    submittedBy: 'Rajesh Kulkarni',
    submittedAt: '2026-12-02 18:45',
    rows: {
      'ITM-001': { opening: 45, received: 35, consumed: 42, wastage: 0, physical: 38, remarks: 'Matched' },
      'ITM-002': { opening: 30, received: 0, consumed: 14, wastage: 0, physical: 16, remarks: 'Matched' },
      'ITM-006': { opening: 22, received: 15, consumed: 18, wastage: 0, physical: 19, remarks: 'Matched' },
      'ITM-008': { opening: 25, received: 0, consumed: 18, wastage: 0.5, physical: 6.5, remarks: '0.5L curdled' },
      'ITM-009': { opening: 8, received: 12, consumed: 14, wastage: 0, physical: 5.5, remarks: 'Trimming loss 0.5kg' },
      'ITM-012': { opening: 35, received: 25, consumed: 32, wastage: 1, physical: 27, remarks: 'Matched' },
      'ITM-020': { opening: 10, received: 0, consumed: 2.5, wastage: 0, physical: 7.5, remarks: 'Matched' },
      'ITM-023': { opening: 60, received: 0, consumed: 18, wastage: 0, physical: 42, remarks: 'Matched' },
    }
  },
  [`hotel-2_${TODAY}`]: {
    branchId: 'hotel-2',
    date: TODAY,
    status: 'Draft',
    submittedBy: null,
    submittedAt: null,
    rows: {
      'ITM-001': { opening: 30, received: 29, consumed: 25, wastage: 0, physical: 31, remarks: '3kg unaccounted kitchen variance' },
      'ITM-002': { opening: 28, received: 0, consumed: 12, wastage: 0, physical: 16, remarks: '' },
      'ITM-004': { opening: 12, received: 10, consumed: 8, wastage: 0, physical: 14, remarks: '' },
      'ITM-006': { opening: 18, received: 12, consumed: 14, wastage: 0, physical: 14.5, remarks: '1.5L fryer spillage not logged' },
      'ITM-008': { opening: 15, received: 20, consumed: 22, wastage: 0, physical: 13, remarks: '' },
      'ITM-009': { opening: 14, received: 0, consumed: 9, wastage: 0, physical: 4.5, remarks: '0.5kg shortage' },
      'ITM-012': { opening: 40, received: 0, consumed: 18, wastage: 1, physical: 21, remarks: '' },
      'ITM-020': { opening: 8, received: 0, consumed: 2, wastage: 0, physical: 6, remarks: '' },
    }
  },
  [`hotel-3_${TODAY}`]: {
    branchId: 'hotel-3',
    date: TODAY,
    status: 'Submitted',
    submittedBy: 'Vikram Joshi',
    submittedAt: '2026-12-02 19:05',
    rows: {
      'ITM-001': { opening: 32, received: 25, consumed: 28, wastage: 0, physical: 29, remarks: 'Matched' },
      'ITM-006': { opening: 20, received: 0, consumed: 9, wastage: 0, physical: 11, remarks: 'Matched' },
      'ITM-009': { opening: 6, received: 10, consumed: 11, wastage: 0, physical: 5, remarks: 'Matched' },
      'ITM-012': { opening: 28, received: 0, consumed: 14, wastage: 0, physical: 14.5, remarks: '0.5kg extra from yesterday bin' },
      'ITM-020': { opening: 5, received: 5, consumed: 3, wastage: 0, physical: 7, remarks: 'Matched' },
    }
  },
  [`hotel-4_${TODAY}`]: {
    branchId: 'hotel-4',
    date: TODAY,
    status: 'Pending',
    submittedBy: null,
    submittedAt: null,
    rows: {
      'ITM-001': { opening: 38, received: 0, consumed: 19, wastage: 0, physical: null, remarks: '' },
      'ITM-006': { opening: 24, received: 0, consumed: 10, wastage: 0, physical: null, remarks: '' },
      'ITM-012': { opening: 30, received: 0, consumed: 15, wastage: 0, physical: null, remarks: '' },
      'ITM-023': { opening: 45, received: 0, consumed: 12, wastage: 0, physical: null, remarks: '' },
    }
  },
  [`hotel-5_${TODAY}`]: {
    branchId: 'hotel-5',
    date: TODAY,
    status: 'Pending',
    submittedBy: null,
    submittedAt: null,
    rows: {
      'ITM-001': { opening: 40, received: 0, consumed: 21, wastage: 0, physical: null, remarks: '' },
      'ITM-002': { opening: 20, received: 0, consumed: 11, wastage: 0, physical: null, remarks: '' },
      'ITM-008': { opening: 12, received: 0, consumed: 9, wastage: 0, physical: null, remarks: '' },
      'ITM-013': { opening: 25, received: 0, consumed: 12, wastage: 0, physical: null, remarks: '' },
    }
  }
};

const INITIAL_MENU_ITEMS = [
  { id: 'MNU-01', name: 'Paneer Tikka Angara', category: 'Starters', price: 340, isVeg: true, available: true, spice: 'Medium', prepTime: '18 mins', desc: 'Chargrilled cottage cheese cubes marinated in hung curd, Kashmiri chilli, and roasted gram flour.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-02', name: 'Murgh Malai Kebab', category: 'Starters', price: 410, isVeg: false, available: true, spice: 'Mild', prepTime: '20 mins', desc: 'Succulent chicken morsels infused with cream cheese, cardamom, and white pepper, roasted in clay tandoor.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-03', name: 'Crispy Corn Salt & Pepper', category: 'Starters', price: 260, isVeg: true, available: true, spice: 'Mild', prepTime: '12 mins', desc: 'Golden fried sweet corn kernels tossed with crushed black pepper, spring onions, and bell peppers.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-04', name: 'Paneer Lababdar', category: 'Main Course', price: 380, isVeg: true, available: true, spice: 'Medium', prepTime: '20 mins', desc: 'Rich, velvety tomato and cashew gravy simmered with grated paneer and aromatic fenugreek leaves.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-05', name: 'Dal Makhani (24-Hr Slow Cooked)', category: 'Main Course', price: 320, isVeg: true, available: true, spice: 'Mild', prepTime: '15 mins', desc: 'Signature black lentils simmered overnight over charcoal with white butter and fresh cream.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-06', name: 'Butter Chicken (Old Delhi Style)', category: 'Main Course', price: 460, isVeg: false, available: true, spice: 'Mild', prepTime: '22 mins', desc: 'Tandoori chicken tikka simmered in a silky, tangy tomato-butter makhani sauce.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-07', name: 'Mutton Rogan Josh', category: 'Main Course', price: 540, isVeg: false, available: false, spice: 'Spicy', prepTime: '25 mins', desc: 'Slow-braised tender lamb in a fragrant Kashmiri gravy colored withalkanet root and fennel.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-08', name: 'Garlic Butter Naan', category: 'Indian Breads', price: 85, isVeg: true, available: true, spice: 'Mild', prepTime: '8 mins', desc: 'Leavened refined flour flatbread topped with minced roasted garlic, cilantro, and melted butter.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-09', name: 'Tandoori Laccha Paratha', category: 'Indian Breads', price: 75, isVeg: true, available: true, spice: 'Mild', prepTime: '8 mins', desc: 'Multi-layered flaky whole wheat bread baked crisp in the clay oven.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-10', name: 'Subz Dum Pukht Biryani', category: 'Rice & Biryani', price: 360, isVeg: true, available: true, spice: 'Medium', prepTime: '22 mins', desc: 'Aged royal Basmati rice layered with seasonal vegetables, saffron milk, and caramelized onions. Served with raita.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-11', name: 'Hyderabadi Chicken Dum Biryani', category: 'Rice & Biryani', price: 440, isVeg: false, available: true, spice: 'Spicy', prepTime: '25 mins', desc: 'Fragrant long-grain Basmati cooked on dum with spice-marinated chicken, mint, and pure cow ghee.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-12', name: 'Saffron Rasmalai (2 Pcs)', category: 'Desserts', price: 180, isVeg: true, available: true, spice: 'Mild', prepTime: '5 mins', desc: 'Soft cottage cheese patties soaked in chilled cardamom and Kesar-infused reduced milk.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-13', name: 'Warm Gulab Jamun with Rabri', category: 'Desserts', price: 195, isVeg: true, available: true, spice: 'Mild', prepTime: '8 mins', desc: 'Golden khoya dumplings steeped in rose-cardamom syrup, served over chilled pistachio rabri.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-14', name: 'Masala Chaas (Spiced Buttermilk)', category: 'Beverages', price: 95, isVeg: true, available: true, spice: 'Mild', prepTime: '5 mins', desc: 'Chilled churned yogurt drink tempered with roasted cumin, ginger, and fresh coriander.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
  { id: 'MNU-15', name: 'Alphonso Mango Lassi', category: 'Beverages', price: 145, isVeg: true, available: true, spice: 'Mild', prepTime: '6 mins', desc: 'Thick creamy yogurt smoothie blended with Ratnagiri Alphonso mango pulp.', branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5'] },
];

const SEVEN_DAY_TREND = [
  { day: '26 Nov', receivedValue: 42500, dispatchedValue: 38200 },
  { day: '27 Nov', receivedValue: 31000, dispatchedValue: 35800 },
  { day: '28 Nov', receivedValue: 48900, dispatchedValue: 41200 },
  { day: '29 Nov', receivedValue: 29500, dispatchedValue: 39600 },
  { day: '30 Nov', receivedValue: 52000, dispatchedValue: 44100 },
  { day: '01 Dec', receivedValue: 36800, dispatchedValue: 42900 },
  { day: '02 Dec', receivedValue: 15320, dispatchedValue: 19850 },
];

// ============================================================================
// 2. UTILITY FUNCTIONS & DETERMINISTIC QR SVG GENERATOR
// ============================================================================

const formatINR = (val) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(val || 0);
};

const formatQty = (val, unit = '') => {
  if (val === null || val === undefined || isNaN(val)) return '—';
  const num = Number(val);
  const formatted = Number.isInteger(num) ? num.toString() : num.toFixed(3).replace(/\.?0+$/, '');
  return unit ? `${formatted} ${unit}` : formatted;
};

// Deterministic scannable-style QR Matrix SVG component (zero external dependency required)
const BranchQRCode = ({ url, size = 180 }) => {
  const modules = 25;
  const grid = useMemo(() => {
    let hash = 2166136261;
    for (let i = 0; i < url.length; i++) {
      hash ^= url.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    const matrix = Array.from({ length: modules }, () => Array(modules).fill(false));

    const drawFinder = (r, c) => {
      for (let i = -1; i <= 7; i++) {
        for (let j = -1; j <= 7; j++) {
          const rr = r + i, cc = c + j;
          if (rr >= 0 && rr < modules && cc >= 0 && cc < modules) {
            if (i === -1 || i === 7 || j === -1 || j === 7) matrix[rr][cc] = false;
            else if (i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4)) matrix[rr][cc] = true;
            else matrix[rr][cc] = false;
          }
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, modules - 7);
    drawFinder(modules - 7, 0);

    for (let r = 0; r < modules; r++) {
      for (let c = 0; c < modules; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= modules - 8;
        const inBottomLeft = r >= modules - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        if (r === 6 || c === 6) {
          matrix[r][c] = (r + c) % 2 === 0;
          continue;
        }
        hash = (hash * 1664525 + 1013904223 + r * 31 + c * 17) >>> 0;
        matrix[r][c] = (hash % 100) < 46;
      }
    }
    return matrix;
  }, [url]);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${modules + 4} ${modules + 4}`} className="bg-white rounded-lg border border-slate-200 p-2 shadow-xs">
      <rect width={modules + 4} height={modules + 4} fill="#FFFFFF" />
      {grid.map((row, r) =>
        row.map((cell, c) =>
          cell ? <rect key={`${r}-${c}`} x={c + 2} y={r + 2} width={1} height={1} fill="#0F172A" /> : null
        )
      )}
    </svg>
  );
};

// ============================================================================
// 3. MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Role State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState('Owner'); // 'Owner' | 'Godown Manager' | 'Branch Manager'
  const [assignedBranchId, setAssignedBranchId] = useState('hotel-2');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');

  // Public QR Menu View State (overrides admin layout when viewing customer menu)
  const [publicMenuBranchId, setPublicMenuBranchId] = useState(null);

  // Core Persistent Application State
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('hcos_items_v1');
      return saved ? JSON.parse(saved) : INITIAL_ITEMS;
    } catch { return INITIAL_ITEMS; }
  });

  const [purchases, setPurchases] = useState(() => {
    try {
      const saved = localStorage.getItem('hcos_purchases_v1');
      return saved ? JSON.parse(saved) : INITIAL_PURCHASES;
    } catch { return INITIAL_PURCHASES; }
  });

  const [dispatches, setDispatches] = useState(() => {
    try {
      const saved = localStorage.getItem('hcos_dispatches_v1');
      return saved ? JSON.parse(saved) : INITIAL_DISPATCHES;
    } catch { return INITIAL_DISPATCHES; }
  });

  const [tallies, setTallies] = useState(() => {
    try {
      const saved = localStorage.getItem('hcos_tallies_v1');
      return saved ? JSON.parse(saved) : INITIAL_TALLIES;
    } catch { return INITIAL_TALLIES; }
  });

  const [menuItems, setMenuItems] = useState(() => {
    try {
      const saved = localStorage.getItem('hcos_menu_v1');
      return saved ? JSON.parse(saved) : INITIAL_MENU_ITEMS;
    } catch { return INITIAL_MENU_ITEMS; }
  });

  const [activityLog, setActivityLog] = useState([
    { id: 1, time: '19:05', text: 'Hotel 3 (Baner) submitted daily stock tally', type: 'success' },
    { id: 2, time: '18:45', text: 'Hotel 1 (Central) completed daily stock tally', type: 'success' },
    { id: 3, time: '16:20', text: 'DSP-1042 flagged 1 kg transit shortage at Hotel 2', type: 'danger' },
    { id: 4, time: '14:15', text: 'DSP-1045 dispatched to Hotel 5 (Wakad)', type: 'info' },
    { id: 5, time: '10:30', text: 'Received 150 kg Basmati Rice from Pune Wholesale Traders', type: 'success' },
    { id: 6, time: '09:15', text: 'Low-stock alert: Pure Cow Ghee below 50 litres minimum', type: 'warning' },
  ]);

  // Toast Notifications
  const [toasts, setToasts] = useState([]);
  const addToast = (title, message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4200);
  };

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('hcos_items_v1', JSON.stringify(items));
      localStorage.setItem('hcos_purchases_v1', JSON.stringify(purchases));
      localStorage.setItem('hcos_dispatches_v1', JSON.stringify(dispatches));
      localStorage.setItem('hcos_tallies_v1', JSON.stringify(tallies));
      localStorage.setItem('hcos_menu_v1', JSON.stringify(menuItems));
    } catch (e) {
      console.error('Storage persistence failed:', e);
    }
  }, [items, purchases, dispatches, tallies, menuItems]);

  // Check URL hash on load for direct QR menu link simulation (e.g. #/menu/hotel-2)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/menu/')) {
        const bId = hash.replace('#/menu/', '');
        if (BRANCHES.some(b => b.id === bId)) {
          setPublicMenuBranchId(bId);
        }
      } else {
        setPublicMenuBranchId(null);
      }
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openCustomerMenu = (branchId) => {
    window.location.hash = `#/menu/${branchId}`;
    setPublicMenuBranchId(branchId);
  };

  const closeCustomerMenu = () => {
    window.location.hash = '';
    setPublicMenuBranchId(null);
  };

  // Reset all demo data
  const resetDemoData = () => {
    setItems(INITIAL_ITEMS);
    setPurchases(INITIAL_PURCHASES);
    setDispatches(INITIAL_DISPATCHES);
    setTallies(INITIAL_TALLIES);
    setMenuItems(INITIAL_MENU_ITEMS);
    localStorage.removeItem('hcos_items_v1');
    localStorage.removeItem('hcos_purchases_v1');
    localStorage.removeItem('hcos_dispatches_v1');
    localStorage.removeItem('hcos_tallies_v1');
    localStorage.removeItem('hcos_menu_v1');
    addToast('Demo Reset Complete', 'All stock balances, dispatches, and tallies restored to initial state.', 'info');
  };

  // Helper to get item by ID
  const getItem = (id) => items.find(i => i.id === id);

  // ============================================================================
  // 4. CORE BUSINESS LOGIC HANDLERS
  // ============================================================================

  // Record a new supplier purchase -> increases godown stock
  const handleRecordPurchase = (purchaseData) => {
    const item = getItem(purchaseData.itemId);
    if (!item) return;
    const qty = parseFloat(purchaseData.qty);
    const rate = parseFloat(purchaseData.rate);
    const newPurchase = {
      id: `PUR-${2082 + purchases.length}`,
      date: purchaseData.date || TODAY,
      supplier: purchaseData.supplier,
      invoiceNo: purchaseData.invoiceNo,
      itemId: purchaseData.itemId,
      qty,
      rate,
      total: qty * rate,
      notes: purchaseData.notes || ''
    };

    setPurchases(prev => [newPurchase, ...prev]);
    setItems(prev => prev.map(i => i.id === purchaseData.itemId ? { ...i, godownStock: Number((i.godownStock + qty).toFixed(3)) } : i));
    setActivityLog(prev => [{
      id: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `Purchased ${formatQty(qty, item.unit)} ${item.name} from ${purchaseData.supplier}`,
      type: 'success'
    }, ...prev]);
    addToast('Purchase Recorded', `Added ${formatQty(qty, item.unit)} of ${item.name} to central godown.`);
  };

  // Create new stock dispatch -> decreases godown stock immediately, sets Pending Receipt
  const handleCreateDispatch = (dispatchData) => {
    const newId = `DSP-${1046 + dispatches.length}`;
    const newDispatch = {
      id: newId,
      date: dispatchData.date || TODAY,
      branchId: dispatchData.branchId,
      status: 'Pending Receipt',
      dispatchedBy: dispatchData.dispatchedBy || 'Suresh Menon (Godown)',
      receivedBy: null,
      notes: dispatchData.notes || '',
      items: dispatchData.items.map(line => ({
        itemId: line.itemId,
        dispatchedQty: parseFloat(line.qty),
        receivedQty: null
      }))
    };

    // Deduct from central godown
    setItems(prev => prev.map(item => {
      const line = newDispatch.items.find(l => l.itemId === item.id);
      if (!line) return item;
      return { ...item, godownStock: Math.max(0, Number((item.godownStock - line.dispatchedQty).toFixed(3))) };
    }));

    setDispatches(prev => [newDispatch, ...prev]);
    const branch = BRANCHES.find(b => b.id === dispatchData.branchId);
    setActivityLog(prev => [{
      id: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `Dispatched ${newId} (${newDispatch.items.length} items) to ${branch?.shortName}`,
      type: 'info'
    }, ...prev]);
    addToast('Dispatch Confirmed', `${newId} created and godown balances updated.`);
    return newId;
  };

  // Branch confirms receipt of dispatch -> credits branch tally receivedQty & flags transit discrepancies
  const handleConfirmReceipt = (dispatchId, receivedLines, receiverName) => {
    const target = dispatches.find(d => d.id === dispatchId);
    if (!target || target.status !== 'Pending Receipt') return;

    let hasDiscrepancy = false;
    const updatedItems = target.items.map(line => {
      const rec = receivedLines.find(r => r.itemId === line.itemId);
      const rQty = rec ? parseFloat(rec.receivedQty) : line.dispatchedQty;
      if (Math.abs(rQty - line.dispatchedQty) > 0.0001) {
        hasDiscrepancy = true;
      }
      return { ...line, receivedQty: rQty };
    });

    const newStatus = hasDiscrepancy ? 'Discrepancy' : 'Received';

    setDispatches(prev => prev.map(d => d.id === dispatchId ? {
      ...d,
      status: newStatus,
      receivedBy: receiverName || 'Branch Manager',
      items: updatedItems
    } : d));

    // Credit received quantities into that branch's daily tally for the dispatch date
    const tallyKey = `${target.branchId}_${target.date}`;
    setTallies(prev => {
      const existing = prev[tallyKey] || {
        branchId: target.branchId,
        date: target.date,
        status: 'Pending',
        submittedBy: null,
        submittedAt: null,
        rows: {}
      };
      const updatedRows = { ...existing.rows };
      updatedItems.forEach(line => {
        const cur = updatedRows[line.itemId] || { opening: 0, received: 0, consumed: 0, wastage: 0, physical: null, remarks: '' };
        updatedRows[line.itemId] = {
          ...cur,
          received: Number(((cur.received || 0) + line.receivedQty).toFixed(3))
        };
      });
      return {
        ...prev,
        [tallyKey]: { ...existing, rows: updatedRows }
      };
    });

    const branch = BRANCHES.find(b => b.id === target.branchId);
    setActivityLog(prev => [{
      id: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `${branch?.shortName} confirmed ${dispatchId} (${newStatus})`,
      type: hasDiscrepancy ? 'danger' : 'success'
    }, ...prev]);

    addToast(
      hasDiscrepancy ? 'Receipt Confirmed with Discrepancy' : 'Stock Receipt Confirmed',
      hasDiscrepancy ? `${dispatchId} flagged for transit quantity variance.` : `${dispatchId} stock added to ${branch?.shortName} inventory.`,
      hasDiscrepancy ? 'warning' : 'success'
    );
  };

  // ============================================================================
  // 5. DERIVED DASHBOARD METRICS (SINGLE SOURCE OF TRUTH)
  // ============================================================================

  const dashboardMetrics = useMemo(() => {
    const totalGodownValue = items.reduce((sum, i) => sum + (i.godownStock * i.unitCost), 0);
    const totalGodownSKUs = items.length;
    const lowStockItems = items.filter(i => i.godownStock <= i.minStock);

    const todaysDispatches = dispatches.filter(d => d.date === TODAY);
    const pendingReceipts = dispatches.filter(d => d.status === 'Pending Receipt');

    // Calculate monetary value of stock distributed today
    let todayDistributedValue = 0;
    todaysDispatches.forEach(d => {
      d.items.forEach(line => {
        const itm = items.find(i => i.id === line.itemId);
        if (itm) todayDistributedValue += line.dispatchedQty * itm.unitCost;
      });
    });

    // Branch-level daily summary for TODAY
    const branchSummaries = BRANCHES.map(branch => {
      const tally = tallies[`${branch.id}_${TODAY}`];
      let receivedVal = 0;
      let consumedVal = 0;
      let expectedClosingVal = 0;
      let physicalClosingVal = 0;
      let discrepancyVal = 0;
      let mismatchCount = 0;
      let hasPhysicalCounts = false;

      if (tally && tally.rows) {
        Object.entries(tally.rows).forEach(([itemId, row]) => {
          const itm = items.find(i => i.id === itemId);
          const cost = itm ? itm.unitCost : 0;
          const expected = (row.opening || 0) + (row.received || 0) - (row.consumed || 0) - (row.wastage || 0);
          receivedVal += (row.received || 0) * cost;
          consumedVal += (row.consumed || 0) * cost;
          expectedClosingVal += expected * cost;

          if (row.physical !== null && row.physical !== undefined && row.physical !== '') {
            hasPhysicalCounts = true;
            const phys = Number(row.physical);
            physicalClosingVal += phys * cost;
            const diff = phys - expected;
            discrepancyVal += diff * cost;
            if (Math.abs(diff) > 0.001) mismatchCount++;
          }
        });
      }

      return {
        branch,
        tallyStatus: tally?.status || 'Pending',
        receivedVal,
        consumedVal,
        expectedClosingVal,
        physicalClosingVal: hasPhysicalCounts ? physicalClosingVal : null,
        discrepancyVal: hasPhysicalCounts ? discrepancyVal : 0,
        mismatchCount
      };
    });

    const totalDiscrepancyItems = branchSummaries.reduce((sum, b) => sum + b.mismatchCount, 0);
    const branchesPendingTally = branchSummaries.filter(b => b.tallyStatus !== 'Submitted').length;

    return {
      totalGodownValue,
      totalGodownSKUs,
      lowStockItems,
      todaysDispatchesCount: todaysDispatches.length,
      todayDistributedValue,
      pendingReceiptsCount: pendingReceipts.length,
      totalDiscrepancyItems,
      branchesPendingTally,
      branchSummaries
    };
  }, [items, dispatches, tallies]);

  // ============================================================================
  // 6. CUSTOMER-FACING QR DIGITAL MENU (IF ACTIVE)
  // ============================================================================

  if (publicMenuBranchId) {
    const branch = BRANCHES.find(b => b.id === publicMenuBranchId) || BRANCHES[0];
    return (
      <CustomerQRMenuView
        branch={branch}
        menuItems={menuItems.filter(m => m.branches.includes(branch.id))}
        onBackToAdmin={closeCustomerMenu}
        onSwitchBranch={(id) => openCustomerMenu(id)}
      />
    );
  }

  // ============================================================================
  // 7. ROLE-BASED NAVIGATION ITEMS
  // ============================================================================

  const navItems = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard, roles: ['Owner', 'Godown Manager', 'Branch Manager'] },
    { id: 'godown', label: 'Godown Inventory', icon: Warehouse, roles: ['Owner', 'Godown Manager'] },
    { id: 'purchases', label: 'Stock Purchases', icon: ShoppingCart, roles: ['Owner', 'Godown Manager'] },
    { id: 'dispatch', label: 'Stock Dispatch', icon: Truck, roles: ['Owner', 'Godown Manager', 'Branch Manager'] },
    { id: 'branch-inv', label: 'Branch Inventory', icon: Building2, roles: ['Owner', 'Branch Manager'] },
    { id: 'tally', label: 'Daily Stock Tally', icon: ClipboardCheck, roles: ['Owner', 'Branch Manager'], badge: 'Core' },
    { id: 'reports', label: 'Reports & Analytics', icon: FileBarChart, roles: ['Owner', 'Godown Manager', 'Branch Manager'] },
    { id: 'qr-menu', label: 'QR Menu Management', icon: QrCode, roles: ['Owner'] },
    { id: 'walkthrough', label: 'See How It Works', icon: Play, roles: ['Owner', 'Godown Manager', 'Branch Manager'], highlight: true },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['Owner', 'Godown Manager', 'Branch Manager'] },
  ];

  const visibleNavItems = navItems.filter(item => item.roles.includes(role));

  // If role switch makes current tab unavailable, fallback to dashboard
  const currentNav = visibleNavItems.find(n => n.id === activeTab) || visibleNavItems[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex font-sans antialiased">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#111827] text-slate-300 border-r border-slate-800 z-30">
        {/* Product Logo */}
        <div className="h-16 flex items-center gap-3 px-5 border-b border-slate-800/90">
          <div className="w-9 h-9 rounded-lg bg-[#2563EB] flex items-center justify-center text-white font-bold shadow-sm">
            <Warehouse className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-white font-semibold tracking-tight text-base leading-tight">HotelChain OS</div>
            <div className="text-[11px] text-slate-400 truncate">Inventory & Restaurant Mgmt</div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {visibleNavItems.map(item => {
            const Icon = item.icon;
            const isActive = currentNav.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-xs'
                    : item.highlight
                    ? 'text-blue-300 bg-blue-950/40 hover:bg-blue-900/50 border border-blue-800/40 mt-3'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.badge && (
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                    isActive ? 'bg-blue-500 text-white' : 'bg-slate-800 text-blue-400'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Demo Environment Info */}
        <div className="p-4 border-t border-slate-800/90 bg-slate-900/60">
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Demo Environment
            </span>
            <span className="text-[11px] text-slate-500">v2.4</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Central Pune Warehouse + 5 Hotel Branches. Changes persist locally.
          </p>
        </div>
      </aside>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-[#111827] text-slate-300 flex flex-col h-full z-10">
            <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#2563EB] flex items-center justify-center text-white">
                  <Warehouse className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">HotelChain OS</div>
                  <div className="text-[10px] text-slate-400">Demo Environment</div>
                </div>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {visibleNavItems.map(item => {
                const Icon = item.icon;
                const isActive = currentNav.id === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium ${
                      isActive ? 'bg-[#2563EB] text-white' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 h-16 bg-white/95 backdrop-blur-xs border-b border-[#E2E8F0] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2.5">
                <h1 className="text-base sm:text-lg font-semibold text-[#0F172A] truncate">
                  {currentNav.label}
                </h1>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                  Demo Environment
                </span>
              </div>
              <p className="text-xs text-[#64748B] hidden sm:block">
                Wednesday, 02 Dec 2026 • Central Pune Godown Network
              </p>
            </div>
          </div>

          {/* Right Header Controls: Search, Role Switcher, Alerts */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Quick Search */}
            <div className="hidden md:flex items-center relative w-56">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => {
                  setGlobalSearch(e.target.value);
                  if (e.target.value && activeTab === 'dashboard') setActiveTab('godown');
                }}
                placeholder="Search SKU or item..."
                className="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
              />
            </div>

            {/* Demo Role Switcher */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-[#E2E8F0] rounded-lg px-2.5 py-1">
              <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                aria-label="Switch Demo Role"
                className="text-xs sm:text-sm font-medium bg-transparent text-[#0F172A] focus:outline-none cursor-pointer"
              >
                <option value="Owner">Role: Owner / Admin</option>
                <option value="Godown Manager">Role: Godown Manager</option>
                <option value="Branch Manager">Role: Branch Manager</option>
              </select>
            </div>

            {/* Assigned Branch Selector when in Branch Manager Role */}
            {role === 'Branch Manager' && (
              <select
                value={assignedBranchId}
                onChange={(e) => setAssignedBranchId(e.target.value)}
                aria-label="Assigned Branch"
                className="hidden sm:block text-xs font-medium bg-blue-50 text-[#2563EB] border border-blue-200 rounded-lg px-2.5 py-1.5 focus:outline-none"
              >
                {BRANCHES.map(b => (
                  <option key={b.id} value={b.id}>{b.shortName}</option>
                ))}
              </select>
            )}

            {/* Notifications Indicator */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className="relative p-2 rounded-lg text-slate-600 hover:bg-slate-100 border border-transparent hover:border-slate-200"
              title="View Alerts"
            >
              <Bell className="w-4 h-4" />
              {(dashboardMetrics.lowStockItems.length + dashboardMetrics.pendingReceiptsCount) > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#DC2626]" />
              )}
            </button>
          </div>
        </header>

        {/* Main Workspace Container */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto">
          {currentNav.id === 'dashboard' && (
            <OverviewDashboard
              metrics={dashboardMetrics}
              items={items}
              dispatches={dispatches}
              activityLog={activityLog}
              onNavigate={setActiveTab}
            />
          )}

          {currentNav.id === 'godown' && (
            <GodownInventoryPage
              items={items}
              setItems={setItems}
              purchases={purchases}
              dispatches={dispatches}
              globalSearch={globalSearch}
              setGlobalSearch={setGlobalSearch}
              addToast={addToast}
            />
          )}

          {currentNav.id === 'purchases' && (
            <StockPurchasesPage
              items={items}
              purchases={purchases}
              onRecordPurchase={handleRecordPurchase}
              addToast={addToast}
            />
          )}

          {currentNav.id === 'dispatch' && (
            <StockDispatchPage
              items={items}
              dispatches={dispatches}
              onCreateDispatch={handleCreateDispatch}
              onConfirmReceipt={handleConfirmReceipt}
              role={role}
              assignedBranchId={assignedBranchId}
              addToast={addToast}
            />
          )}

          {currentNav.id === 'branch-inv' && (
            <BranchInventoryPage
              items={items}
              tallies={tallies}
              dispatches={dispatches}
              role={role}
              assignedBranchId={assignedBranchId}
              setAssignedBranchId={setAssignedBranchId}
              onNavigateTally={() => setActiveTab('tally')}
            />
          )}

          {currentNav.id === 'tally' && (
            <DailyStockTallyPage
              items={items}
              tallies={tallies}
              setTallies={setTallies}
              role={role}
              assignedBranchId={assignedBranchId}
              setAssignedBranchId={setAssignedBranchId}
              addToast={addToast}
              setActivityLog={setActivityLog}
            />
          )}

          {currentNav.id === 'reports' && (
            <ReportsAnalyticsPage
              items={items}
              purchases={purchases}
              dispatches={dispatches}
              tallies={tallies}
              metrics={dashboardMetrics}
              role={role}
              assignedBranchId={assignedBranchId}
              addToast={addToast}
            />
          )}

          {currentNav.id === 'qr-menu' && (
            <QRMenuManagementPage
              menuItems={menuItems}
              setMenuItems={setMenuItems}
              onPreviewCustomerMenu={openCustomerMenu}
              addToast={addToast}
            />
          )}

          {currentNav.id === 'walkthrough' && (
            <GuidedWalkthroughPage
              items={items}
              dispatches={dispatches}
              tallies={tallies}
              onNavigate={setActiveTab}
              setRole={setRole}
              setAssignedBranchId={setAssignedBranchId}
              onRecordPurchase={handleRecordPurchase}
              onCreateDispatch={handleCreateDispatch}
              onConfirmReceipt={handleConfirmReceipt}
              setTallies={setTallies}
              onOpenCustomerMenu={openCustomerMenu}
              onResetDemo={resetDemoData}
              addToast={addToast}
            />
          )}

          {currentNav.id === 'settings' && (
            <SettingsPage
              role={role}
              setRole={setRole}
              assignedBranchId={assignedBranchId}
              setAssignedBranchId={setAssignedBranchId}
              onResetDemo={resetDemoData}
            />
          )}
        </main>
      </div>

      {/* Toast Notification Stack */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`pointer-events-auto bg-white border rounded-xl p-3.5 shadow-lg flex items-start gap-3 transition-all ${
              t.type === 'danger' ? 'border-red-200' : t.type === 'warning' ? 'border-amber-200' : 'border-slate-200'
            }`}
          >
            {t.type === 'danger' ? (
              <XCircle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
            ) : t.type === 'warning' ? (
              <AlertTriangle className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
            )}
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-[#0F172A]">{t.title}</div>
              <div className="text-xs text-[#64748B] mt-0.5">{t.message}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 8. OVERVIEW DASHBOARD PAGE
// ============================================================================

function OverviewDashboard({ metrics, items, dispatches, activityLog, onNavigate }) {
  const [selectedChartItemId, setSelectedChartItemId] = useState('ITM-001');

  // Chart data comparing stock dispatched today across 5 branches (by value or specific item qty)
  const branchDistributionData = useMemo(() => {
    return BRANCHES.map(b => {
      const branchDispatches = dispatches.filter(d => d.date === TODAY && d.branchId === b.id);
      let totalValue = 0;
      let itemQty = 0;
      branchDispatches.forEach(d => {
        d.items.forEach(line => {
          const itm = items.find(i => i.id === line.itemId);
          if (itm) totalValue += line.dispatchedQty * itm.unitCost;
          if (line.itemId === selectedChartItemId) itemQty += line.dispatchedQty;
        });
      });
      return {
        name: b.shortName.replace('Hotel ', 'H'),
        fullName: b.name,
        valueINR: Math.round(totalValue),
        itemQty: Number(itemQty.toFixed(2))
      };
    });
  }, [dispatches, items, selectedChartItemId]);

  const selectedChartItem = items.find(i => i.id === selectedChartItemId) || items[0];

  // Highest discrepancy branch
  const highestDiscrepancyBranch = useMemo(() => {
    const sorted = [...metrics.branchSummaries]
      .filter(b => b.mismatchCount > 0)
      .sort((a, b) => Math.abs(b.discrepancyVal) - Math.abs(a.discrepancyVal));
    return sorted[0] || null;
  }, [metrics]);

  const kpiCards = [
    {
      label: 'Total Godown Stock Value',
      value: formatINR(metrics.totalGodownValue),
      sub: `${metrics.totalGodownSKUs} active SKUs tracked`,
      icon: IndianRupee,
      color: 'text-[#2563EB] bg-blue-50',
      action: () => onNavigate('godown')
    },
    {
      label: "Today's Dispatches",
      value: `${metrics.todaysDispatchesCount} Vans`,
      sub: `${formatINR(metrics.todayDistributedValue)} value sent`,
      icon: Truck,
      color: 'text-indigo-600 bg-indigo-50',
      action: () => onNavigate('dispatch')
    },
    {
      label: 'Pending Branch Receipts',
      value: metrics.pendingReceiptsCount,
      sub: metrics.pendingReceiptsCount > 0 ? 'Awaiting hotel confirmation' : 'All dispatches confirmed',
      icon: Clock,
      color: metrics.pendingReceiptsCount > 0 ? 'text-[#F59E0B] bg-amber-50' : 'text-[#16A34A] bg-emerald-50',
      action: () => onNavigate('dispatch')
    },
    {
      label: "Today's Stock Discrepancies",
      value: `${metrics.totalDiscrepancyItems} Items`,
      sub: highestDiscrepancyBranch ? `Highest: ${highestDiscrepancyBranch.branch.shortName}` : 'No variances reported',
      icon: AlertTriangle,
      color: metrics.totalDiscrepancyItems > 0 ? 'text-[#DC2626] bg-red-50' : 'text-[#16A34A] bg-emerald-50',
      action: () => onNavigate('tally')
    },
    {
      label: 'Branches Pending Daily Tally',
      value: `${metrics.branchesPendingTally} / 5`,
      sub: 'End-of-day physical counts',
      icon: ClipboardCheck,
      color: metrics.branchesPendingTally > 0 ? 'text-[#F59E0B] bg-amber-50' : 'text-[#16A34A] bg-emerald-50',
      action: () => onNavigate('tally')
    },
    {
      label: 'Low-Stock Items (Godown)',
      value: metrics.lowStockItems.length,
      sub: 'Below minimum reorder level',
      icon: Package,
      color: metrics.lowStockItems.length > 0 ? 'text-[#DC2626] bg-red-50' : 'text-[#16A34A] bg-emerald-50',
      action: () => onNavigate('godown')
    },
  ];

  return (
    <div className="space-y-6">
      {/* Quick Guided Demo Banner */}
      <div className="bg-white border border-blue-200/80 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-start sm:items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0">
            <Play className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-semibold text-[#0F172A]">Interactive Sales Presentation Walkthrough</div>
            <p className="text-xs text-[#64748B]">
              Step through receiving 100 kg rice, dispatching to Hotel 2, logging branch consumption, detecting shortages & opening the live QR menu.
            </p>
          </div>
        </div>
        <button
          onClick={() => onNavigate('walkthrough')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-medium transition-colors shrink-0"
        >
          <span>See How It Works</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {kpiCards.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <button
              key={idx}
              onClick={kpi.action}
              className="text-left bg-white border border-[#E2E8F0] hover:border-slate-300 rounded-xl p-5 shadow-2xs transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-[#64748B] uppercase tracking-wider">{kpi.label}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#0F172A] tracking-tight">{kpi.value}</div>
              <div className="mt-1 flex items-center justify-between text-xs text-[#64748B]">
                <span>{kpi.sub}</span>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* A. Daily Stock Distribution Chart */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-sm font-semibold text-[#0F172A]">Today's Stock Distribution by Branch</h2>
              <p className="text-xs text-[#64748B]">Monetary value (₹) & single-item quantity dispatched</p>
            </div>
            <select
              value={selectedChartItemId}
              onChange={(e) => setSelectedChartItemId(e.target.value)}
              className="text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 bg-slate-50 text-[#0F172A] focus:outline-none"
            >
              {items.slice(0, 12).map(i => (
                <option key={i.id} value={i.id}>Filter Qty: {i.name} ({i.unit})</option>
              ))}
            </select>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchDistributionData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v}`} />
                <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#16A34A' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v}${selectedChartItem.unit}`} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                  formatter={(val, name) => name === 'valueINR' ? [formatINR(val), 'Total Value'] : [`${val} ${selectedChartItem.unit}`, selectedChartItem.name]}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar yAxisId="left" dataKey="valueINR" name="Total Value (₹)" fill="#2563EB" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="itemQty" name={`${selectedChartItem.name} (${selectedChartItem.unit})`} fill="#16A34A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* B. 7-Day Stock Movement Trend */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-[#0F172A]">7-Day Godown Movement Trend (₹ Value)</h2>
            <p className="text-xs text-[#64748B]">Supplier purchases received vs. branch dispatches sent</p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={SEVEN_DAY_TREND} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#64748B' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '12px' }}
                  formatter={(val) => formatINR(val)}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="receivedValue" name="Purchases Received (₹)" stroke="#16A34A" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="dispatchedValue" name="Dispatched to Hotels (₹)" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* C. Branch Performance & Reconciliation Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#0F172A]">Branch Stock & Reconciliation Summary (Today — 02 Dec 2026)</h2>
            <p className="text-xs text-[#64748B]">Cross-item totals aggregated in INR (₹) to preserve measurement unit integrity</p>
          </div>
          <button
            onClick={() => onNavigate('tally')}
            className="text-xs font-medium text-[#2563EB] hover:underline flex items-center gap-1"
          >
            Open Daily Stock Tally <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-3 px-4">Branch Name</th>
                <th className="py-3 px-4 text-right">Received Today</th>
                <th className="py-3 px-4 text-right">Consumed Today</th>
                <th className="py-3 px-4 text-right">Expected Closing</th>
                <th className="py-3 px-4 text-right">Physical Closing</th>
                <th className="py-3 px-4 text-right">Difference</th>
                <th className="py-3 px-4">Tally Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {metrics.branchSummaries.map(row => (
                <tr key={row.branch.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-4 font-medium text-[#0F172A]">
                    <div>{row.branch.name}</div>
                    <div className="text-xs text-[#64748B] font-normal">Mgr: {row.branch.manager}</div>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(row.receivedVal)}</td>
                  <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(row.consumedVal)}</td>
                  <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(row.expectedClosingVal)}</td>
                  <td className="py-3 px-4 text-right font-mono text-xs">
                    {row.physicalClosingVal !== null ? formatINR(row.physicalClosingVal) : <span className="text-slate-400">Not Counted</span>}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs">
                    {row.physicalClosingVal === null ? (
                      <span className="text-slate-400">—</span>
                    ) : Math.abs(row.discrepancyVal) < 1 ? (
                      <span className="text-[#16A34A] font-medium">₹0 (Matched)</span>
                    ) : (
                      <span className={`font-semibold ${row.discrepancyVal < 0 ? 'text-[#DC2626]' : 'text-[#F59E0B]'}`}>
                        {row.discrepancyVal < 0 ? `-${formatINR(Math.abs(row.discrepancyVal))}` : `+${formatINR(row.discrepancyVal)}`}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.tallyStatus === 'Submitted'
                        ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                        : row.tallyStatus === 'Draft'
                        ? 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}>
                      {row.tallyStatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* D & E: Recent Activity & Operational Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alerts */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs">
          <h2 className="text-sm font-semibold text-[#0F172A] mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#F59E0B]" />
            Actionable Operational Alerts
          </h2>
          <div className="space-y-2.5">
            {highestDiscrepancyBranch && (
              <div className="p-3 rounded-lg bg-red-50/80 border border-red-200 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#DC2626]">
                    Stock Discrepancy Alert — {highestDiscrepancyBranch.branch.shortName}
                  </div>
                  <p className="text-xs text-red-800/80 mt-0.5">
                    {highestDiscrepancyBranch.mismatchCount} item(s) show physical variance ({formatINR(highestDiscrepancyBranch.discrepancyVal)}). Review draft tally.
                  </p>
                </div>
                <button onClick={() => onNavigate('tally')} className="text-xs font-medium text-[#DC2626] underline shrink-0">
                  Inspect
                </button>
              </div>
            )}

            {metrics.lowStockItems.map(item => (
              <div key={item.id} className="p-3 rounded-lg bg-amber-50/70 border border-amber-200 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-amber-900">
                    Low Godown Stock: {item.name} ({item.code})
                  </div>
                  <p className="text-xs text-amber-800/80 mt-0.5">
                    Available: {formatQty(item.godownStock, item.unit)} (Minimum threshold: {formatQty(item.minStock, item.unit)})
                  </p>
                </div>
                <button onClick={() => onNavigate('purchases')} className="text-xs font-medium text-amber-900 underline shrink-0">
                  Restock
                </button>
              </div>
            ))}

            {metrics.pendingReceiptsCount > 0 && (
              <div className="p-3 rounded-lg bg-blue-50/70 border border-blue-200 flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-blue-900">
                    {metrics.pendingReceiptsCount} Branch Dispatches Awaiting Receipt Confirmation
                  </div>
                  <p className="text-xs text-blue-800/80 mt-0.5">
                    Stock remains marked In Transit until branch manager verifies physical delivery.
                  </p>
                </div>
                <button onClick={() => onNavigate('dispatch')} className="text-xs font-medium text-[#2563EB] underline shrink-0">
                  View Vans
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs">
          <h2 className="text-sm font-semibold text-[#0F172A] mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#2563EB]" />
            Live Warehouse & Branch Activity
          </h2>
          <div className="space-y-3">
            {activityLog.slice(0, 6).map(act => (
              <div key={act.id} className="flex items-start gap-3 text-xs">
                <span className="font-mono text-slate-400 shrink-0 mt-0.5">{act.time}</span>
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                  act.type === 'danger' ? 'bg-[#DC2626]' : act.type === 'warning' ? 'bg-[#F59E0B]' : act.type === 'success' ? 'bg-[#16A34A]' : 'bg-[#2563EB]'
                }`} />
                <span className="text-[#0F172A] leading-relaxed">{act.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. GODOWN INVENTORY PAGE
// ============================================================================

function GodownInventoryPage({ items, setItems, purchases, dispatches, globalSearch, setGlobalSearch, addToast }) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [ledgerItem, setLedgerItem] = useState(null);

  const categories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = !globalSearch ||
        item.name.toLowerCase().includes(globalSearch.toLowerCase()) ||
        item.code.toLowerCase().includes(globalSearch.toLowerCase());
      const matchesCat = categoryFilter === 'All' || item.category === categoryFilter;
      const isLow = item.godownStock <= item.minStock;
      const matchesStatus = statusFilter === 'All' ||
        (statusFilter === 'Low Stock' && isLow) ||
        (statusFilter === 'Optimal' && !isLow);
      return matchesSearch && matchesCat && matchesStatus;
    });
  }, [items, globalSearch, categoryFilter, statusFilter]);

  const handleSaveItem = (formData) => {
    if (editingItem) {
      setItems(prev => prev.map(i => i.id === editingItem.id ? {
        ...i,
        name: formData.name,
        category: formData.category,
        unit: formData.unit,
        minStock: parseFloat(formData.minStock),
        unitCost: parseFloat(formData.unitCost),
      } : i));
      addToast('Item Updated', `${formData.name} specifications saved.`);
      setEditingItem(null);
    } else {
      const newItem = {
        id: `ITM-${String(items.length + 1).padStart(3, '0')}`,
        code: formData.code || `SKU-${100 + items.length + 1}`,
        name: formData.name,
        category: formData.category,
        unit: formData.unit,
        godownStock: parseFloat(formData.openingStock || 0),
        minStock: parseFloat(formData.minStock || 10),
        unitCost: parseFloat(formData.unitCost || 0),
      };
      setItems(prev => [newItem, ...prev]);
      addToast('Inventory Item Added', `${newItem.name} created with ${formatQty(newItem.godownStock, newItem.unit)} opening stock.`);
      setShowAddModal(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="Search item name or SKU..."
              className="w-full pl-9 pr-3 py-1.5 text-sm border border-[#E2E8F0] rounded-lg focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-sm border border-[#E2E8F0] rounded-lg px-3 py-1.5 bg-white text-[#0F172A]"
          >
            {categories.map(c => <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>)}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm border border-[#E2E8F0] rounded-lg px-3 py-1.5 bg-white text-[#0F172A]"
          >
            <option value="All">All Stock Status</option>
            <option value="Low Stock">Low Stock Alert</option>
            <option value="Optimal">Optimal Level</option>
          </select>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Inventory Item
        </button>
      </div>

      {/* Inventory Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-3 px-4">Item Code</th>
                <th className="py-3 px-4">Item Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4 text-right">Current Stock</th>
                <th className="py-3 px-4 text-right">Min Level</th>
                <th className="py-3 px-4 text-right">Unit Cost</th>
                <th className="py-3 px-4 text-right">Est. Value</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filteredItems.map(item => {
                const isLow = item.godownStock <= item.minStock;
                const estVal = item.godownStock * item.unitCost;
                return (
                  <tr key={item.id} className={`hover:bg-slate-50/80 ${isLow ? 'bg-red-50/25' : ''}`}>
                    <td className="py-3 px-4 font-mono text-xs text-slate-600">{item.code}</td>
                    <td className="py-3 px-4 font-medium text-[#0F172A]">{item.name}</td>
                    <td className="py-3 px-4 text-xs text-[#64748B]">{item.category}</td>
                    <td className="py-3 px-4 text-right font-semibold text-[#0F172A]">
                      {formatQty(item.godownStock, item.unit)}
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-[#64748B]">
                      {formatQty(item.minStock, item.unit)}
                    </td>
                    <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(item.unitCost)}/{item.unit}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs font-medium">{formatINR(estVal)}</td>
                    <td className="py-3 px-4">
                      {isLow ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-red-50 text-[#DC2626] border border-red-200">
                          Low Stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-[#16A34A] border border-emerald-200">
                          In Stock
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="inline-flex items-center gap-1">
                        <button
                          onClick={() => setLedgerItem(item)}
                          className="p-1.5 text-slate-500 hover:text-[#2563EB] rounded hover:bg-blue-50"
                          title="View Stock Movement Ledger"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setEditingItem(item)}
                          className="p-1.5 text-slate-500 hover:text-[#0F172A] rounded hover:bg-slate-100"
                          title="Edit Item"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Item Modal */}
      {(showAddModal || editingItem) && (
        <ItemFormModal
          item={editingItem}
          onClose={() => { setShowAddModal(false); setEditingItem(null); }}
          onSave={handleSaveItem}
        />
      )}

      {/* Stock Movement History Modal */}
      {ledgerItem && (
        <ItemLedgerModal
          item={ledgerItem}
          purchases={purchases.filter(p => p.itemId === ledgerItem.id)}
          dispatches={dispatches.filter(d => d.items.some(l => l.itemId === ledgerItem.id))}
          onClose={() => setLedgerItem(null)}
        />
      )}
    </div>
  );
}

function ItemFormModal({ item, onClose, onSave }) {
  const [name, setName] = useState(item?.name || '');
  const [code, setCode] = useState(item?.code || '');
  const [category, setCategory] = useState(item?.category || 'Grains & Pulses');
  const [unit, setUnit] = useState(item?.unit || 'kg');
  const [openingStock, setOpeningStock] = useState(item ? item.godownStock : '');
  const [minStock, setMinStock] = useState(item?.minStock || 25);
  const [unitCost, setUnitCost] = useState(item?.unitCost || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || Number(unitCost) < 0) return;
    onSave({ name, code, category, unit, openingStock, minStock, unitCost });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#0F172A]">
            {item ? `Edit Item: ${item.code}` : 'Add New Inventory Item'}
          </h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          {!item && (
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">SKU / Item Code</label>
              <input type="text" required value={code} onChange={e => setCode(e.target.value)} placeholder="e.g., GRN-109" className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1">Item Name</label>
            <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Jeera Samba Rice" className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                <option>Grains & Pulses</option>
                <option>Oils & Ghee</option>
                <option>Dairy</option>
                <option>Fresh Produce</option>
                <option>Spices & Masala</option>
                <option>Beverages</option>
                <option>Housekeeping</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Measurement Unit</label>
              <select value={unit} onChange={e => setUnit(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                <option value="kg">kg</option>
                <option value="litres">litres</option>
                <option value="pieces">pieces</option>
                <option value="packets">packets</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {!item && (
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Opening Stock</label>
                <input type="number" step="0.001" min="0" required value={openingStock} onChange={e => setOpeningStock(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Min Alert Level</label>
              <input type="number" step="0.001" min="0" required value={minStock} onChange={e => setMinStock(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Unit Cost (₹)</label>
              <input type="number" step="0.01" min="0" required value={unitCost} onChange={e => setUnitCost(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
            </div>
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium bg-[#2563EB] text-white rounded-lg hover:bg-blue-700">Save Item</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ItemLedgerModal({ item, purchases, dispatches, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-[#E2E8F0] max-w-2xl w-full p-6 shadow-xl max-h-[85vh] flex flex-col">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <div>
            <h3 className="text-base font-semibold text-[#0F172A]">{item.name} ({item.code}) — Movement Ledger</h3>
            <p className="text-xs text-[#64748B]">Current Godown Balance: <strong>{formatQty(item.godownStock, item.unit)}</strong></p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>
        <div className="overflow-y-auto py-4 space-y-4 text-sm">
          <div>
            <h4 className="text-xs font-semibold uppercase text-[#16A34A] mb-2">Recent Supplier Receipts (Inward)</h4>
            {purchases.length === 0 ? (
              <p className="text-xs text-slate-400">No recent purchase entries.</p>
            ) : (
              <div className="space-y-1.5">
                {purchases.map(p => (
                  <div key={p.id} className="flex justify-between items-center p-2.5 rounded-lg bg-emerald-50/50 border border-emerald-100 text-xs">
                    <span><strong>{p.date}</strong> • {p.supplier} ({p.invoiceNo})</span>
                    <span className="font-semibold text-[#16A34A]">+{formatQty(p.qty, item.unit)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase text-[#2563EB] mb-2">Recent Branch Dispatches (Outward)</h4>
            {dispatches.length === 0 ? (
              <p className="text-xs text-slate-400">No recent dispatches for this SKU.</p>
            ) : (
              <div className="space-y-1.5">
                {dispatches.map(d => {
                  const line = d.items.find(l => l.itemId === item.id);
                  const branch = BRANCHES.find(b => b.id === d.branchId);
                  return (
                    <div key={d.id} className="flex justify-between items-center p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                      <span><strong>{d.date}</strong> • {d.id} → {branch?.shortName} ({d.status})</span>
                      <span className="font-semibold text-[#0F172A]">-{formatQty(line?.dispatchedQty, item.unit)}</span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 10. STOCK PURCHASES PAGE
// ============================================================================

function StockPurchasesPage({ items, purchases, onRecordPurchase, addToast }) {
  const [supplier, setSupplier] = useState(SUPPLIERS[0]);
  const [invoiceNo, setInvoiceNo] = useState('INV-9952');
  const [purchaseDate, setPurchaseDate] = useState(TODAY);
  const [itemId, setItemId] = useState(items[0]?.id || 'ITM-001');
  const [qty, setQty] = useState('');
  const [rate, setRate] = useState(items[0]?.unitCost || 68);
  const [notes, setNotes] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('All');

  const selectedItem = items.find(i => i.id === itemId);

  const handleItemChange = (newId) => {
    setItemId(newId);
    const found = items.find(i => i.id === newId);
    if (found) setRate(found.unitCost);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericQty = parseFloat(qty);
    const numericRate = parseFloat(rate);
    if (!numericQty || numericQty <= 0) {
      addToast('Invalid Quantity', 'Please enter a positive quantity greater than zero.', 'danger');
      return;
    }
    onRecordPurchase({
      supplier,
      invoiceNo,
      date: purchaseDate,
      itemId,
      qty: numericQty,
      rate: numericRate,
      notes
    });
    setQty('');
    setNotes('');
    setInvoiceNo(`INV-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const filteredPurchases = purchases.filter(p => supplierFilter === 'All' || p.supplier === supplierFilter);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left: Record Purchase Form */}
      <div className="lg:col-span-5">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs">
          <h2 className="text-base font-semibold text-[#0F172A] mb-1">Record Supplier Stock Receipt</h2>
          <p className="text-xs text-[#64748B] mb-4">Increases central godown stock immediately upon submission.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Supplier Name</label>
              <select value={supplier} onChange={e => setSupplier(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                {SUPPLIERS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Invoice Number</label>
                <input type="text" required value={invoiceNo} onChange={e => setInvoiceNo(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Purchase Date</label>
                <input type="date" required value={purchaseDate} onChange={e => setPurchaseDate(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Inventory Item</label>
              <select value={itemId} onChange={e => handleItemChange(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                {items.map(i => (
                  <option key={i.id} value={i.id}>{i.name} ({i.code}) — Avail: {formatQty(i.godownStock, i.unit)}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">
                  Quantity ({selectedItem?.unit || 'unit'})
                </label>
                <input
                  type="number"
                  step="0.001"
                  min="0.001"
                  required
                  value={qty}
                  onChange={e => setQty(e.target.value)}
                  placeholder="e.g., 100"
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Rate per {selectedItem?.unit} (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={rate}
                  onChange={e => setRate(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg"
                />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-50 border border-[#E2E8F0] flex items-center justify-between">
              <span className="text-xs font-medium text-[#64748B]">Calculated Total Amount</span>
              <span className="text-base font-bold text-[#0F172A]">
                {formatINR((parseFloat(qty) || 0) * (parseFloat(rate) || 0))}
              </span>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Delivery / Quality Notes</label>
              <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional batch or vehicle notes" className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Record Purchase & Add to Godown
            </button>
          </form>
        </div>
      </div>

      {/* Right: Purchase History */}
      <div className="lg:col-span-7">
        <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">Supplier Purchase Ledger</h2>
              <p className="text-xs text-[#64748B]">{filteredPurchases.length} recorded inward shipments</p>
            </div>
            <select
              value={supplierFilter}
              onChange={e => setSupplierFilter(e.target.value)}
              className="text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 bg-slate-50"
            >
              <option value="All">All Suppliers</option>
              {SUPPLIERS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                  <th className="py-3 px-4">Date / Invoice</th>
                  <th className="py-3 px-4">Supplier</th>
                  <th className="py-3 px-4">Item</th>
                  <th className="py-3 px-4 text-right">Qty</th>
                  <th className="py-3 px-4 text-right">Total (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {filteredPurchases.map(p => {
                  const itm = items.find(i => i.id === p.itemId);
                  return (
                    <tr key={p.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4">
                        <div className="text-xs font-medium text-[#0F172A]">{p.date}</div>
                        <div className="text-[11px] font-mono text-[#64748B]">{p.invoiceNo}</div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#0F172A]">{p.supplier}</td>
                      <td className="py-3 px-4 text-xs font-medium text-[#0F172A]">{itm?.name || p.itemId}</td>
                      <td className="py-3 px-4 text-right text-xs font-semibold text-[#16A34A]">
                        +{formatQty(p.qty, itm?.unit)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs font-medium">{formatINR(p.total)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 11. STOCK DISPATCH MANAGEMENT PAGE
// ============================================================================

function StockDispatchPage({ items, dispatches, onCreateDispatch, onConfirmReceipt, role, assignedBranchId, addToast }) {
  const [branchId, setBranchId] = useState('hotel-2');
  const [dispatchDate, setDispatchDate] = useState(TODAY);
  const [notes, setNotes] = useState('');
  const [lines, setLines] = useState([{ itemId: 'ITM-001', qty: '20' }]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [confirmingDispatch, setConfirmingDispatch] = useState(null);

  const canCreateDispatch = role === 'Owner' || role === 'Godown Manager';

  const handleAddLine = () => {
    const unused = items.find(i => !lines.some(l => l.itemId === i.id));
    setLines(prev => [...prev, { itemId: unused ? unused.id : items[0].id, qty: '' }]);
  };

  const handleRemoveLine = (idx) => {
    if (lines.length === 1) return;
    setLines(prev => prev.filter((_, i) => i !== idx));
  };

  const handleLineChange = (idx, field, val) => {
    setLines(prev => prev.map((l, i) => i === idx ? { ...l, [field]: val } : l));
  };

  const handleSubmitDispatch = (e) => {
    e.preventDefault();
    // Validate lines
    for (const line of lines) {
      const itm = items.find(i => i.id === line.itemId);
      const q = parseFloat(line.qty);
      if (!itm || !q || q <= 0) {
        addToast('Invalid Line Item', 'Ensure every item has a quantity greater than 0.', 'danger');
        return;
      }
      if (q > itm.godownStock) {
        addToast('Insufficient Godown Stock', `Cannot dispatch ${formatQty(q, itm.unit)} of ${itm.name}. Available: ${formatQty(itm.godownStock, itm.unit)}.`, 'danger');
        return;
      }
    }

    onCreateDispatch({
      branchId,
      date: dispatchDate,
      notes,
      items: lines
    });
    setLines([{ itemId: 'ITM-001', qty: '' }]);
    setNotes('');
  };

  const visibleDispatches = dispatches.filter(d => {
    if (role === 'Branch Manager' && d.branchId !== assignedBranchId) return false;
    if (statusFilter !== 'All' && d.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Multi-item Dispatch Form (Visible to Owner & Godown Manager) */}
      {canCreateDispatch && (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">Create Godown-to-Branch Stock Dispatch</h2>
              <p className="text-xs text-[#64748B]">Deducts stock from central godown and marks shipment In Transit until branch confirms receipt.</p>
            </div>
            <span className="text-xs font-mono bg-slate-100 text-slate-700 px-2.5 py-1 rounded border border-slate-200">
              Next ID: DSP-{1046 + dispatches.length}
            </span>
          </div>

          <form onSubmit={handleSubmitDispatch} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Destination Hotel Branch</label>
                <select value={branchId} onChange={e => setBranchId(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                  {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Dispatch Date</label>
                <input type="date" value={dispatchDate} onChange={e => setDispatchDate(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#64748B] mb-1">Vehicle / Driver Notes</label>
                <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g., Tempo MH-12-AB-4321" className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
              </div>
            </div>

            {/* Dynamic Dispatch Items List */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#64748B] uppercase">Items to Dispatch</div>
              {lines.map((line, idx) => {
                const itm = items.find(i => i.id === line.itemId);
                return (
                  <div key={idx} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 border border-[#E2E8F0]">
                    <select
                      value={line.itemId}
                      onChange={e => handleLineChange(idx, 'itemId', e.target.value)}
                      className="flex-1 px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                    >
                      {items.map(i => (
                        <option key={i.id} value={i.id}>
                          {i.name} — Avail: {formatQty(i.godownStock, i.unit)}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.001"
                        min="0.001"
                        max={itm?.godownStock}
                        required
                        value={line.qty}
                        onChange={e => handleLineChange(idx, 'qty', e.target.value)}
                        placeholder="Qty"
                        className="w-28 px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                      />
                      <span className="text-xs font-medium text-[#64748B] w-12">{itm?.unit}</span>
                      {lines.length > 1 && (
                        <button type="button" onClick={() => handleRemoveLine(idx)} className="p-2 text-slate-400 hover:text-[#DC2626]">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={handleAddLine}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2563EB] hover:underline pt-1"
              >
                <Plus className="w-3.5 h-3.5" /> Add Another Item to Dispatch
              </button>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-medium transition-colors"
              >
                <Truck className="w-4 h-4" />
                Confirm & Dispatch Stock
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Dispatch History & Branch Receipt Confirmation Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Dispatch Log & Branch Receipt Verification</h2>
            <p className="text-xs text-[#64748B]">Branches verify physical quantities received to flag any transit loss.</p>
          </div>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="text-xs border border-[#E2E8F0] rounded-lg px-3 py-1.5 bg-slate-50"
          >
            <option value="All">All Statuses</option>
            <option value="Pending Receipt">Pending Receipt (In Transit)</option>
            <option value="Received">Received</option>
            <option value="Discrepancy">Transit Discrepancy</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                <th className="py-3 px-4">Dispatch ID</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Destination Branch</th>
                <th className="py-3 px-4">Items Summary</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {visibleDispatches.map(d => {
                const branch = BRANCHES.find(b => b.id === d.branchId);
                return (
                  <tr key={d.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-[#0F172A]">{d.id}</td>
                    <td className="py-3 px-4 text-xs text-[#64748B]">{d.date}</td>
                    <td className="py-3 px-4 text-xs font-medium text-[#0F172A]">{branch?.name}</td>
                    <td className="py-3 px-4 text-xs text-[#64748B]">
                      <div className="space-y-0.5">
                        {d.items.map(line => {
                          const itm = items.find(i => i.id === line.itemId);
                          const hasDiff = line.receivedQty !== null && line.receivedQty !== line.dispatchedQty;
                          return (
                            <div key={line.itemId} className="flex items-center gap-2">
                              <span className="text-[#0F172A] font-medium">{itm?.name}:</span>
                              <span>Sent {formatQty(line.dispatchedQty, itm?.unit)}</span>
                              {line.receivedQty !== null && (
                                <span className={hasDiff ? 'text-[#DC2626] font-semibold' : 'text-[#16A34A]'}>
                                  (Rec: {formatQty(line.receivedQty, itm?.unit)})
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        d.status === 'Received'
                          ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                          : d.status === 'Discrepancy'
                          ? 'bg-red-50 text-[#DC2626] border border-red-200'
                          : 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                      }`}>
                        {d.status === 'Pending Receipt' ? 'In Transit / Pending' : d.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {d.status === 'Pending Receipt' ? (
                        <button
                          onClick={() => setConfirmingDispatch(d)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-medium"
                        >
                          <Check className="w-3.5 h-3.5" />
                          Confirm Receipt
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">Verified by {d.receivedBy}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Confirmation Modal */}
      {confirmingDispatch && (
        <ConfirmReceiptModal
          dispatch={confirmingDispatch}
          items={items}
          onClose={() => setConfirmingDispatch(null)}
          onConfirm={(recLines, receiverName) => {
            onConfirmReceipt(confirmingDispatch.id, recLines, receiverName);
            setConfirmingDispatch(null);
          }}
        />
      )}
    </div>
  );
}

function ConfirmReceiptModal({ dispatch, items, onClose, onConfirm }) {
  const branch = BRANCHES.find(b => b.id === dispatch.branchId);
  const [receiverName, setReceiverName] = useState(branch?.manager || 'Branch Manager');
  const [receivedQtys, setReceivedQtys] = useState(() =>
    dispatch.items.map(l => ({ itemId: l.itemId, receivedQty: String(l.dispatchedQty) }))
  );

  const handleQtyChange = (itemId, val) => {
    setReceivedQtys(prev => prev.map(r => r.itemId === itemId ? { ...r, receivedQty: val } : r));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onConfirm(receivedQtys, receiverName);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-[#E2E8F0] max-w-lg w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-base font-semibold text-[#0F172A]">Verify Stock Receipt — {dispatch.id}</h3>
            <p className="text-xs text-[#64748B]">Destination: {branch?.name}</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2.5">
            {dispatch.items.map(line => {
              const itm = items.find(i => i.id === line.itemId);
              const recObj = receivedQtys.find(r => r.itemId === line.itemId);
              const diff = parseFloat(recObj?.receivedQty || 0) - line.dispatchedQty;
              return (
                <div key={line.itemId} className="p-3 rounded-lg bg-slate-50 border border-[#E2E8F0] flex items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-medium text-[#0F172A]">{itm?.name}</div>
                    <div className="text-xs text-[#64748B]">Dispatched from Godown: <strong>{formatQty(line.dispatchedQty, itm?.unit)}</strong></div>
                    {Math.abs(diff) > 0.001 && (
                      <div className="text-xs font-semibold text-[#DC2626] mt-0.5">
                        Transit Variance: {diff > 0 ? `+${formatQty(diff, itm?.unit)}` : formatQty(diff, itm?.unit)}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs text-[#64748B]">Actual Rec:</label>
                    <input
                      type="number"
                      step="0.001"
                      min="0"
                      required
                      value={recObj?.receivedQty}
                      onChange={e => handleQtyChange(line.itemId, e.target.value)}
                      className="w-24 px-2.5 py-1.5 text-sm font-semibold border border-[#E2E8F0] rounded-lg bg-white text-right"
                    />
                    <span className="text-xs text-[#64748B] w-10">{itm?.unit}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1">Verified & Signed By</label>
            <input type="text" required value={receiverName} onChange={e => setReceiverName(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium bg-[#16A34A] text-white rounded-lg hover:bg-emerald-700">
              Confirm Branch Receipt
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 12. BRANCH INVENTORY PAGE
// ============================================================================

function BranchInventoryPage({ items, tallies, dispatches, role, assignedBranchId, setAssignedBranchId, onNavigateTally }) {
  const [selectedBranchId, setSelectedBranchId] = useState(role === 'Branch Manager' ? assignedBranchId : 'hotel-2');
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'compare'

  useEffect(() => {
    if (role === 'Branch Manager') setSelectedBranchId(assignedBranchId);
  }, [role, assignedBranchId]);

  const activeBranch = BRANCHES.find(b => b.id === selectedBranchId) || BRANCHES[0];
  const tally = tallies[`${activeBranch.id}_${TODAY}`];
  const pendingCount = dispatches.filter(d => d.branchId === activeBranch.id && d.status === 'Pending Receipt').length;

  const branchRows = useMemo(() => {
    if (!tally || !tally.rows) return [];
    return Object.entries(tally.rows).map(([itemId, r]) => {
      const itm = items.find(i => i.id === itemId);
      const expected = (r.opening || 0) + (r.received || 0) - (r.consumed || 0) - (r.wastage || 0);
      const hasPhys = r.physical !== null && r.physical !== undefined && r.physical !== '';
      const diff = hasPhys ? Number(r.physical) - expected : null;
      return { item: itm, ...r, expected, diff };
    }).filter(x => x.item);
  }, [tally, items]);

  return (
    <div className="space-y-6">
      {/* Top Branch Selector & View Toggle */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase mb-1">Active Hotel Branch</label>
            <select
              value={selectedBranchId}
              disabled={role === 'Branch Manager'}
              onChange={(e) => {
                setSelectedBranchId(e.target.value);
                setAssignedBranchId(e.target.value);
              }}
              className="text-sm font-semibold border border-[#E2E8F0] rounded-lg px-3 py-2 bg-slate-50 text-[#0F172A] disabled:opacity-75"
            >
              {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
          <div className="text-xs text-[#64748B] sm:border-l sm:border-slate-200 sm:pl-4">
            <div>Manager: <strong className="text-[#0F172A]">{activeBranch.manager}</strong></div>
            <div>{activeBranch.address}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {role === 'Owner' && (
            <div className="inline-flex rounded-lg border border-[#E2E8F0] p-0.5 bg-slate-50">
              <button
                onClick={() => setViewMode('single')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md ${viewMode === 'single' ? 'bg-white text-[#0F172A] shadow-2xs' : 'text-[#64748B]'}`}
              >
                Single Branch
              </button>
              <button
                onClick={() => setViewMode('compare')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md ${viewMode === 'compare' ? 'bg-white text-[#0F172A] shadow-2xs' : 'text-[#64748B]'}`}
              >
                All 5 Branches Compare
              </button>
            </div>
          )}
          <button
            onClick={onNavigateTally}
            className="px-3.5 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-blue-700"
          >
            Open Daily Tally
          </button>
        </div>
      </div>

      {viewMode === 'single' ? (
        <>
          {/* Branch Mini KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-xs text-[#64748B]">Tracked Branch SKUs</div>
              <div className="text-xl font-bold text-[#0F172A] mt-1">{branchRows.length} Items</div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-xs text-[#64748B]">Pending Incoming Vans</div>
              <div className="text-xl font-bold text-[#F59E0B] mt-1">{pendingCount}</div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-xs text-[#64748B]">Today's Tally Status</div>
              <div className="text-xl font-bold text-[#2563EB] mt-1">{tally?.status || 'Pending'}</div>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4">
              <div className="text-xs text-[#64748B]">Flagged Variances</div>
              <div className="text-xl font-bold text-[#DC2626] mt-1">
                {branchRows.filter(r => r.diff !== null && Math.abs(r.diff) > 0.001).length} Items
              </div>
            </div>
          </div>

          {/* Branch Stock Ledger Table */}
          <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F172A]">Branch Stock Position — {TODAY}</h3>
              <span className="text-xs text-[#64748B]">Expected = Opening + Received − Consumed − Wastage</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                    <th className="py-3 px-4">Item</th>
                    <th className="py-3 px-4 text-right">Opening</th>
                    <th className="py-3 px-4 text-right">Received</th>
                    <th className="py-3 px-4 text-right">Consumed</th>
                    <th className="py-3 px-4 text-right">Wastage</th>
                    <th className="py-3 px-4 text-right">Expected Closing</th>
                    <th className="py-3 px-4 text-right">Physical Closing</th>
                    <th className="py-3 px-4 text-right">Difference</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {branchRows.map(row => (
                    <tr key={row.item.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-4 font-medium text-[#0F172A]">{row.item.name}</td>
                      <td className="py-3 px-4 text-right text-xs">{formatQty(row.opening, row.item.unit)}</td>
                      <td className="py-3 px-4 text-right text-xs text-[#16A34A]">+{formatQty(row.received, row.item.unit)}</td>
                      <td className="py-3 px-4 text-right text-xs text-slate-700">-{formatQty(row.consumed, row.item.unit)}</td>
                      <td className="py-3 px-4 text-right text-xs text-slate-500">{formatQty(row.wastage, row.item.unit)}</td>
                      <td className="py-3 px-4 text-right text-xs font-semibold">{formatQty(row.expected, row.item.unit)}</td>
                      <td className="py-3 px-4 text-right text-xs font-semibold">
                        {row.physical !== null && row.physical !== '' ? formatQty(row.physical, row.item.unit) : <span className="text-slate-400">Pending</span>}
                      </td>
                      <td className="py-3 px-4 text-right text-xs">
                        {row.diff === null ? '—' : Math.abs(row.diff) < 0.001 ? (
                          <span className="text-[#16A34A] font-medium">Matched</span>
                        ) : (
                          <span className={`font-semibold ${row.diff < 0 ? 'text-[#DC2626]' : 'text-[#F59E0B]'}`}>
                            {row.diff > 0 ? `+${formatQty(row.diff, row.item.unit)}` : formatQty(row.diff, row.item.unit)}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Centralized 5-Branch Comparison Matrix */
        <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-[#E2E8F0]">
            <h3 className="text-sm font-semibold text-[#0F172A]">Cross-Branch Current Closing Stock Comparison (Key Staples)</h3>
            <p className="text-xs text-[#64748B]">Displays physical closing stock where counted, or expected closing stock otherwise.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                  <th className="py-3 px-4">Inventory Item</th>
                  {BRANCHES.map(b => <th key={b.id} className="py-3 px-4 text-right">{b.shortName}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {items.slice(0, 12).map(itm => (
                  <tr key={itm.id} className="hover:bg-slate-50/80">
                    <td className="py-3 px-4 font-medium text-[#0F172A]">{itm.name} <span className="text-xs text-slate-400">({itm.unit})</span></td>
                    {BRANCHES.map(b => {
                      const r = tallies[`${b.id}_${TODAY}`]?.rows?.[itm.id];
                      if (!r) return <td key={b.id} className="py-3 px-4 text-right text-xs text-slate-300">—</td>;
                      const exp = (r.opening || 0) + (r.received || 0) - (r.consumed || 0) - (r.wastage || 0);
                      const val = (r.physical !== null && r.physical !== undefined && r.physical !== '') ? r.physical : exp;
                      return (
                        <td key={b.id} className="py-3 px-4 text-right text-xs font-medium text-[#0F172A]">
                          {formatQty(val, itm.unit)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 13. DAILY STOCK TALLY PAGE — MOST IMPORTANT MODULE
// ============================================================================

function DailyStockTallyPage({ items, tallies, setTallies, role, assignedBranchId, setAssignedBranchId, addToast, setActivityLog }) {
  const [branchId, setBranchId] = useState(role === 'Branch Manager' ? assignedBranchId : 'hotel-2');
  const [date, setDate] = useState(TODAY);
  const [showConfirmSubmit, setShowConfirmSubmit] = useState(false);

  useEffect(() => {
    if (role === 'Branch Manager') setBranchId(assignedBranchId);
  }, [role, assignedBranchId]);

  const tallyKey = `${branchId}_${date}`;
  const currentTally = tallies[tallyKey] || {
    branchId,
    date,
    status: 'Pending',
    submittedBy: null,
    submittedAt: null,
    rows: {
      'ITM-001': { opening: 25, received: 0, consumed: 0, wastage: 0, physical: null, remarks: '' },
      'ITM-006': { opening: 15, received: 0, consumed: 0, wastage: 0, physical: null, remarks: '' },
      'ITM-008': { opening: 15, received: 0, consumed: 0, wastage: 0, physical: null, remarks: '' },
      'ITM-009': { opening: 10, received: 0, consumed: 0, wastage: 0, physical: null, remarks: '' },
    }
  };

  const isLocked = currentTally.status === 'Submitted';

  const handleCellChange = (itemId, field, rawVal) => {
    if (isLocked) return;
    let val = rawVal;
    if (field !== 'remarks') {
      if (rawVal === '') {
        val = field === 'physical' ? null : 0;
      } else {
        const parsed = parseFloat(rawVal);
        if (isNaN(parsed) || parsed < 0) return; // Prevent negative numbers
        val = parsed;
      }
    }

    setTallies(prev => {
      const existing = prev[tallyKey] || currentTally;
      return {
        ...prev,
        [tallyKey]: {
          ...existing,
          status: existing.status === 'Submitted' ? 'Submitted' : 'Draft',
          rows: {
            ...existing.rows,
            [itemId]: {
              ...existing.rows[itemId],
              [field]: val
            }
          }
        }
      };
    });
  };

  // Summary Stats for current tally
  const summary = useMemo(() => {
    const entries = Object.entries(currentTally.rows || {});
    let matched = 0;
    let shortageCount = 0;
    let excessCount = 0;
    let uncounted = 0;

    entries.forEach(([, r]) => {
      const expected = (r.opening || 0) + (r.received || 0) - (r.consumed || 0) - (r.wastage || 0);
      if (r.physical === null || r.physical === undefined || r.physical === '') {
        uncounted++;
      } else {
        const diff = Number(r.physical) - expected;
        if (Math.abs(diff) < 0.001) matched++;
        else if (diff < 0) shortageCount++;
        else excessCount++;
      }
    });

    return { total: entries.length, matched, shortageCount, excessCount, uncounted };
  }, [currentTally]);

  const handleSaveDraft = () => {
    setTallies(prev => ({
      ...prev,
      [tallyKey]: { ...currentTally, status: 'Draft' }
    }));
    addToast('Draft Saved', 'Daily stock tally progress saved locally.');
  };

  const handleFinalSubmit = () => {
    const branch = BRANCHES.find(b => b.id === branchId);
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setTallies(prev => ({
      ...prev,
      [tallyKey]: {
        ...currentTally,
        status: 'Submitted',
        submittedBy: branch?.manager || 'Branch Manager',
        submittedAt: `${date} ${nowStr}`
      }
    }));
    setActivityLog(prev => [{
      id: Date.now(),
      time: nowStr,
      text: `${branch?.shortName} finalized daily stock tally (${summary.shortageCount} shortages)`,
      type: summary.shortageCount > 0 ? 'warning' : 'success'
    }, ...prev]);
    setShowConfirmSubmit(false);
    addToast('Daily Tally Finalized', `${branch?.shortName} end-of-day stock count locked & reported to Owner.`);
  };

  const handleReopenTally = () => {
    const branch = BRANCHES.find(b => b.id === branchId);
    setTallies(prev => ({
      ...prev,
      [tallyKey]: {
        ...currentTally,
        status: 'Draft',
        reopenedAudit: `Reopened by ${role} at ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
      }
    }));
    addToast('Tally Reopened (Audit Logged)', `${branch?.shortName} tally unlocked for supervisor correction.`, 'warning');
  };

  const activeBranch = BRANCHES.find(b => b.id === branchId);

  return (
    <div className="space-y-5">
      {/* Header Control Bar */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 shadow-2xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase mb-1">Hotel Branch</label>
            <select
              value={branchId}
              disabled={role === 'Branch Manager'}
              onChange={e => {
                setBranchId(e.target.value);
                setAssignedBranchId(e.target.value);
              }}
              className="text-sm font-semibold border border-[#E2E8F0] rounded-lg px-3 py-2 bg-slate-50 text-[#0F172A]"
            >
              {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase mb-1">Tally Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="text-sm border border-[#E2E8F0] rounded-lg px-3 py-1.5 bg-white"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase mb-1">Reconciliation Status</label>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${
              currentTally.status === 'Submitted'
                ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                : currentTally.status === 'Draft'
                ? 'bg-amber-50 text-[#F59E0B] border border-amber-200'
                : 'bg-slate-100 text-slate-700 border border-slate-200'
            }`}>
              {currentTally.status === 'Submitted' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
              {currentTally.status}
            </span>
          </div>
        </div>

        {/* Summary Counters */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <div className="px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
            <span className="text-[#64748B]">Matched:</span> <strong className="text-[#16A34A]">{summary.matched}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-xs">
            <span className="text-[#64748B]">Shortages:</span> <strong className="text-[#DC2626]">{summary.shortageCount}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-xs">
            <span className="text-[#64748B]">Excess:</span> <strong className="text-[#F59E0B]">{summary.excessCount}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-xs">
            <span className="text-[#64748B]">Uncounted:</span> <strong className="text-[#0F172A]">{summary.uncounted}</strong>
          </div>
        </div>
      </div>

      {/* Audit Banner if Reopened or Submitted */}
      {currentTally.reopenedAudit && (
        <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0" />
          <span><strong>Audit Trail:</strong> {currentTally.reopenedAudit}</span>
        </div>
      )}

      {/* Main Reconciliation Worksheet Table */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-3.5 border-b border-[#E2E8F0] bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-xs font-medium text-[#0F172A]">
            Formula: <code className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[#2563EB]">Expected Closing = Opening + Received − Consumption − Wastage</code>
          </div>
          <div className="text-xs text-[#64748B]">
            Enter physical shelf count at end of kitchen shift
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                <th className="py-3 px-4 min-w-[170px]">Inventory Item</th>
                <th className="py-3 px-3 text-right">Opening</th>
                <th className="py-3 px-3 text-right">Received</th>
                <th className="py-3 px-3 text-right min-w-[120px]">Consumption</th>
                <th className="py-3 px-3 text-right min-w-[110px]">Wastage</th>
                <th className="py-3 px-3 text-right bg-blue-50/40 text-[#2563EB]">Expected Closing</th>
                <th className="py-3 px-3 text-right min-w-[140px] bg-slate-100/70 text-[#0F172A]">Actual Physical</th>
                <th className="py-3 px-4 min-w-[145px]">Difference</th>
                <th className="py-3 px-4 min-w-[180px]">Remarks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {Object.entries(currentTally.rows || {}).map(([itemId, row]) => {
                const itm = items.find(i => i.id === itemId);
                if (!itm) return null;

                const expected = Number(((row.opening || 0) + (row.received || 0) - (row.consumed || 0) - (row.wastage || 0)).toFixed(3));
                const hasPhysical = row.physical !== null && row.physical !== undefined && row.physical !== '';
                const diff = hasPhysical ? Number((Number(row.physical) - expected).toFixed(3)) : null;

                return (
                  <tr key={itemId} className={`hover:bg-slate-50/70 ${diff !== null && diff < -0.001 ? 'bg-red-50/30' : ''}`}>
                    <td className="py-3 px-4">
                      <div className="font-medium text-[#0F172A]">{itm.name}</div>
                      <div className="text-[11px] text-[#64748B]">{itm.code} • Unit: {itm.unit}</div>
                    </td>

                    <td className="py-3 px-3 text-right font-mono text-xs text-slate-600">
                      {formatQty(row.opening)}
                    </td>

                    <td className="py-3 px-3 text-right font-mono text-xs text-[#16A34A] font-medium">
                      +{formatQty(row.received)}
                    </td>

                    {/* Editable Consumption Input */}
                    <td className="py-3 px-3 text-right">
                      <input
                        type="number"
                        step="0.001"
                        min="0"
                        disabled={isLocked}
                        value={row.consumed ?? ''}
                        onChange={e => handleCellChange(itemId, 'consumed', e.target.value)}
                        className="w-24 px-2.5 py-1.5 text-right text-sm font-mono border border-[#E2E8F0] rounded-lg bg-white focus:border-[#2563EB] focus:outline-none disabled:bg-slate-100"
                      />
                    </td>

                    {/* Editable Wastage Input */}
                    <td className="py-3 px-3 text-right">
                      <input
                        type="number"
                        step="0.001"
                        min="0"
                        disabled={isLocked}
                        value={row.wastage ?? ''}
                        onChange={e => handleCellChange(itemId, 'wastage', e.target.value)}
                        className="w-20 px-2 py-1.5 text-right text-sm font-mono border border-[#E2E8F0] rounded-lg bg-white focus:border-[#2563EB] focus:outline-none disabled:bg-slate-100"
                      />
                    </td>

                    {/* Calculated Expected Closing */}
                    <td className="py-3 px-3 text-right font-mono text-xs font-bold text-[#2563EB] bg-blue-50/30">
                      {formatQty(expected, itm.unit)}
                    </td>

                    {/* Editable Physical Closing Count */}
                    <td className="py-3 px-3 text-right bg-slate-50/80">
                      <input
                        type="number"
                        step="0.001"
                        min="0"
                        disabled={isLocked}
                        placeholder="Count..."
                        value={row.physical === null ? '' : row.physical}
                        onChange={e => handleCellChange(itemId, 'physical', e.target.value)}
                        className={`w-28 px-2.5 py-1.5 text-right text-sm font-mono font-semibold border rounded-lg focus:outline-none disabled:bg-slate-100 ${
                          diff !== null && diff < -0.001
                            ? 'border-red-300 bg-red-50/50 text-[#DC2626]'
                            : 'border-slate-300 bg-white text-[#0F172A] focus:border-[#2563EB]'
                        }`}
                      />
                    </td>

                    {/* Variance Status Badge */}
                    <td className="py-3 px-4">
                      {diff === null ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs bg-slate-100 text-slate-500">
                          Awaiting Count
                        </span>
                      ) : Math.abs(diff) < 0.001 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-[#16A34A] border border-emerald-200">
                          <Check className="w-3 h-3" /> Matched
                        </span>
                      ) : diff < 0 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-[#DC2626] border border-red-200">
                          Shortage: {formatQty(Math.abs(diff), itm.unit)}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-[#F59E0B] border border-amber-200">
                          Excess: +{formatQty(diff, itm.unit)}
                        </span>
                      )}
                    </td>

                    {/* Remarks Input */}
                    <td className="py-3 px-4">
                      <input
                        type="text"
                        disabled={isLocked}
                        value={row.remarks || ''}
                        onChange={e => handleCellChange(itemId, 'remarks', e.target.value)}
                        placeholder={diff !== null && Math.abs(diff) > 0.001 ? 'Reason required...' : 'Optional note'}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#E2E8F0] rounded-lg bg-white disabled:bg-slate-100"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Bottom Tally Action Footer */}
        <div className="px-5 py-4 bg-slate-50 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-[#64748B]">
            {isLocked ? (
              <span>Finalized by <strong>{currentTally.submittedBy}</strong> at {currentTally.submittedAt}.</span>
            ) : (
              <span>Save draft anytime or finalize once physical kitchen verification is complete.</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isLocked ? (
              role === 'Owner' && (
                <button
                  onClick={handleReopenTally}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-amber-300 bg-amber-50 text-amber-900 text-xs font-semibold hover:bg-amber-100"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Admin Reopen Tally (Audit Logged)
                </button>
              )
            ) : (
              <>
                <button
                  onClick={handleSaveDraft}
                  className="px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 text-[#0F172A] text-sm font-medium"
                >
                  Save Draft
                </button>
                <button
                  onClick={() => setShowConfirmSubmit(true)}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-medium shadow-xs"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Submit Final Daily Tally
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmSubmit && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl">
            <h3 className="text-base font-semibold text-[#0F172A]">Confirm End-of-Day Tally Submission?</h3>
            <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
              You are finalizing the daily stock tally for <strong>{activeBranch?.name}</strong> on <strong>{date}</strong>.
              Once submitted, counts are locked and sent to the Owner's discrepancy report.
            </p>
            <div className="my-4 p-3 rounded-lg bg-slate-50 border border-[#E2E8F0] text-xs space-y-1">
              <div className="flex justify-between"><span>Matched Items:</span> <strong className="text-[#16A34A]">{summary.matched}</strong></div>
              <div className="flex justify-between"><span>Shortage Variances:</span> <strong className="text-[#DC2626]">{summary.shortageCount}</strong></div>
              <div className="flex justify-between"><span>Excess Variances:</span> <strong className="text-[#F59E0B]">{summary.excessCount}</strong></div>
              {summary.uncounted > 0 && (
                <div className="text-[#DC2626] font-medium pt-1">
                  Warning: {summary.uncounted} item(s) still have blank physical counts.
                </div>
              )}
            </div>
            <div className="flex justify-end gap-2">
              <button onClick={() => setShowConfirmSubmit(false)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
              <button onClick={handleFinalSubmit} className="px-4 py-2 text-sm font-medium bg-[#16A34A] text-white rounded-lg hover:bg-emerald-700">
                Confirm & Lock Tally
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 14. END-OF-DAY REPORTS & CSV EXPORT PAGE
// ============================================================================

function ReportsAnalyticsPage({ items, purchases, dispatches, tallies, metrics, role, assignedBranchId, addToast }) {
  const [reportTab, setReportTab] = useState('discrepancy'); // 'discrepancy' | 'branch' | 'godown' | 'dispatch'
  const [branchFilter, setBranchFilter] = useState(role === 'Branch Manager' ? assignedBranchId : 'All');
  const [dateFilter, setDateFilter] = useState(TODAY);

  // Compile all discrepancies across branches
  const discrepancyRows = useMemo(() => {
    const list = [];
    BRANCHES.forEach(branch => {
      if (branchFilter !== 'All' && branch.id !== branchFilter) return;
      const tally = tallies[`${branch.id}_${dateFilter}`];
      if (!tally || !tally.rows) return;
      Object.entries(tally.rows).forEach(([itemId, r]) => {
        if (r.physical === null || r.physical === undefined || r.physical === '') return;
        const expected = Number(((r.opening || 0) + (r.received || 0) - (r.consumed || 0) - (r.wastage || 0)).toFixed(3));
        const diff = Number((Number(r.physical) - expected).toFixed(3));
        if (Math.abs(diff) > 0.001) {
          const itm = items.find(i => i.id === itemId);
          list.push({
            branchName: branch.name,
            itemName: itm?.name || itemId,
            unit: itm?.unit || '',
            expected,
            actual: Number(r.physical),
            diff,
            valueImpact: diff * (itm?.unitCost || 0),
            remarks: r.remarks || 'No remarks logged',
            status: tally.status
          });
        }
      });
    });
    return list;
  }, [tallies, branchFilter, dateFilter, items]);

  const handleExportCSV = () => {
    let csvContent = '';
    let filename = `HotelChainOS_${reportTab}_${dateFilter}.csv`;

    if (reportTab === 'discrepancy') {
      csvContent = 'Branch,Item,Unit,Expected Closing,Actual Physical,Variance,Financial Impact (INR),Remarks\n' +
        discrepancyRows.map(r => `"${r.branchName}","${r.itemName}",${r.unit},${r.expected},${r.actual},${r.diff},${r.valueImpact.toFixed(2)},"${r.remarks}"`).join('\n');
    } else if (reportTab === 'godown') {
      csvContent = 'Code,Item Name,Category,Unit,Current Stock,Min Level,Unit Cost (INR),Total Value (INR)\n' +
        items.map(i => `${i.code},"${i.name}","${i.category}",${i.unit},${i.godownStock},${i.minStock},${i.unitCost},${(i.godownStock * i.unitCost).toFixed(2)}`).join('\n');
    } else if (reportTab === 'dispatch') {
      csvContent = 'Dispatch ID,Date,Destination Branch,Status,Items Count,Dispatched By\n' +
        dispatches.map(d => {
          const b = BRANCHES.find(br => br.id === d.branchId);
          return `${d.id},${d.date},"${b?.name}",${d.status},${d.items.length},"${d.dispatchedBy}"`;
        }).join('\n');
    } else {
      csvContent = 'Branch,Tally Status,Received Value (INR),Consumed Value (INR),Expected Closing (INR),Discrepancy Value (INR)\n' +
        metrics.branchSummaries.map(b => `"${b.branch.name}",${b.tallyStatus},${b.receivedVal},${b.consumedVal},${b.expectedClosingVal},${b.discrepancyVal}`).join('\n');
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast('CSV Report Downloaded', `Exported ${filename} to your device.`);
  };

  return (
    <div className="space-y-5">
      {/* Report Type Selector & Export Controls */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-2xs">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'discrepancy', label: 'Daily Discrepancy Report' },
            { id: 'branch', label: 'Daily Branch Summary' },
            { id: 'godown', label: 'Godown Valuation Report' },
            { id: 'dispatch', label: 'Branch Dispatch Log' },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setReportTab(t.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                reportTab === t.id
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-slate-50 text-[#64748B] hover:text-[#0F172A] border border-[#E2E8F0]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            value={dateFilter}
            onChange={e => setDateFilter(e.target.value)}
            className="text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-2 bg-white"
          />
          {role !== 'Branch Manager' && (
            <select
              value={branchFilter}
              onChange={e => setBranchFilter(e.target.value)}
              className="text-xs border border-[#E2E8F0] rounded-lg px-2.5 py-2 bg-white"
            >
              <option value="All">All Branches</option>
              {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.shortName}</option>)}
            </select>
          )}
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#16A34A] hover:bg-emerald-700 text-white text-xs font-medium"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white hover:bg-slate-50 text-[#0F172A] text-xs font-medium"
          >
            <Printer className="w-3.5 h-3.5" />
            Print
          </button>
        </div>
      </div>

      {/* Report Content Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
        {reportTab === 'discrepancy' && (
          <>
            <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-[#0F172A]">Daily Stock Discrepancy & Variance Report ({dateFilter})</h2>
                <p className="text-xs text-[#64748B]">Identifies physical stock shortages and excesses across hotel kitchens</p>
              </div>
              <span className="text-xs font-semibold text-[#DC2626] bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
                {discrepancyRows.length} Variances Found
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                    <th className="py-3 px-4">Hotel Branch</th>
                    <th className="py-3 px-4">Item Name</th>
                    <th className="py-3 px-4 text-right">Expected Stock</th>
                    <th className="py-3 px-4 text-right">Actual Physical</th>
                    <th className="py-3 px-4 text-right">Shortage / Excess</th>
                    <th className="py-3 px-4 text-right">Est. Financial Impact</th>
                    <th className="py-3 px-4">Remarks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] text-sm">
                  {discrepancyRows.length === 0 ? (
                    <tr><td colSpan={7} className="py-8 text-center text-xs text-slate-400">No physical stock discrepancies recorded for this selection.</td></tr>
                  ) : (
                    discrepancyRows.map((r, i) => (
                      <tr key={i} className="hover:bg-slate-50/80">
                        <td className="py-3 px-4 font-medium text-[#0F172A]">{r.branchName}</td>
                        <td className="py-3 px-4 text-xs">{r.itemName}</td>
                        <td className="py-3 px-4 text-right text-xs font-mono">{formatQty(r.expected, r.unit)}</td>
                        <td className="py-3 px-4 text-right text-xs font-mono font-semibold">{formatQty(r.actual, r.unit)}</td>
                        <td className="py-3 px-4 text-right text-xs font-semibold">
                          <span className={r.diff < 0 ? 'text-[#DC2626]' : 'text-[#F59E0B]'}>
                            {r.diff > 0 ? `+${formatQty(r.diff, r.unit)}` : formatQty(r.diff, r.unit)}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right text-xs font-mono">
                          <span className={r.valueImpact < 0 ? 'text-[#DC2626]' : 'text-[#F59E0B]'}>
                            {formatINR(r.valueImpact)}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#64748B]">{r.remarks}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {reportTab === 'branch' && (
          <div className="overflow-x-auto">
            <div className="px-5 py-4 border-b border-[#E2E8F0]">
              <h2 className="text-base font-semibold text-[#0F172A]">Daily Branch Reconciliation Status ({dateFilter})</h2>
              <p className="text-xs text-[#64748B]">Branches with Pending tallies are explicitly flagged—never assumed zero.</p>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                  <th className="py-3 px-4">Branch Name</th>
                  <th className="py-3 px-4">Tally Status</th>
                  <th className="py-3 px-4 text-right">Received Value</th>
                  <th className="py-3 px-4 text-right">Consumed Value</th>
                  <th className="py-3 px-4 text-right">Expected Closing</th>
                  <th className="py-3 px-4 text-right">Variance Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {metrics.branchSummaries.map(b => (
                  <tr key={b.branch.id}>
                    <td className="py-3 px-4 font-medium">{b.branch.name}</td>
                    <td className="py-3 px-4 text-xs font-semibold">{b.tallyStatus}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(b.receivedVal)}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(b.consumedVal)}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(b.expectedClosingVal)}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs text-[#DC2626]">{formatINR(b.discrepancyVal)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportTab === 'godown' && (
          <div className="overflow-x-auto">
            <div className="px-5 py-4 border-b border-[#E2E8F0]">
              <h2 className="text-base font-semibold text-[#0F172A]">Central Godown Stock & Valuation Sheet</h2>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                  <th className="py-3 px-4">Code</th>
                  <th className="py-3 px-4">Item Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4 text-right">Closing Stock</th>
                  <th className="py-3 px-4 text-right">Unit Cost</th>
                  <th className="py-3 px-4 text-right">Valuation (₹)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {items.map(i => (
                  <tr key={i.id}>
                    <td className="py-3 px-4 font-mono text-xs">{i.code}</td>
                    <td className="py-3 px-4 font-medium">{i.name}</td>
                    <td className="py-3 px-4 text-xs text-[#64748B]">{i.category}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs">{formatQty(i.godownStock, i.unit)}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs">{formatINR(i.unitCost)}</td>
                    <td className="py-3 px-4 text-right font-mono text-xs font-semibold">{formatINR(i.godownStock * i.unitCost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {reportTab === 'dispatch' && (
          <div className="overflow-x-auto">
            <div className="px-5 py-4 border-b border-[#E2E8F0]">
              <h2 className="text-base font-semibold text-[#0F172A]">Branch Dispatch & Delivery Verification Report</h2>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                  <th className="py-3 px-4">Dispatch ID</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Branch</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Verified By</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-sm">
                {dispatches.map(d => {
                  const b = BRANCHES.find(br => br.id === d.branchId);
                  return (
                    <tr key={d.id}>
                      <td className="py-3 px-4 font-mono text-xs font-semibold">{d.id}</td>
                      <td className="py-3 px-4 text-xs">{d.date}</td>
                      <td className="py-3 px-4 text-xs font-medium">{b?.name}</td>
                      <td className="py-3 px-4 text-xs">{d.status}</td>
                      <td className="py-3 px-4 text-xs text-[#64748B]">{d.receivedBy || 'Awaiting Confirmation'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 15. QR MENU MANAGEMENT PAGE
// ============================================================================

function QRMenuManagementPage({ menuItems, setMenuItems, onPreviewCustomerMenu, addToast }) {
  const [selectedBranchId, setSelectedBranchId] = useState('hotel-2');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [showDishModal, setShowDishModal] = useState(false);
  const [editingDish, setEditingDish] = useState(null);

  const baseUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : 'https://hotelchain-os.demo';
  const liveMenuUrl = `${baseUrl}#/menu/${selectedBranchId}`;
  const selectedBranch = BRANCHES.find(b => b.id === selectedBranchId);

  const categories = ['All', 'Starters', 'Main Course', 'Indian Breads', 'Rice & Biryani', 'Desserts', 'Beverages'];

  const filteredMenu = menuItems.filter(m =>
    categoryFilter === 'All' || m.category === categoryFilter
  );

  const toggleAvailability = (dishId) => {
    setMenuItems(prev => prev.map(m => m.id === dishId ? { ...m, available: !m.available } : m));
    addToast('Menu Updated', 'Dish availability synced immediately to customer QR menu.');
  };

  const handleSaveDish = (dishData) => {
    if (editingDish) {
      setMenuItems(prev => prev.map(m => m.id === editingDish.id ? { ...m, ...dishData } : m));
      addToast('Dish Updated', `${dishData.name} changes live on customer QR menu.`);
      setEditingDish(null);
    } else {
      const newDish = {
        id: `MNU-${String(menuItems.length + 1).padStart(2, '0')}`,
        ...dishData,
        branches: ['hotel-1', 'hotel-2', 'hotel-3', 'hotel-4', 'hotel-5']
      };
      setMenuItems(prev => [newDish, ...prev]);
      addToast('New Dish Added', `${newDish.name} published to all branch QR menus.`);
      setShowDishModal(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top QR Code Generator & Live Preview Card */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-8 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-[#2563EB]">
            <QrCode className="w-3.5 h-3.5" /> Contactless Table QR Menu System
          </div>
          <h2 className="text-lg font-semibold text-[#0F172A]">Branch-Specific QR Codes & Live Digital Menu</h2>
          <p className="text-xs text-[#64748B] leading-relaxed max-w-2xl">
            Each hotel branch has a unique table QR URL. Any price edit or out-of-stock toggle you make below updates the customer-facing mobile menu in real time without reprinting QR standees.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div>
              <label className="block text-[11px] font-semibold text-[#64748B] uppercase mb-1">Select Branch QR</label>
              <select
                value={selectedBranchId}
                onChange={e => setSelectedBranchId(e.target.value)}
                className="text-sm font-medium border border-[#E2E8F0] rounded-lg px-3 py-2 bg-slate-50"
              >
                {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>

            <div className="flex-1 min-w-[220px]">
              <label className="block text-[11px] font-semibold text-[#64748B] uppercase mb-1">Live Customer URL</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={liveMenuUrl}
                  className="w-full text-xs font-mono bg-slate-50 border border-[#E2E8F0] rounded-lg px-3 py-2 text-slate-600"
                />
                <button
                  onClick={() => onPreviewCustomerMenu(selectedBranchId)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-medium shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Customer Menu
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: QR Standee Preview */}
        <div className="lg:col-span-4 flex flex-col items-center justify-center p-4 rounded-xl bg-slate-50 border border-[#E2E8F0]">
          <BranchQRCode url={liveMenuUrl} size={156} />
          <div className="text-xs font-semibold text-[#0F172A] mt-2.5">{selectedBranch?.shortName}</div>
          <div className="text-[11px] text-[#64748B]">Scan for Digital Restaurant Menu</div>
          <button
            onClick={() => window.print()}
            className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-[#0F172A] hover:bg-slate-50"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Table QR Standee
          </button>
        </div>
      </div>

      {/* Menu Catalog Management */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl shadow-2xs overflow-hidden">
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                  categoryFilter === cat ? 'bg-[#0F172A] text-white' : 'bg-slate-100 text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowDishModal(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] text-white text-xs font-medium hover:bg-blue-700 shrink-0"
          >
            <Plus className="w-4 h-4" />
            Add Menu Dish
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-[#E2E8F0] text-[11px] font-semibold text-[#64748B] uppercase">
                <th className="py-3 px-4">Dish Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Dietary</th>
                <th className="py-3 px-4 text-right">Price (₹)</th>
                <th className="py-3 px-4">Availability</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] text-sm">
              {filteredMenu.map(dish => (
                <tr key={dish.id} className="hover:bg-slate-50/80">
                  <td className="py-3 px-4">
                    <div className="font-medium text-[#0F172A]">{dish.name}</div>
                    <div className="text-xs text-[#64748B] line-clamp-1 max-w-md">{dish.desc}</div>
                  </td>
                  <td className="py-3 px-4 text-xs text-[#64748B]">{dish.category}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${dish.isVeg ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                      <span className={`w-2.5 h-2.5 rounded-xs border flex items-center justify-center ${dish.isVeg ? 'border-[#16A34A]' : 'border-[#DC2626]'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${dish.isVeg ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}`} />
                      </span>
                      {dish.isVeg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-xs font-semibold">{formatINR(dish.price)}</td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleAvailability(dish.id)}
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium transition-colors ${
                        dish.available
                          ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                          : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}
                    >
                      {dish.available ? 'Available' : 'Sold Out'}
                    </button>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => setEditingDish(dish)}
                      className="p-1.5 text-slate-500 hover:text-[#2563EB] rounded hover:bg-blue-50"
                      title="Edit Dish Price / Details"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Dish Modal */}
      {(showDishModal || editingDish) && (
        <DishFormModal
          dish={editingDish}
          onClose={() => { setShowDishModal(false); setEditingDish(null); }}
          onSave={handleSaveDish}
        />
      )}
    </div>
  );
}

function DishFormModal({ dish, onClose, onSave }) {
  const [name, setName] = useState(dish?.name || '');
  const [category, setCategory] = useState(dish?.category || 'Main Course');
  const [price, setPrice] = useState(dish?.price || '');
  const [isVeg, setIsVeg] = useState(dish ? dish.isVeg : true);
  const [available, setAvailable] = useState(dish ? dish.available : true);
  const [spice, setSpice] = useState(dish?.spice || 'Medium');
  const [prepTime, setPrepTime] = useState(dish?.prepTime || '15 mins');
  const [desc, setDesc] = useState(dish?.desc || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || Number(price) <= 0) return;
    onSave({ name, category, price: Number(price), isVeg, available, spice, prepTime, desc });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl border border-[#E2E8F0] max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-semibold text-[#0F172A]">{dish ? 'Edit Restaurant Dish' : 'Add New Menu Dish'}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1">Dish Name</label>
            <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Paneer Tikka Masala" className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Category</label>
              <select value={category} onChange={e => setCategory(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                <option>Starters</option>
                <option>Main Course</option>
                <option>Indian Breads</option>
                <option>Rice & Biryani</option>
                <option>Desserts</option>
                <option>Beverages</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Price (INR ₹)</label>
              <input type="number" required min="1" value={price} onChange={e => setPrice(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Dietary Type</label>
              <select value={isVeg ? 'veg' : 'nonveg'} onChange={e => setIsVeg(e.target.value === 'veg')} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                <option value="veg">Pure Vegetarian</option>
                <option value="nonveg">Non-Vegetarian</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#64748B] mb-1">Availability</label>
              <select value={available ? 'yes' : 'no'} onChange={e => setAvailable(e.target.value === 'yes')} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white">
                <option value="yes">Available Now</option>
                <option value="no">Sold Out</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1">Appetizing Description</label>
            <textarea rows={2} required value={desc} onChange={e => setDesc(e.target.value)} className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg" />
          </div>
          <div className="pt-2 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 text-sm font-medium bg-[#2563EB] text-white rounded-lg hover:bg-blue-700">Save Dish</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 16. CUSTOMER-FACING QR DIGITAL RESTAURANT MENU (PUBLIC VIEW)
// ============================================================================

function CustomerQRMenuView({ branch, menuItems, onBackToAdmin, onSwitchBranch }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Starters', 'Main Course', 'Indian Breads', 'Rice & Biryani', 'Desserts', 'Beverages'];

  const displayedDishes = menuItems.filter(d => {
    if (selectedCategory !== 'All' && d.category !== selectedCategory) return false;
    if (vegOnly && !d.isVeg) return false;
    if (searchQuery && !d.name.toLowerCase().includes(searchQuery.toLowerCase()) && !d.desc.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  // Clean architectural SVG food illustration placeholder per category
  const CategoryArtwork = ({ category }) => (
    <div className="w-20 h-20 rounded-xl bg-amber-50 border border-amber-200/70 flex flex-col items-center justify-center shrink-0 text-amber-800">
      <UtensilsCrossed className="w-6 h-6 text-amber-700 mb-1" />
      <span className="text-[9px] font-semibold uppercase tracking-wider text-center px-1">{category.split(' ')[0]}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Subtle Demo Admin Return Bar */}
      <div className="bg-[#111827] text-white px-4 py-2 text-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-blue-600 font-semibold">QR Menu Preview</span>
          <select
            value={branch.id}
            onChange={e => onSwitchBranch(e.target.value)}
            className="bg-slate-800 text-white border border-slate-700 rounded px-2 py-0.5 text-xs"
          >
            {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.shortName}</option>)}
          </select>
        </div>
        <button onClick={onBackToAdmin} className="text-blue-300 hover:text-white font-medium underline">
          ← Back to Admin Dashboard
        </button>
      </div>

      {/* Mobile-First Restaurant Header & Hero */}
      <div className="max-w-xl w-full mx-auto bg-white min-h-screen shadow-xs border-x border-[#E2E8F0] flex flex-col">
        <div className="bg-[#0F172A] text-white p-6">
          <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold">Fine Indian Dining</div>
          <h1 className="text-2xl font-bold mt-1">{branch.name}</h1>
          <p className="text-xs text-slate-300 mt-1">{branch.address} • Table Digital Menu</p>

          {/* Search & Veg Filter */}
          <div className="mt-4 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search biryani, paneer, naan..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded-lg bg-slate-800/90 border border-slate-700 text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400"
              />
            </div>
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-colors shrink-0 ${
                vegOnly ? 'bg-[#16A34A] border-[#16A34A] text-white' : 'bg-slate-800 border-slate-700 text-slate-300'
              }`}
            >
              Veg Only
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="px-4 py-3 border-b border-[#E2E8F0] bg-white sticky top-0 z-10 overflow-x-auto flex gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-slate-100 text-[#64748B] hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dish Cards List */}
        <div className="p-4 space-y-3.5 flex-1">
          {displayedDishes.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#64748B]">No dishes match your filter.</div>
          ) : (
            displayedDishes.map(dish => (
              <div
                key={dish.id}
                className={`p-3.5 rounded-xl border border-[#E2E8F0] bg-white flex gap-3.5 items-start ${!dish.available ? 'opacity-60' : ''}`}
              >
                <CategoryArtwork category={dish.category} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${dish.isVeg ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                      <span className={`w-3 h-3 rounded-xs border flex items-center justify-center ${dish.isVeg ? 'border-[#16A34A]' : 'border-[#DC2626]'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${dish.isVeg ? 'bg-[#16A34A]' : 'bg-[#DC2626]'}`} />
                      </span>
                      {dish.isVeg ? 'VEG' : 'NON-VEG'}
                    </span>
                    {!dish.available && (
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        Currently Unavailable
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mt-0.5">{dish.name}</h3>
                  <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{dish.desc}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-sm font-bold text-[#0F172A]">{formatINR(dish.price)}</span>
                    <span className="text-[11px] text-slate-400">{dish.prepTime} • {dish.spice}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Subtle Footer */}
        <footer className="py-5 px-4 border-t border-[#E2E8F0] bg-slate-50 text-center">
          <div className="text-xs font-medium text-[#64748B]">View-Only Digital Menu • Please inform your server for allergies</div>
          <div className="text-[11px] text-slate-400 mt-1">Powered by <strong>HotelChain OS</strong></div>
        </footer>
      </div>
    </div>
  );
}

// ============================================================================
// 17. GUIDED SALES PRESENTATION WALKTHROUGH ("SEE HOW IT WORKS")
// ============================================================================

function GuidedWalkthroughPage({
  items, dispatches, tallies, onNavigate, setRole, setAssignedBranchId,
  onRecordPurchase, onCreateDispatch, onConfirmReceipt, setTallies,
  onOpenCustomerMenu, onResetDemo, addToast
}) {
  const [completedSteps, setCompletedSteps] = useState([]);
  const [lastCreatedDispatchId, setLastCreatedDispatchId] = useState(null);

  const markDone = (stepIdx) => {
    setCompletedSteps(prev => prev.includes(stepIdx) ? prev : [...prev, stepIdx]);
  };

  const riceItem = items.find(i => i.id === 'ITM-001');

  const steps = [
    {
      title: '1. Inspect Central Godown Inventory',
      desc: `Verify current Basmati Rice stock in Pune Central Godown (Currently ${formatQty(riceItem?.godownStock, 'kg')}).`,
      actionLabel: 'Open Godown Inventory',
      run: () => {
        setRole('Owner');
        markDone(0);
        onNavigate('godown');
      }
    },
    {
      title: '2. Receive 100 kg Basmati Rice from Supplier',
      desc: 'Execute an actual supplier purchase from Pune Wholesale Traders (+100 kg added to central godown).',
      actionLabel: 'Execute +100 kg Purchase',
      run: () => {
        onRecordPurchase({
          supplier: 'Pune Wholesale Traders',
          invoiceNo: 'DEMO-8801',
          date: TODAY,
          itemId: 'ITM-001',
          qty: 100,
          rate: 68,
          notes: 'Live client demo restock'
        });
        markDone(1);
      }
    },
    {
      title: '3. Dispatch 20 kg Rice to Hotel 2 (Hinjewadi)',
      desc: 'Deduct 20 kg from godown and place shipment In Transit to Hotel 2.',
      actionLabel: 'Execute 20 kg Dispatch',
      run: () => {
        const newId = onCreateDispatch({
          branchId: 'hotel-2',
          date: TODAY,
          notes: 'Live demo dispatch van',
          items: [{ itemId: 'ITM-001', qty: 20 }]
        });
        setLastCreatedDispatchId(newId);
        markDone(2);
      }
    },
    {
      title: '4. Switch Role to Hotel 2 Branch Manager',
      desc: 'Demonstrate role-based access control: branch managers only see their assigned hotel.',
      actionLabel: 'Switch to Hotel 2 Manager',
      run: () => {
        setRole('Branch Manager');
        setAssignedBranchId('hotel-2');
        markDone(3);
        addToast('Role Switched', 'Now viewing system as Sneha Deshmukh (Hotel 2 Manager).', 'info');
      }
    },
    {
      title: '5. Confirm Receipt of 20 kg at Hotel 2',
      desc: 'Verify delivery at the hotel dock so stock officially enters Hotel 2 kitchen ledger.',
      actionLabel: 'Confirm 20 kg Receipt',
      run: () => {
        const targetId = lastCreatedDispatchId || dispatches.find(d => d.branchId === 'hotel-2' && d.status === 'Pending Receipt')?.id;
        if (targetId) {
          onConfirmReceipt(targetId, [{ itemId: 'ITM-001', receivedQty: 20 }], 'Sneha Deshmukh');
        } else {
          addToast('Already Confirmed', 'All Hotel 2 dispatches are confirmed.', 'info');
        }
        markDone(4);
      }
    },
    {
      title: '6. Log Daily Consumption (12 kg) & Physical Closing Count',
      desc: 'Simulate end-of-day kitchen consumption and physical shelf verification (with a 2 kg shortage) in Daily Stock Tally.',
      actionLabel: 'Populate Tally & Open Screen',
      run: () => {
        const key = `hotel-2_${TODAY}`;
        setTallies(prev => {
          const existing = prev[key];
          const curRice = existing?.rows?.['ITM-001'] || { opening: 30, received: 20, consumed: 0, wastage: 0, physical: null, remarks: '' };
          const newConsumed = Number(((curRice.consumed || 0) + 12).toFixed(3));
          const expected = (curRice.opening || 0) + (curRice.received || 0) - newConsumed - (curRice.wastage || 0);
          return {
            ...prev,
            [key]: {
              ...existing,
              status: 'Draft',
              rows: {
                ...existing.rows,
                'ITM-001': {
                  ...curRice,
                  consumed: newConsumed,
                  physical: Math.max(0, expected - 2),
                  remarks: '2 kg shortage flagged during demo count'
                }
              }
            }
          };
        });
        markDone(5);
        onNavigate('tally');
      }
    },
    {
      title: '7. Switch Back to Owner & View End-of-Day Discrepancy Report',
      desc: 'Inspect how the owner immediately spots Hotel 2’s shortage across all branches.',
      actionLabel: 'View Owner Discrepancy Report',
      run: () => {
        setRole('Owner');
        markDone(6);
        onNavigate('reports');
      }
    },
    {
      title: '8. Open Hotel 2 Customer QR Restaurant Menu',
      desc: 'Launch the mobile-first contactless menu that diners see when scanning their table QR code.',
      actionLabel: 'Launch Live QR Menu',
      run: () => {
        markDone(7);
        onOpenCustomerMenu('hotel-2');
      }
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-[#2563EB] mb-2">
            Client Demonstration Guide
          </span>
          <h2 className="text-xl font-bold text-[#0F172A]">See How HotelChain OS Works End-to-End</h2>
          <p className="text-xs text-[#64748B] mt-1">
            Each button executes real transactions in the live application state—not a static slideshow.
          </p>
        </div>
        <button
          onClick={() => {
            onResetDemo();
            setCompletedSteps([]);
            setLastCreatedDispatchId(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0F172A] shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Walkthrough Data
        </button>
      </div>

      <div className="space-y-3">
        {steps.map((step, idx) => {
          const isDone = completedSteps.includes(idx);
          return (
            <div
              key={idx}
              className={`bg-white border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                isDone ? 'border-emerald-200 bg-emerald-50/20' : 'border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                  isDone ? 'bg-[#16A34A] text-white' : 'bg-slate-100 text-[#0F172A]'
                }`}>
                  {isDone ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#0F172A]">{step.title}</h3>
                  <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">{step.desc}</p>
                </div>
              </div>

              <button
                onClick={step.run}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-medium shrink-0"
              >
                <span>{step.actionLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 18. SETTINGS & DEMO CONFIGURATION PAGE
// ============================================================================

function SettingsPage({ role, setRole, assignedBranchId, setAssignedBranchId, onResetDemo }) {
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-2xs space-y-4">
        <h2 className="text-base font-semibold text-[#0F172A]">Demo Environment & Role Configuration</h2>
        <p className="text-xs text-[#64748B]">
          Switch roles to preview permission boundaries between the Hotel Chain Owner, Central Godown Manager, and individual Hotel Branch Managers.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1">Active User Role</label>
            <select
              value={role}
              onChange={e => setRole(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
            >
              <option value="Owner">Owner / Super Admin (Full Access)</option>
              <option value="Godown Manager">Godown Manager (Warehouse & Dispatch)</option>
              <option value="Branch Manager">Branch Manager (Single Hotel Tally)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#64748B] mb-1">Assigned Branch (For Branch Manager Role)</label>
            <select
              value={assignedBranchId}
              onChange={e => setAssignedBranchId(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
            >
              {BRANCHES.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-2xs space-y-3">
        <h3 className="text-base font-semibold text-[#0F172A]">Hospitality Network Topology</h3>
        <div className="divide-y divide-[#E2E8F0] text-xs">
          <div className="py-2.5 flex justify-between">
            <span className="font-medium text-[#0F172A]">Central Supply Warehouse</span>
            <span className="text-[#64748B]">Pune Central Godown (Market Yard, Gultekdi)</span>
          </div>
          {BRANCHES.map(b => (
            <div key={b.id} className="py-2.5 flex justify-between">
              <span className="font-medium text-[#0F172A]">{b.name}</span>
              <span className="text-[#64748B]">Mgr: {b.manager} • {b.phone}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reset Demo Data */}
      <div className="bg-white border border-red-200 rounded-xl p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-[#DC2626]">Reset Demonstration Data</h3>
          <p className="text-xs text-[#64748B] mt-0.5">
            Clears localStorage modifications and restores the 25 seeded inventory items, dispatches, tallies, and QR menus.
          </p>
        </div>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="px-4 py-2 rounded-lg bg-[#DC2626] hover:bg-red-700 text-white text-xs font-semibold shrink-0"
          >
            Reset Demo Data
          </button>
        ) : (
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={() => setConfirmReset(false)} className="px-3 py-2 text-xs text-slate-600 border border-slate-200 rounded-lg">
              Cancel
            </button>
            <button
              onClick={() => { onResetDemo(); setConfirmReset(false); }}
              className="px-3 py-2 text-xs font-semibold bg-[#DC2626] text-white rounded-lg"
            >
              Confirm Wipe & Restore
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  Search,
  X,
  ChevronDown,
  ChevronRight,
  Loader2,
  Maximize2,
} from 'lucide-react';
import { getReports, getDepartments, getBuildings } from '../api/admin';
import Badge from '../components/Badge';
import Card from '../components/Card';
import Modal from '../components/Modal';
import Button from '../components/Button';

// Base facility & electrical hardware common across all campus labs
const COMMON_LAB_FACILITIES = [
  { value: 'Ceiling / Wall Air Conditioner (AC)', label: 'Ceiling / Wall Air Conditioner (AC)' },
  { value: 'Ceiling / Wall Fan', label: 'Ceiling / Wall Fan' },
  { value: 'Tubelight / LED Panel Lighting', label: 'Tubelight / LED Panel Lighting' },
  { value: 'Ceiling Projector / Smart Screen', label: 'Ceiling Projector / Smart Screen' },
  { value: 'Central UPS / Power Backup Inverter', label: 'Central UPS / Power Backup Inverter' },
  { value: 'Power Extension Strip / Spike Buster / Switchboard', label: 'Power Strip / Switchboard' },
  { value: 'LAN / Ethernet Wall Port & Network Switch', label: 'LAN Wall Port / Network Switch' },
  { value: 'Exhaust Fan / Lab Ventilation Unit', label: 'Exhaust Fan / Lab Ventilation Unit' },
];

// Comprehensive catalogue of devices
const ALL_DEVICES_LIST = [
  { value: 'CPU / Computer Workstation', label: 'CPU / Computer Workstation' },
  { value: 'Display Monitor', label: 'Display Monitor' },
  { value: 'Computer Keyboard', label: 'Computer Keyboard' },
  { value: 'Optical Mouse', label: 'Optical Mouse' },
  { value: 'GPU Deep Learning Workstation (NVIDIA / CUDA)', label: 'GPU Deep Learning Workstation (NVIDIA / CUDA)' },
  { value: 'High-Resolution Visual Display Monitor', label: 'High-Resolution Visual Display Monitor' },
  { value: 'AI Edge Device (NVIDIA Jetson / Raspberry Pi)', label: 'AI Edge Device (NVIDIA Jetson / Raspberry Pi)' },
  { value: 'Computer Vision Depth Camera / LiDAR Sensor', label: 'Computer Vision Depth Camera / LiDAR Sensor' },
  { value: 'Digital Storage Oscilloscope (DSO)', label: 'Digital Storage Oscilloscope (DSO)' },
  { value: 'Function / Signal Generator (AFG/RF)', label: 'Function / Signal Generator (AFG / RF)' },
  { value: 'Regulated DC Power Supply (RPS)', label: 'Regulated DC Power Supply (RPS)' },
  { value: 'Digital Multimeter (DMM)', label: 'Digital Multimeter (DMM)' },
  { value: 'FPGA / CPLD Development Board', label: 'FPGA / CPLD Development Board' },
  { value: '8085 / 8086 Microprocessor Trainer Kit', label: '8085 / 8086 Microprocessor Trainer Kit' },
  { value: 'Microcontroller (8051 / ARM / PIC / STM32) Trainer Kit', label: 'Microcontroller Trainer Kit' },
  { value: 'VLSI CAD Workstation & Hardware Emulator', label: 'VLSI CAD Workstation & Hardware Emulator' },
  { value: 'Soldering Station & De-soldering Tool', label: 'Soldering Station & De-soldering Tool' },
  { value: '3D Printer / Rapid Prototyping Machine', label: '3D Printer / Rapid Prototyping Machine' },
  { value: 'Robotic Arm / Articulated Manipulator', label: 'Robotic Arm / Articulated Manipulator' },
  { value: 'PLC (Programmable Logic Controller) Trainer Kit', label: 'PLC (Programmable Logic Controller) Trainer Kit' },
  { value: 'SCADA Workstation & HMI Touch Panel', label: 'SCADA Workstation & HMI Touch Panel' },
  { value: 'EV Motor (BLDC/PMSM) & Controller Test Bench', label: 'EV Motor (BLDC/PMSM) Test Bench' },
  { value: 'Battery Management System (BMS) Test Rig', label: 'Battery Management System (BMS) Test Rig' },
  { value: 'Li-Ion Battery Pack Testing & Cycler Station', label: 'Li-Ion Battery Pack Testing Station' },
  { value: 'AC / DC Motor-Generator (MG) Set', label: 'AC / DC Motor-Generator (MG) Set' },
  { value: '1-Phase / 3-Phase Auto-Transformer (Variac)', label: '1-Phase / 3-Phase Auto-Transformer (Variac)' },
  { value: 'Universal Testing Machine (UTM) Digital Console', label: 'Universal Testing Machine (UTM)' },
  { value: 'Compression Testing Machine (CTM)', label: 'Compression Testing Machine (CTM)' },
  { value: 'Electronic Total Station (Digital Theodolite)', label: 'Electronic Total Station (Theodolite)' },
  { value: 'UV-Visible Spectrophotometer', label: 'UV-Visible Spectrophotometer' },
  { value: 'Digital pH / Ion Meter', label: 'Digital pH / Ion Meter' },
  { value: 'HPLC / Chromatography System Console', label: 'HPLC / Chromatography System' },
  { value: 'PCR (Thermal Cycler) Machine', label: 'PCR (Thermal Cycler) Machine' },
  { value: 'Gel Electrophoresis Power Supply Unit', label: 'Gel Electrophoresis Power Supply' },
  { value: 'Compound Trinocular Research Microscope', label: 'Compound Trinocular Research Microscope' },
  { value: 'ECG / EKG Patient Simulator & Monitor', label: 'ECG / EKG Patient Simulator & Monitor' },
  { value: 'Digital Pulse Oximeter & Multi-Para Patient Monitor', label: 'Digital Pulse Oximeter & Patient Monitor' },
  { value: 'DSLR / 4K Cinema Camera & Camcorder', label: 'DSLR / 4K Cinema Camera & Camcorder' },
  { value: 'Studio Condenser Microphone & Preamp', label: 'Studio Condenser Microphone & Preamp' },
  { value: 'Audio Mixing Console & USB Audio Interface', label: 'Audio Mixing Console & Audio Interface' },
  { value: 'VR Headset (Meta Quest / HTC Vive)', label: 'VR Headset (Meta Quest / HTC Vive)' },
  { value: 'He-Ne / Diode Laser Source & Optical Rail', label: 'He-Ne / Diode Laser Source & Optical Rail' },
  { value: 'Michelson Interferometer Optical Bench', label: 'Michelson Interferometer Optical Bench' },
  { value: 'Smart Soldering & Desoldering Workstation', label: 'Smart Soldering & Desoldering Workstation' },
  { value: 'Laser Cutting & Engraving Machine', label: 'Laser Cutting & Engraving Machine' },
  { value: 'LAN / Ethernet Cable', label: 'LAN / Ethernet Cable' },
  { value: 'HDMI / DisplayPort Cable', label: 'HDMI / DisplayPort Cable' },
  { value: 'Network Switch / Patch Panel', label: 'Network Switch / Patch Panel' },
  { value: 'Server Rack Mount / Dedicated Server', label: 'Server Rack Mount / Dedicated Server' },
  { value: 'Lab WiFi Access Point Router', label: 'Lab WiFi Access Point Router' },
];

export default function AllReportsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters State from URL params
  const statusParam = searchParams.get('status') || '';
  const searchParam = searchParams.get('search') || '';
  const buildingParam = searchParams.get('buildingId') || '';
  const departmentParam = searchParams.get('department') || '';
  const deviceTypeParam = searchParams.get('deviceType') || '';
  const dateFromParam = searchParams.get('dateFrom') || '';
  const dateToParam = searchParams.get('dateTo') || '';
  const sortByParam = searchParams.get('sortBy') || 'status_workflow';
  const sortOrderParam = searchParams.get('sortOrder') || 'asc';
  const pageParam = parseInt(searchParams.get('page') || '1', 10);

  // Local Data State
  const [reports, setReports] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 20, totalPages: 1, totalReports: 0 });
  const [departments, setDepartments] = useState([]);
  const [buildings, setBuildings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [previewPhoto, setPreviewPhoto] = useState(null);

  // Local Search Input
  const [searchInput, setSearchInput] = useState(searchParam);

  // Available equipment options
  const availableEquipment = useMemo(() => {
    return [...COMMON_LAB_FACILITIES, ...ALL_DEVICES_LIST];
  }, []);

  const apiBase = import.meta.env.VITE_API_BASE_URL
    ? import.meta.env.VITE_API_BASE_URL.replace('/api/v1', '')
    : 'http://localhost:5000';

  const getFullImageUrl = (url) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    return `${apiBase}${url}`;
  };

  // Fetch reference dropdown options
  useEffect(() => {
    async function loadFiltersData() {
      try {
        const [depts, bldgs] = await Promise.all([getDepartments(), getBuildings()]);
        setDepartments(depts || []);
        setBuildings(bldgs || []);
      } catch {
        // Suppress reference load warning
      }
    }
    loadFiltersData();
  }, []);

  // Fetch reports list matching active filters
  const loadReports = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = {
        page: pageParam,
        limit: 15,
        sortBy: sortByParam,
        sortOrder: sortOrderParam,
      };

      if (statusParam) params.status = statusParam;
      if (searchParam) params.search = searchParam;
      if (buildingParam) params.buildingId = buildingParam;
      if (departmentParam) params.department = departmentParam;
      if (deviceTypeParam) params.deviceType = deviceTypeParam;
      if (dateFromParam) params.dateFrom = dateFromParam;
      if (dateToParam) params.dateTo = dateToParam;

      const data = await getReports(params);
      setReports(data.reports || []);
      setPagination(data.pagination || { page: 1, limit: 15, totalPages: 1, totalReports: 0 });
    } catch (err) {
      setError(err.message || 'Failed to fetch reports.');
    } finally {
      setLoading(false);
    }
  }, [
    statusParam,
    searchParam,
    buildingParam,
    departmentParam,
    deviceTypeParam,
    dateFromParam,
    dateToParam,
    sortByParam,
    sortOrderParam,
    pageParam,
  ]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  // Update query params helper
  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) {
      next.set(key, value);
    } else {
      next.delete(key);
    }
    next.set('page', '1'); // Reset to page 1 on filter change
    setSearchParams(next);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilter('search', searchInput.trim());
  };

  const clearFilters = () => {
    setSearchInput('');
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = Boolean(
    statusParam ||
    searchParam ||
    buildingParam ||
    departmentParam ||
    deviceTypeParam ||
    dateFromParam ||
    dateToParam
  );

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Search & Filter Controls */}
      <div className="bg-surface-container-lowest p-5 rounded-2xl border border-on-background/10 shadow-subtle space-y-4">
        {/* Top Summary & Clear Action */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xl font-mono font-semibold text-on-background tabular-nums">
              {pagination.totalReports}
            </span>
            <span className="text-[15px] font-sans font-medium text-on-surface-variant">
              {pagination.totalReports === 1 ? 'report found' : 'reports found'}
            </span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-sm font-headline font-semibold text-status-rejected hover:bg-red-100/70 px-3.5 min-h-[38px] rounded-lg bg-red-50 border border-status-rejected/25 transition-colors shrink-0"
            >
              <X className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          )}
        </div>

        {/* Search Bar & Sort */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <form onSubmit={handleSearchSubmit} className="relative flex-grow">
            <Search
              className="w-[18px] h-[18px] text-on-surface-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Search student code, asset tag, room, building, or device"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-10 min-h-[44px] text-[15px] font-sans rounded-lg border border-on-background/15 bg-surface-container-lowest text-on-background hover:border-on-background/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-[border-color,box-shadow] placeholder:text-on-surface-muted"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => {
                  setSearchInput('');
                  updateFilter('search', '');
                }}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-on-surface-muted hover:text-on-background w-8 h-8 flex items-center justify-center rounded-md hover:bg-surface-container"
              >
                <X className="w-4 h-4" strokeWidth={1.6} />
              </button>
            )}
          </form>

          {/* Sort Dropdown */}
          <div className="relative shrink-0 md:w-64 group">
            <select
              value={`${sortByParam}_${sortOrderParam}`}
              onChange={(e) => {
                const [sb, so] = e.target.value.split('_');
                const next = new URLSearchParams(searchParams);
                next.set('sortBy', sb);
                next.set('sortOrder', so);
                next.set('page', '1');
                setSearchParams(next);
              }}
              aria-label="Sort reports"
              className="w-full appearance-none text-sm font-headline font-medium pl-3.5 pr-10 min-h-[44px] rounded-lg border border-on-background/15 bg-surface-container-lowest text-on-background hover:border-on-background/30 focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-[border-color,box-shadow] cursor-pointer"
            >
              <option value="status_workflow_asc">Sort: Open first</option>
              <option value="createdAt_desc">Sort: Newest first</option>
              <option value="createdAt_asc">Sort: Oldest first</option>
              <option value="reportCount_desc">Sort: Most reported</option>
            </select>
            <ChevronDown
              className="w-4 h-4 text-on-surface-muted group-hover:text-on-background absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none transition-colors"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* 4 Structured Filter Dropdowns */}
        <div className="pt-4 border-t border-on-background/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* 1. Status Filter */}
          <div className="space-y-1.5">
            <label htmlFor="filterStatus" className="text-[13px] font-headline font-semibold text-on-surface-variant block">
              Status
            </label>
            <div className="relative group">
              <select
                id="filterStatus"
                value={statusParam}
                onChange={(e) => updateFilter('status', e.target.value)}
                className={`w-full appearance-none text-sm font-sans pl-3.5 pr-9 min-h-[42px] rounded-lg border transition-[border-color,box-shadow] cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
                  statusParam
                    ? 'border-primary bg-primary/[0.06] text-primary font-semibold'
                    : 'border-on-background/15 bg-surface-container-lowest text-on-background hover:border-on-background/30'
                }`}
              >
                <option value="">All statuses</option>
                <option value="open">Open</option>
                <option value="in_progress">In progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
              <ChevronDown
                className="w-4 h-4 text-on-surface-muted group-hover:text-on-background absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 2. Department Filter */}
          <div className="space-y-1.5">
            <label htmlFor="filterDepartment" className="text-[13px] font-headline font-semibold text-on-surface-variant block">
              Department
            </label>
            <div className="relative group">
              <select
                id="filterDepartment"
                value={departmentParam}
                onChange={(e) => updateFilter('department', e.target.value)}
                className={`w-full appearance-none text-sm font-sans pl-3.5 pr-9 min-h-[42px] rounded-lg border truncate transition-[border-color,box-shadow] cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
                  departmentParam
                    ? 'border-primary bg-primary/[0.06] text-primary font-semibold'
                    : 'border-on-background/15 bg-surface-container-lowest text-on-background hover:border-on-background/30'
                }`}
              >
                <option value="">All departments</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.name}>
                    {d.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-on-surface-muted group-hover:text-on-background absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 3. Campus Building Filter */}
          <div className="space-y-1.5">
            <label htmlFor="filterBuilding" className="text-[13px] font-headline font-semibold text-on-surface-variant block">
              Building
            </label>
            <div className="relative group">
              <select
                id="filterBuilding"
                value={buildingParam}
                onChange={(e) => updateFilter('buildingId', e.target.value)}
                className={`w-full appearance-none text-sm font-sans pl-3.5 pr-9 min-h-[42px] rounded-lg border truncate transition-[border-color,box-shadow] cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
                  buildingParam
                    ? 'border-primary bg-primary/[0.06] text-primary font-semibold'
                    : 'border-on-background/15 bg-surface-container-lowest text-on-background hover:border-on-background/30'
                }`}
              >
                <option value="">All buildings</option>
                {buildings.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-on-surface-muted group-hover:text-on-background absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* 4. Equipment Filter */}
          <div className="space-y-1.5">
            <label htmlFor="filterEquipment" className="text-[13px] font-headline font-semibold text-on-surface-variant block">
              Equipment
            </label>
            <div className="relative group">
              <select
                id="filterEquipment"
                value={deviceTypeParam}
                onChange={(e) => updateFilter('deviceType', e.target.value)}
                className={`w-full appearance-none text-sm font-sans pl-3.5 pr-9 min-h-[42px] rounded-lg border truncate transition-[border-color,box-shadow] cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none ${
                  deviceTypeParam
                    ? 'border-primary bg-primary/[0.06] text-primary font-semibold'
                    : 'border-on-background/15 bg-surface-container-lowest text-on-background hover:border-on-background/30'
                }`}
              >
                <option value="">All equipment</option>
                {availableEquipment.map((dt) => (
                  <option key={dt.value} value={dt.value}>
                    {dt.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="w-4 h-4 text-on-surface-muted group-hover:text-on-background absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-50/70 border border-status-rejected/25 text-status-rejected text-sm font-medium">
          {error}
        </div>
      )}

      {/* Reports Table Card */}
      <Card bodyClassName="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/70 border-b border-on-background/10 text-sm font-headline font-semibold text-on-surface-variant">
                <th className="py-3.5 px-6">Photo</th>
                <th className="py-3.5 px-6">Equipment</th>
                <th className="py-3.5 px-6">Location</th>
                <th className="py-3.5 px-6">Reports</th>
                <th className="py-3.5 px-6">Status</th>
                <th className="py-3.5 px-6">Logged</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-on-background/10 text-[15px] font-sans text-on-background">
              {loading ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center text-on-surface-muted">
                    <Loader2 className="w-6 h-6 animate-spin text-primary mx-auto mb-2.5" strokeWidth={1.5} />
                    <p className="text-sm font-headline font-medium">Loading reports</p>
                  </td>
                </tr>
              ) : reports.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-16 text-center text-on-surface-variant">
                    <p className="font-headline font-semibold text-lg text-on-background mb-1">
                      No matching reports
                    </p>
                    <p className="text-sm text-on-surface-muted">
                      Try clearing filters or changing search terms
                    </p>
                  </td>
                </tr>
              ) : (
                reports.map((report) => (
                  <tr
                    key={report.id}
                    className="hover:bg-surface-container-low/60 transition-colors cursor-pointer"
                    onClick={() => navigate(`/reports/${report.id}`)}
                  >
                    <td className="py-4 px-6" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => setPreviewPhoto(getFullImageUrl(report.photoUrl))}
                        className="relative w-12 h-12 rounded-lg bg-surface-container overflow-hidden border border-on-background/10 group block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                        aria-label={`Enlarge ${report.deviceType} evidence photo`}
                      >
                        <img
                          src={getFullImageUrl(report.photoUrl)}
                          alt="Device thumbnail"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                        />
                        <span className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                          <Maximize2 className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                      </button>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-headline font-semibold text-base text-on-background capitalize block leading-snug">
                        {report.deviceType}
                      </span>
                      <span className="font-mono text-sm text-on-surface-muted tabular-nums mt-0.5 block">
                        {report.deviceNumber || 'Missing asset tag'}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span className="font-medium text-[15px] text-on-background block">
                        {report.buildingName} · Room <span className="tabular-nums">{report.roomName}</span>
                      </span>
                      {report.labType && (
                        <span className="text-sm text-on-surface-muted block mt-0.5 max-w-[260px] truncate">
                          {report.labType}
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      {report.reportCount > 1 ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-sm font-mono font-semibold tabular-nums bg-red-50/80 text-status-rejected border border-status-rejected/20">
                          {report.reportCount} reports
                        </span>
                      ) : (
                        <span className="text-sm font-mono text-on-surface-muted tabular-nums">
                          1 report
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <Badge status={report.status} />
                    </td>
                    <td className="py-4 px-6 text-sm font-mono tabular-nums text-on-surface-muted whitespace-nowrap">
                      {new Date(report.createdAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <Link
                        to={`/reports/${report.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 px-3.5 min-h-[38px] rounded-lg bg-surface-container-lowest border border-on-background/15 text-on-background text-sm font-headline font-semibold hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                      >
                        <span>Open</span>
                        <ChevronRight className="w-4 h-4" strokeWidth={1.6} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="px-6 py-4 border-t border-on-background/10 flex flex-col sm:flex-row justify-between items-center gap-3 bg-surface-container-lowest">
          <span className="text-sm font-sans text-on-surface-variant tabular-nums">
            Showing <strong className="font-semibold text-on-background">{reports.length}</strong> of{' '}
            <strong className="font-semibold text-on-background">{pagination.totalReports}</strong> reports
          </span>

          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              disabled={pagination.page <= 1 || loading}
              onClick={() => updateFilter('page', (pagination.page - 1).toString())}
            >
              Previous
            </Button>
            <span className="text-sm font-mono tabular-nums text-on-surface-variant px-2">
              Page {pagination.page} of {pagination.totalPages || 1}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={pagination.page >= pagination.totalPages || loading}
              onClick={() => updateFilter('page', (pagination.page + 1).toString())}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* Photo Preview Modal */}
      <Modal
        isOpen={Boolean(previewPhoto)}
        onClose={() => setPreviewPhoto(null)}
        title="Evidence photo"
        maxWidth="max-w-2xl"
      >
        {previewPhoto && (
          <div className="flex flex-col items-center">
            <img
              src={previewPhoto}
              alt="Full evidence"
              className="max-h-[70vh] w-auto object-contain rounded-xl border border-on-background/10"
            />
          </div>
        )}
      </Modal>
    </div>
  );
}

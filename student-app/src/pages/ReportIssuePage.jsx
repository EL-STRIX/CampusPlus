import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Video } from 'lucide-react';
import { getDepartments, submitFaultReport } from '../api/reports';
import {
  FALLBACK_DEPARTMENTS,
  getDevicesForDepartmentAndStream,
  YEAR_SEMESTER_OPTIONS,
} from '../constants/referenceCatalog';
import Button from '../components/Button';
import { Input, Select, Textarea } from '../components/FormField';
import CameraCapture from '../components/CameraCapture';

export default function ReportIssuePage() {
  const navigate = useNavigate();

  // Reference Data State (seeded with fallback catalog so dropdowns always populate)
  const [departments, setDepartments] = useState(FALLBACK_DEPARTMENTS);

  // Form Fields
  const [studentCode, setStudentCode] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedStream, setSelectedStream] = useState('');
  const [customDepartment, setCustomDepartment] = useState('');
  const [customStream, setCustomStream] = useState('');
  const [yearSemester, setYearSemester] = useState('');
  const [buildingName, setBuildingName] = useState('');
  const [roomName, setRoomName] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [customDeviceType, setCustomDeviceType] = useState('');
  const [deviceNumber, setDeviceNumber] = useState('');
  const [numberNotVisible, setNumberNotVisible] = useState(false);
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Photo Upload State (Camera Only)
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);

  // Status & Validation
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const selectedDeptRef = useRef(selectedDept);
  selectedDeptRef.current = selectedDept;

  // Sync departments from backend API when available; preserve in-progress selection if API names differ
  useEffect(() => {
    let active = true;
    async function syncDepartments() {
      try {
        const deptsData = await getDepartments();
        if (active && Array.isArray(deptsData) && deptsData.length > 0) {
          setDepartments((prev) => {
            const picked = selectedDeptRef.current;
            if (picked && picked !== 'OTHER' && !deptsData.some((d) => d.name === picked)) {
              const existing = prev.find((d) => d.name === picked);
              if (existing) return [...deptsData, existing];
            }
            return deptsData;
          });
        }
      } catch {
        // Fallback catalog already populates Department and Stream dropdowns
      }
    }
    syncDepartments();
    return () => {
      active = false;
    };
  }, []);

  // Compute cascading streams based on selected department
  const currentDeptObj = departments.find((d) => d.name === selectedDept);
  const availableStreams = currentDeptObj
    ? [
        ...(currentDeptObj.streams || []).map((s) => ({ value: s.name, label: s.name })),
        { value: 'OTHER_STREAM', label: 'Other Specialization (Specify Manually)' },
      ]
    : [];

  // Compute dynamic equipment & device groups based on selected Department and Stream/Branch
  const availableDeviceCatalog = useMemo(() => {
    const deptToUse = selectedDept === 'OTHER' ? customDepartment : selectedDept;
    const streamToUse = selectedStream === 'OTHER_STREAM' ? customStream : selectedStream;
    return getDevicesForDepartmentAndStream(deptToUse, streamToUse);
  }, [selectedDept, selectedStream, customDepartment, customStream]);

  // Photo selection handler (called on camera capture)
  const handlePhotoSelect = (file) => {
    if (!file) return;

    // Validate MIME type
    const validMimes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validMimes.includes(file.type)) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Invalid image format. Only camera-captured JPG, PNG, and WebP images are supported.',
      }));
      return;
    }

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        photo: 'Photo size exceeds the 5MB limit. Please retake the photo.',
      }));
      return;
    }

    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.photo;
      return next;
    });
  };

  // Revoke previous/current blob preview URL on replace or unmount
  useEffect(() => {
    return () => {
      if (photoPreview) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  const handleRemovePhoto = () => {
    setPhotoFile(null);
    setPhotoPreview(null);
  };

  // Client-side validation
  const validateForm = () => {
    const newErrors = {};

    if (!photoFile) {
      newErrors.photo = 'A live camera photo of the malfunctioning equipment is required.';
    }
    if (!studentCode.trim()) {
      newErrors.studentCode = 'Student code / Roll number is required.';
    }

    if (selectedDept === 'OTHER') {
      if (!customDepartment.trim()) {
        newErrors.customDepartment = 'Please enter your department name.';
      }
      if (!customStream.trim()) {
        newErrors.customStream = 'Please specify your stream / branch (or enter General).';
      }
    } else {
      if (!selectedDept) {
        newErrors.department = 'Please select your department.';
      }
      if (!selectedStream) {
        newErrors.stream = 'Please select your stream / branch.';
      } else if (selectedStream === 'OTHER_STREAM' && !customStream.trim()) {
        newErrors.customStream = 'Please specify your specialization / branch name.';
      }
    }

    if (!buildingName.trim()) {
      newErrors.buildingName = 'Building name or block number is required.';
    }
    if (!roomName.trim()) {
      newErrors.roomName = 'Room number or lab identifier is required.';
    }
    if (!deviceType) {
      newErrors.deviceType = 'Please select the equipment / device type.';
    } else if (deviceType === 'OTHER_DEVICE' && !customDeviceType.trim()) {
      newErrors.customDeviceType = 'Please specify the equipment / device name.';
    }

    if (!numberNotVisible && !deviceNumber.trim()) {
      newErrors.deviceNumber =
        'Device / asset tag number is required, or check "Number not visible".';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError(null);

    if (!validateForm()) {
      // Scroll to top of form smoothly
      window.scrollTo({ top: 120, behavior: 'smooth' });
      return;
    }

    try {
      setSubmitting(true);

      const finalDepartment = selectedDept === 'OTHER' ? customDepartment.trim() : selectedDept;
      const finalStream =
        selectedDept === 'OTHER' || selectedStream === 'OTHER_STREAM'
          ? customStream.trim()
          : selectedStream;
      const finalDeviceType =
        deviceType === 'OTHER_DEVICE' ? customDeviceType.trim() : deviceType;

      const formData = new FormData();
      formData.append('photo', photoFile);
      formData.append('studentCode', studentCode.trim());
      formData.append('department', finalDepartment);
      formData.append('stream', finalStream);
      if (yearSemester) formData.append('yearSemester', yearSemester);
      formData.append('buildingName', buildingName.trim());
      formData.append('roomName', roomName.trim());
      formData.append('deviceType', finalDeviceType);
      formData.append('deviceNumberVisible', (!numberNotVisible).toString());
      if (!numberNotVisible && deviceNumber.trim()) {
        formData.append('deviceNumber', deviceNumber.trim());
      }
      if (additionalNotes.trim()) {
        formData.append('additionalNotes', additionalNotes.trim());
      }

      const response = await submitFaultReport(formData);

      navigate('/confirmation', {
        state: {
          reportId: response.reportId,
          isNewReport: response.isNewReport,
          reportCount: response.reportCount,
          isPossibleDuplicate: response.isPossibleDuplicate,
        },
      });
    } catch (err) {
      setSubmitError(err.message || 'Submission failed. Please check your inputs and try again.');
      window.scrollTo({ top: 120, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-10 pb-16 px-gutter max-w-3xl mx-auto w-full flex-grow">
      {/* Page Header */}
      <div className="mb-7">
        <span className="text-xs font-headline font-medium text-primary block mb-2">
          Service request
        </span>
        <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-background mb-2 tracking-tight">
          Report a fault
        </h1>
        <p className="text-sm sm:text-base font-sans text-on-surface-variant leading-relaxed">
          Log broken classroom or lab hardware in four steps without signing in
        </p>
      </div>

      {/* Main Form Column */}
      <div>
        {submitError && (
          <div className="mb-5 p-4 rounded-xl bg-error-container/40 border border-error/30 text-error text-sm font-sans flex items-start gap-3 animate-fadeIn">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" strokeWidth={1.75} />
            <div>
              <span className="font-headline font-semibold block mb-0.5">Submission error</span>
              <span>{submitError}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          {/* Section 01: Live Camera Evidence Photo */}
          <section
            id="section-photo"
            className="bg-surface-container-lowest p-5 sm:p-7 rounded-2xl border border-on-background/10 shadow-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-primary font-medium tabular-nums">01</span>
                <h2 className="text-base font-headline font-semibold text-on-background">
                  Photo evidence <span className="text-error">*</span>
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-on-surface-variant bg-surface-container-low border border-on-background/10 px-2.5 py-1 rounded-md">
                <Video className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} aria-hidden="true" />
                <span>Camera capture only</span>
              </span>
            </div>
            <CameraCapture
              photoFile={photoFile}
              photoPreview={photoPreview}
              onPhotoCaptured={handlePhotoSelect}
              onPhotoRemoved={handleRemovePhoto}
              error={errors.photo}
              hideHeader
            />
          </section>

            {/* Section 02: Student Information & Academic Stream */}
            <section
              id="section-student"
              className="scroll-mt-24 bg-surface-container-lowest p-5 sm:p-7 rounded-2xl border border-on-background/10 shadow-card"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="font-mono text-xs text-primary font-medium tabular-nums">02</span>
                <h2 className="text-base font-headline font-semibold text-on-background">
                  Student &amp; academic details
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Student roll no / code"
                  id="studentCode"
                  name="studentCode"
                  placeholder="e.g. BWU/BCA/24/330"
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  error={errors.studentCode}
                  required
                />

                <Select
                  label="Year / semester"
                  labelMeta="Optional"
                  id="yearSemester"
                  name="yearSemester"
                  placeholder="Select year / semester"
                  options={YEAR_SEMESTER_OPTIONS}
                  value={yearSemester}
                  onChange={(e) => setYearSemester(e.target.value)}
                />

                <Select
                  label="Department"
                  id="department"
                  name="department"
                  placeholder="Select department"
                  options={[
                    ...departments.map((d) => ({ value: d.name, label: d.name })),
                    { value: 'OTHER', label: 'Other (Enter department manually)' },
                  ]}
                  value={selectedDept}
                  onChange={(e) => {
                    const val = e.target.value;
                    setSelectedDept(val);
                    setSelectedStream('');
                    setDeviceType('');
                    setCustomDeviceType('');
                    if (val !== 'OTHER') {
                      setCustomDepartment('');
                      setCustomStream('');
                    }
                  }}
                  error={errors.department}
                  required
                />

                {selectedDept === 'OTHER' ? (
                  <>
                    <Input
                      label="Department name"
                      id="customDepartment"
                      name="customDepartment"
                      placeholder="e.g. Department of Pharmacy"
                      value={customDepartment}
                      onChange={(e) => {
                        setCustomDepartment(e.target.value);
                        setDeviceType('');
                        setCustomDeviceType('');
                      }}
                      error={errors.customDepartment}
                      required
                    />

                    <Input
                      label="Stream / branch"
                      id="customStream"
                      name="customStream"
                      placeholder="e.g. B.Pharm or General"
                      value={customStream}
                      onChange={(e) => {
                        setCustomStream(e.target.value);
                        setDeviceType('');
                        setCustomDeviceType('');
                      }}
                      error={errors.customStream}
                      className="sm:col-span-2"
                      required
                    />
                  </>
                ) : (
                  <>
                    <Select
                      label="Stream / branch"
                      id="stream"
                      name="stream"
                      placeholder={
                        !selectedDept
                          ? 'Select department first'
                          : availableStreams.length === 0
                          ? 'No streams available'
                          : 'Select stream / branch'
                      }
                      options={availableStreams}
                      value={selectedStream}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedStream(val);
                        setDeviceType('');
                        setCustomDeviceType('');
                        if (val !== 'OTHER_STREAM') {
                          setCustomStream('');
                        }
                      }}
                      error={errors.stream}
                      disabled={!selectedDept || availableStreams.length === 0}
                      required
                    />

                    {selectedStream === 'OTHER_STREAM' && (
                      <div className="sm:col-span-2">
                        <Input
                          label="Custom specialization / branch"
                          id="customStream"
                          name="customStream"
                          placeholder="e.g. Dual degree or elective"
                          value={customStream}
                          onChange={(e) => {
                            setCustomStream(e.target.value);
                            setDeviceType('');
                            setCustomDeviceType('');
                          }}
                          error={errors.customStream}
                          required
                        />
                      </div>
                    )}
                  </>
                )}
              </div>
            </section>

            {/* Section 03: Campus Location */}
            <section
              id="section-location"
              className="scroll-mt-24 bg-surface-container-lowest p-5 sm:p-7 rounded-2xl border border-on-background/10 shadow-card"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="font-mono text-xs text-primary font-medium tabular-nums">03</span>
                <h2 className="text-base font-headline font-semibold text-on-background">
                  Campus location
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Building name / block"
                  id="buildingName"
                  name="buildingName"
                  placeholder="e.g. Block A, Academic Block 2"
                  value={buildingName}
                  onChange={(e) => setBuildingName(e.target.value)}
                  error={errors.buildingName}
                  required
                />

                <Input
                  label="Room number / lab"
                  id="roomName"
                  name="roomName"
                  placeholder="e.g. Lab 408, Room 305"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  error={errors.roomName}
                  required
                />
              </div>
            </section>

            {/* Section 04: Equipment & Notes */}
            <section
              id="section-equipment"
              className="scroll-mt-24 bg-surface-container-lowest p-5 sm:p-7 rounded-2xl border border-on-background/10 shadow-card"
            >
              <div className="flex items-center gap-2 mb-5">
                <span className="font-mono text-xs text-primary font-medium tabular-nums">04</span>
                <h2 className="text-base font-headline font-semibold text-on-background">
                  Equipment &amp; fault details
                </h2>
              </div>
              <div className="flex flex-col gap-4">
                <Select
                  label="Equipment / device type"
                  id="deviceType"
                  name="deviceType"
                  placeholder={
                    !selectedDept
                      ? 'Select equipment or facility'
                      : `Select equipment for ${selectedStream || selectedDept}`
                  }
                  groups={availableDeviceCatalog.groups}
                  options={[availableDeviceCatalog.otherOption]}
                  value={deviceType}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDeviceType(val);
                    if (val !== 'OTHER_DEVICE') {
                      setCustomDeviceType('');
                    }
                  }}
                  error={errors.deviceType}
                  helperText={
                    !selectedDept
                      ? 'Select your department above to narrow equipment to your lab.'
                      : null
                  }
                  required
                />

                {deviceType === 'OTHER_DEVICE' && (
                  <Input
                    label="Equipment / device name"
                    id="customDeviceType"
                    name="customDeviceType"
                    placeholder="e.g. Spectrum Analyzer, Fiber Optic Splicer"
                    value={customDeviceType}
                    onChange={(e) => setCustomDeviceType(e.target.value)}
                    error={errors.customDeviceType}
                    required
                  />
                )}

                <div className="flex flex-col gap-1.5">
                  <Input
                    label="Asset / device tag number"
                    id="deviceNumber"
                    name="deviceNumber"
                    placeholder={numberNotVisible ? 'Tag marked as not visible' : 'e.g. BWU/CPU/1852'}
                    value={deviceNumber}
                    onChange={(e) => setDeviceNumber(e.target.value)}
                    disabled={numberNotVisible}
                    error={errors.deviceNumber}
                    helperText={
                      !numberNotVisible
                        ? 'Found on the barcode sticker or metal asset plate.'
                        : null
                    }
                    required={!numberNotVisible}
                  />

                  <label
                    htmlFor="numberNotVisible"
                    className="inline-flex items-center gap-2.5 min-h-[36px] w-fit cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      id="numberNotVisible"
                      checked={numberNotVisible}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setNumberNotVisible(checked);
                        if (checked) {
                          setDeviceNumber('');
                          setErrors((prev) => {
                            const next = { ...prev };
                            delete next.deviceNumber;
                            return next;
                          });
                        }
                      }}
                      className="w-4 h-4 text-primary border-outline-variant rounded focus:ring-primary bg-surface-container-lowest cursor-pointer"
                    />
                    <span className="text-xs font-sans text-on-surface-variant">
                      Asset / device tag number is missing or not visible
                    </span>
                  </label>
                </div>

                <Textarea
                  label="Additional notes"
                  labelMeta="Optional"
                  id="additionalNotes"
                  name="additionalNotes"
                  placeholder="Describe symptoms, error codes, or desk position"
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  rows={3}
                  maxLength={500}
                />
              </div>
            </section>

            {/* Submit Action Bar */}
            <div className="bg-surface-container-lowest px-5 py-4 sm:px-7 sm:py-5 rounded-2xl border border-on-background/10 shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs font-sans text-on-surface-variant leading-relaxed">
                By submitting, you confirm this is a genuine campus equipment fault.
              </p>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={submitting}
                className="w-full sm:w-auto px-8 shrink-0"
              >
                Submit fault report
              </Button>
            </div>
          </form>
      </div>
    </div>
  );
}

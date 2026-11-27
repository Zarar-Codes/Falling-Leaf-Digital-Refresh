import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ImagePlus,
  Loader2,
  Mail,
  Trash2,
} from 'lucide-react';
import { BUSINESS_INFO, ENQUIRY_PROJECT_TYPES } from '../data/siteData';

interface EnquiryFormProps {
  preselectedProjectType?: string;
  preselectedLocation?: string;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  requirements: string;
  conditionalDetail: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
  projectType?: string;
  message?: string;
  photos?: string;
}

interface UploadedPhoto {
  name: string;
  sizeKb: number;
  previewUrl: string;
}

const MAX_PHOTOS = 3;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

export function EnquiryForm({
  preselectedProjectType,
  preselectedLocation,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    projectType: 'Landscape consultation',
    requirements: '',
    conditionalDetail: '',
    message: '',
  });
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'handoff' | 'error'>('idle');
  const [statusError, setStatusError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  useEffect(() => {
    if (preselectedLocation) {
      setForm((prev) => ({
        ...prev,
        location: prev.location || preselectedLocation,
      }));
    }
  }, [preselectedLocation]);

  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.previewUrl));
    };
  }, [photos]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.fullName.trim()) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!emailPattern.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (!form.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (digits.length < 8) {
      next.phone = 'Please enter a valid Australian phone or mobile number.';
    }
    if (!form.location.trim()) {
      next.location = 'Please enter your suburb or project location.';
    }
    if (!form.projectType) {
      next.projectType = 'Please select a project type.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please share a brief overview of your space or enquiry (at least 12 characters).';
    }
    return next;
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !files.length) return;

    const remainingSlots = MAX_PHOTOS - photos.length;
    if (remainingSlots <= 0) {
      setErrors((prev) => ({
        ...prev,
        photos: `You can attach up to ${MAX_PHOTOS} site photographs.`,
      }));
      return;
    }

    const accepted: UploadedPhoto[] = [];
    let photoError = '';

    Array.from(files)
      .slice(0, remainingSlots)
      .forEach((file) => {
        if (!file.type.startsWith('image/')) {
          photoError = 'Only image files (JPG, PNG, WebP) are supported.';
          return;
        }
        if (file.size > MAX_FILE_BYTES) {
          photoError = 'Each photograph must be 5 MB or smaller.';
          return;
        }
        accepted.push({
          name: file.name,
          sizeKb: Math.max(1, Math.round(file.size / 1024)),
          previewUrl: URL.createObjectURL(file),
        });
      });

    if (accepted.length) {
      setPhotos((prev) => [...prev, ...accepted]);
    }
    setErrors((prev) => ({ ...prev, photos: photoError || undefined }));
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, i) => i !== index);
    });
  };

  const buildSummaryText = () => {
    const lines = [
      `Enquiry for ${BUSINESS_INFO.name}`,
      `Name: ${form.fullName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Project Location: ${form.location.trim()}`,
      `Project Type: ${form.projectType}`,
    ];
    if (form.requirements.trim()) {
      lines.push(`Approximate Requirements: ${form.requirements.trim()}`);
    }
    if (form.conditionalDetail.trim()) {
      lines.push(`Additional Context: ${form.conditionalDetail.trim()}`);
    }
    if (photos.length > 0) {
      lines.push(
        `Prepared site photos (${photos.length}): ${photos.map((p) => p.name).join(', ')} — attach directly when emailing.`,
      );
    }
    lines.push('', 'Message:', form.message.trim());
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setStatusError('');

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusError('Please review the highlighted fields before continuing.');
      return;
    }

    setStatus('submitting');
    window.setTimeout(() => {
      // Honest front-end handoff: never claim an email was sent without a connected server mail provider
      setStatus('handoff');
    }, 450);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Landscape Enquiry — ${form.projectType} (${form.location.trim()})`,
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const showDesignContextField =
    form.projectType === 'Landscape design' ||
    form.projectType === 'Landscape construction' ||
    form.projectType === 'Landscape consultation';

  const showMaintenanceField = form.projectType === 'Garden maintenance';

  if (status === 'handoff') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-white border border-[#D8CEBD] p-6 sm:p-8 lg:p-10 space-y-6"
      >
        <div className="space-y-2 pb-5 border-b border-[#D8CEBD]">
          <p className="text-xs font-medium tracking-wider text-[#69785B]">
            Enquiry Validated · Ready to Send
          </p>
          <h3 className="font-serif text-3xl text-[#292D29]">
            Your enquiry summary is ready.
          </h3>
          <p className="text-sm text-[#525852] leading-relaxed">
            This website preview does not yet have a live server email service connected, so your enquiry has not been transmitted automatically. Use the button below to open your email application pre-filled for{' '}
            <span className="text-[#292D29] font-medium">{BUSINESS_INFO.contactName}</span> ({BUSINESS_INFO.email}), or copy the summary directly.
          </p>
        </div>

        <pre className="bg-[#F7F5EF] border border-[#D8CEBD] p-4 text-xs text-[#292D29] whitespace-pre-wrap font-sans leading-relaxed">
          {buildSummaryText()}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#253C32] text-[#F2F0E8] text-xs font-medium tracking-wide hover:bg-[#1B2C24] transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Open Prepared Email to {BUSINESS_INFO.contactName}</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#253C32] text-[#253C32] text-xs font-medium hover:bg-[#253C32] hover:text-[#F2F0E8] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Summary Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy Enquiry Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="px-4 py-3 text-xs font-medium text-[#525852] hover:text-[#292D29] transition-colors cursor-pointer"
          >
            Edit Details
          </button>
        </div>

        <p className="text-xs text-[#525852] pt-3 border-t border-[#D8CEBD] leading-relaxed">
          Pre-launch integration note: Connect this form handler to a server-side endpoint (such as Resend, Postmark or SMTP via Express) with spam protection and attachment storage before production launch.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-[#D8CEBD] p-6 sm:p-8 lg:p-10 space-y-6"
    >
      {status === 'error' && statusError && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 bg-[#FDF4F2] border border-[#D9A79C] text-[#7A271A] text-sm"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Full name <span className="text-[#69785B]">*</span>
          </label>
          <input
            id="enquiry-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={form.fullName}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
            }}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'enquiry-name-error' : undefined}
            placeholder="Alex Morgan"
            className={`w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border transition-colors text-[#292D29] placeholder:text-[#8A908A] ${
              errors.fullName ? 'border-[#B42318]' : 'border-[#D8CEBD] focus:border-[#253C32]'
            }`}
          />
          {errors.fullName && (
            <p id="enquiry-name-error" className="mt-1.5 text-xs text-[#912018]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-email"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Email address <span className="text-[#69785B]">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, email: e.target.value }));
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'enquiry-email-error' : undefined}
            placeholder="alex@example.com.au"
            className={`w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border transition-colors text-[#292D29] placeholder:text-[#8A908A] ${
              errors.email ? 'border-[#B42318]' : 'border-[#D8CEBD] focus:border-[#253C32]'
            }`}
          />
          {errors.email && (
            <p id="enquiry-email-error" className="mt-1.5 text-xs text-[#912018]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Phone number <span className="text-[#69785B]">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
            placeholder="04XX XXX XXX"
            className={`w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border transition-colors text-[#292D29] placeholder:text-[#8A908A] ${
              errors.phone ? 'border-[#B42318]' : 'border-[#D8CEBD] focus:border-[#253C32]'
            }`}
          />
          {errors.phone && (
            <p id="enquiry-phone-error" className="mt-1.5 text-xs text-[#912018]">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-location"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Project location (suburb) <span className="text-[#69785B]">*</span>
          </label>
          <input
            id="enquiry-location"
            name="location"
            type="text"
            required
            value={form.location}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, location: e.target.value }));
              if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
            }}
            aria-invalid={Boolean(errors.location)}
            aria-describedby={errors.location ? 'enquiry-location-error' : undefined}
            placeholder="e.g. Balgowlah Heights, Clovelly, Beecroft"
            className={`w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border transition-colors text-[#292D29] placeholder:text-[#8A908A] ${
              errors.location ? 'border-[#B42318]' : 'border-[#D8CEBD] focus:border-[#253C32]'
            }`}
          />
          {errors.location && (
            <p id="enquiry-location-error" className="mt-1.5 text-xs text-[#912018]">
              {errors.location}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="enquiry-type"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Project type <span className="text-[#69785B]">*</span>
          </label>
          <select
            id="enquiry-type"
            name="projectType"
            value={form.projectType}
            onChange={(e) =>
              setForm((prev) => ({
                ...prev,
                projectType: e.target.value,
                conditionalDetail: '',
              }))
            }
            className="w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border border-[#D8CEBD] focus:border-[#253C32] text-[#292D29]"
          >
            {ENQUIRY_PROJECT_TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-requirements"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Approximate project requirements
          </label>
          <input
            id="enquiry-requirements"
            name="requirements"
            type="text"
            value={form.requirements}
            onChange={(e) => setForm((prev) => ({ ...prev, requirements: e.target.value }))}
            placeholder="e.g. Front garden & pathway, pool surround, courtyard"
            className="w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border border-[#D8CEBD] focus:border-[#253C32] text-[#292D29] placeholder:text-[#8A908A]"
          />
        </div>
      </div>

      {/* Helpful conditional field only where it clarifies the enquiry */}
      {showDesignContextField && (
        <div>
          <label
            htmlFor="enquiry-conditional"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Existing plans or key site considerations (optional)
          </label>
          <input
            id="enquiry-conditional"
            name="conditionalDetail"
            type="text"
            value={form.conditionalDetail}
            onChange={(e) => setForm((prev) => ({ ...prev, conditionalDetail: e.target.value }))}
            placeholder="e.g. Sloping block, pool integration, architectural plans in progress"
            className="w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border border-[#D8CEBD] focus:border-[#253C32] text-[#292D29] placeholder:text-[#8A908A]"
          />
        </div>
      )}

      {showMaintenanceField && (
        <div>
          <label
            htmlFor="enquiry-conditional"
            className="block text-xs font-medium text-[#292D29] mb-2"
          >
            Preferred maintenance schedule (optional)
          </label>
          <input
            id="enquiry-conditional"
            name="conditionalDetail"
            type="text"
            value={form.conditionalDetail}
            onChange={(e) => setForm((prev) => ({ ...prev, conditionalDetail: e.target.value }))}
            placeholder="e.g. Fortnightly, monthly, or seasonal garden care"
            className="w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border border-[#D8CEBD] focus:border-[#253C32] text-[#292D29] placeholder:text-[#8A908A]"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="enquiry-message"
          className="block text-xs font-medium text-[#292D29] mb-2"
        >
          Message <span className="text-[#69785B]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, message: e.target.value }));
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
          placeholder="Tell us about your property, how you use the space and what you would like to discuss."
          className={`w-full px-3.5 py-3 text-sm bg-[#F7F5EF] border transition-colors text-[#292D29] placeholder:text-[#8A908A] resize-y ${
            errors.message ? 'border-[#B42318]' : 'border-[#D8CEBD] focus:border-[#253C32]'
          }`}
        />
        {errors.message && (
          <p id="enquiry-message-error" className="mt-1.5 text-xs text-[#912018]">
            {errors.message}
          </p>
        )}
      </div>

      {/* Optional Site Photo Upload */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label htmlFor="enquiry-photos" className="text-xs font-medium text-[#292D29]">
            Site photographs (optional · up to 3 images, max 5 MB each)
          </label>
          <span className="text-xs text-[#69785B] tabular-nums">
            {photos.length} / {MAX_PHOTOS}
          </span>
        </div>

        <label
          htmlFor="enquiry-photos"
          className="flex items-center justify-center gap-2.5 px-4 py-4 border border-dashed border-[#B8AE9A] bg-[#F7F5EF] hover:border-[#253C32] transition-colors text-xs text-[#525852] cursor-pointer"
        >
          <ImagePlus className="w-4 h-4 text-[#69785B]" aria-hidden="true" />
          <span>Select site photographs to reference in your enquiry</span>
          <input
            id="enquiry-photos"
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="sr-only"
          />
        </label>

        {errors.photos && (
          <p className="mt-1.5 text-xs text-[#912018]">{errors.photos}</p>
        )}

        {photos.length > 0 && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {photos.map((photo, idx) => (
              <div
                key={`${photo.name}-${idx}`}
                className="flex items-center gap-2.5 p-2 bg-[#F7F5EF] border border-[#D8CEBD]"
              >
                <img
                  src={photo.previewUrl}
                  alt={`Uploaded site preview: ${photo.name}`}
                  className="w-11 h-11 object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#292D29] truncate">{photo.name}</p>
                  <p className="text-[11px] text-[#69785B] tabular-nums">{photo.sizeKb} KB</p>
                </div>
                <button
                  type="button"
                  onClick={() => removePhoto(idx)}
                  aria-label={`Remove ${photo.name}`}
                  className="w-8 h-8 inline-flex items-center justify-center text-[#525852] hover:text-[#912018] cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#253C32] text-[#F2F0E8] text-xs font-medium tracking-wide hover:bg-[#1B2C24] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Preparing Enquiry…</span>
            </>
          ) : (
            <span>Prepare Consultation Enquiry</span>
          )}
        </button>

        <p className="text-xs text-[#525852]">
          Front-end preview: validates details and prepares a direct email handoff to{' '}
          {BUSINESS_INFO.email}.
        </p>
      </div>
    </form>
  );
}

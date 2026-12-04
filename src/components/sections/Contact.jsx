import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import portfolio from '@/data/portfolio';
import { addons as pricingAddons, categories, extraServices } from '@/data/pricing';
import { sendContactMessage } from '@/services/contactService';
import { cn } from '@/utils/cn';
import { copyText } from '@/utils/clipboard';
import { interpolate } from '@/utils/format';
import { EASE_OUT_EXPO } from '@/utils/motion';
import {
  addonUnitPrice,
  estimate,
  formatINR,
  formatPlanPrice,
  getCategory,
  getPlan,
  parseAddons,
  popularPlan,
  serviceName,
} from '@/utils/pricing';
import {
  AnimatedNumber,
  Button,
  Card,
  Container,
  Field,
  FieldError,
  Icon,
  Input,
  Reveal,
  SectionHeading,
  Select,
  SocialLinks,
  Textarea,
  Toast,
} from '@/components/ui';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Service dropdown: every pricing category + Custom Project + Other. */
const serviceOptions = [...categories.map((c) => ({ id: c.id, name: c.name })), ...extraServices];

/* ------------------------------------------------------------------ */
/* Left column                                                         */
/* ------------------------------------------------------------------ */

function InfoCard({ card, copyLabel, onCopy }) {
  const Value = card.href ? 'a' : 'span';
  const external = /^https?:/.test(card.href);

  return (
    <li className="group flex items-center gap-4 rounded-card border border-border bg-bg-surface p-4 transition-colors duration-200 hover:border-border-strong">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-btn bg-accent/10 text-accent-fg ring-1 ring-inset ring-accent/25">
        <Icon name={card.icon} size={18} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-fg-muted">{card.label}</p>
        <Value
          {...(card.href && {
            href: card.href,
            ...(external && { target: '_blank', rel: 'noopener noreferrer' }),
          })}
          className={cn(
            'touch-target block truncate text-sm font-medium text-fg sm:text-[15px]',
            card.href && 'transition-colors hover:text-accent-fg',
          )}
        >
          {card.value}
        </Value>
      </div>
      <button
        type="button"
        onClick={() => onCopy(card.copy)}
        aria-label={interpolate(copyLabel, { label: card.label })}
        title={interpolate(copyLabel, { label: card.label })}
        className="touch-target grid h-9 w-9 shrink-0 place-items-center rounded-btn border border-transparent text-fg-muted transition-colors hover:border-border hover:bg-bg-raised hover:text-fg active:bg-bg"
      >
        <Icon name="copy" size={16} />
      </button>
    </li>
  );
}

function AvailabilityCard({ availability, card }) {
  const available = availability.isAvailable;
  return (
    <div className="relative overflow-hidden rounded-card border border-success/25 bg-success/[0.06] p-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-success/15 blur-2xl"
      />
      <div className="relative flex items-start gap-3">
        <span className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          {available && <span className="absolute inset-0 animate-pulse-dot rounded-full bg-success" />}
          <span className={cn('relative h-2.5 w-2.5 rounded-full', available ? 'bg-success' : 'bg-fg-muted')} />
        </span>
        <div>
          <p className="font-medium text-fg">{available ? card.title : card.unavailableTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-fg-secondary">{card.note}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

function InterestChips({ field, register, error, errorText }) {
  return (
    <fieldset aria-describedby={error ? 'interest-error' : undefined}>
      <legend className="mb-2.5 text-sm font-medium text-fg">{field.label}</legend>
      <div className="flex flex-wrap gap-2">
        {field.options.map((option) => (
          <label key={option} className="relative cursor-pointer">
            <input
              type="radio"
              value={option}
              className="peer sr-only"
              aria-invalid={error ? 'true' : 'false'}
              {...register('interest', { required: errorText })}
            />
            <span
              className={cn(
                'flex min-h-11 items-center rounded-full border border-border bg-bg/60 px-4 text-sm text-fg-secondary transition-colors duration-200 sm:min-h-10',
                'hover:border-border-strong hover:text-fg',
                'peer-checked:border-accent/60 peer-checked:bg-accent/15 peer-checked:text-fg',
                'peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg-surface',
              )}
            >
              {option}
            </span>
          </label>
        ))}
      </div>
      <FieldError id="interest-error" message={error} />
    </fieldset>
  );
}

function SuccessState({ success, onReset }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
      className="flex min-h-[520px] flex-col items-center justify-center px-4 py-12 text-center"
      role="status"
      aria-live="polite"
    >
      <div className="relative mb-6 grid h-20 w-20 place-items-center">
        <div aria-hidden="true" className="absolute inset-0 rounded-full bg-success/15 blur-xl" />
        <svg viewBox="0 0 52 52" className="relative h-20 w-20 text-success" aria-hidden="true">
          <motion.circle
            cx="26"
            cy="26"
            r="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          />
          <motion.path
            d="M15 27 l7.5 7.5 L37 19"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.45, ease: EASE_OUT_EXPO }}
          />
        </svg>
      </div>
      <h3 className="font-heading text-2xl font-semibold tracking-tight">{success.title}</h3>
      <p className="mt-2 text-fg-secondary">{success.message}</p>
      <Button variant="secondary" className="mt-8" onClick={onReset}>
        {success.again}
      </Button>
    </motion.div>
  );
}

/** Multi-select add-on chips (prices from pricing.js; the offer can make one free). */
function AddonChips({ field, register, plan, qty }) {
  return (
    <fieldset>
      <legend className="mb-2.5 flex w-full items-baseline justify-between text-sm font-medium text-fg">
        {field.label}
        <span className="text-xs font-normal text-fg-muted">{field.optional}</span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {pricingAddons.map((addon) => {
          const unit = addonUnitPrice(addon, plan);
          return (
            <label key={addon.id} className="relative cursor-pointer">
              <input type="checkbox" value={addon.id} className="peer sr-only" {...register('addons')} />
              <span
                className={cn(
                  'flex min-h-11 items-center gap-1.5 rounded-full border border-border bg-bg/60 px-3.5 text-sm text-fg-secondary transition-colors duration-200 sm:min-h-10',
                  'hover:border-border-strong hover:text-fg',
                  'peer-checked:border-accent/60 peer-checked:bg-accent/15 peer-checked:text-fg',
                  'peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-bg-surface',
                )}
              >
                {addon.name}
                {qty[addon.id] > 1 && <span className="text-fg-muted">× {qty[addon.id]}</span>}
                <span className="text-xs text-fg-muted">· {unit === 0 ? field.free : formatINR(unit)}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Live summary of the chosen plan + add-ons, with a link back to the pricing page. */
function PlanSummary({ summary, category, plan, quote }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
      className="rounded-card border border-accent/30 bg-accent/[0.04] p-4 sm:p-5"
      aria-live="polite"
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-semibold text-fg">
          <Icon name="tag" size={15} className="text-accent-fg" />
          {summary.title}
        </p>
        <Link
          to={`/pricing?category=${category.id}`}
          className="touch-target rounded-btn text-xs font-medium text-accent-fg transition-colors hover:text-fg"
        >
          {summary.change}
        </Link>
      </div>
      <dl className="space-y-1.5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-fg-muted">{summary.service}</dt>
          <dd className="text-right text-fg">{category.name}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-fg-muted">{summary.plan}</dt>
          <dd className="text-right text-fg">
            {plan.name} – {formatPlanPrice(plan)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-fg-muted">{summary.addons}</dt>
          <dd className="text-right text-fg">
            {quote.items.length
              ? quote.items.map((i) => (i.qty > 1 ? `${i.name} × ${i.qty}` : i.name)).join(', ')
              : summary.none}
          </dd>
        </div>
        <div className="mt-2 flex items-baseline justify-between gap-4 border-t border-accent/20 pt-3">
          <dt className="font-medium text-fg">{summary.total}</dt>
          <dd>
            <AnimatedNumber
              value={quote.total}
              format={(n) => `${formatINR(n)}${plan.priceSuffix ?? ''}`}
              className="font-heading text-2xl font-semibold tracking-tight text-fg"
            />
          </dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-fg-muted">{summary.note}</p>
    </motion.div>
  );
}

const PHONE_DIGITS = /^(?:\+?91|0)?([6-9]\d{9})$/;
const normalisePhone = (value = '') => {
  const match = value.replace(/[\s()-]/g, '').match(PHONE_DIGITS);
  return match ? `+91${match[1]}` : value;
};

function ContactForm({ form }) {
  const { fields, errors: msg, summary } = form;
  const [status, setStatus] = useState('idle'); // idle | success | error
  const [params] = useSearchParams();
  const [addonQty, setAddonQty] = useState({}); // quantities chosen on the pricing page

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      interest: '',
      service: '',
      plan: '',
      addons: [],
      budget: '',
      timeline: '',
      message: '',
    },
  });

  // Pre-fill from the pricing page: /?service=…&plan=…&addons=id1,id2:3#contact
  useEffect(() => {
    const service = params.get('service');
    if (!service || !serviceOptions.some((s) => s.id === service)) return;
    setValue('service', service);
    const category = getCategory(service);
    setValue('plan', category ? (getPlan(service, params.get('plan')) ?? popularPlan(category)).id : '');
    const qty = parseAddons(params.get('addons') ?? '');
    setAddonQty(qty);
    setValue('addons', Object.keys(qty));
    if (!getValues('interest')) setValue('interest', fields.interest.options[0]);
  }, [params]); // eslint-disable-line react-hooks/exhaustive-deps

  const service = watch('service');
  const planId = watch('plan');
  const addonIds = [].concat(watch('addons') || []).filter(Boolean);
  const category = getCategory(service);
  const plan = category ? getPlan(service, planId) : undefined;

  // The plan list depends on the service: keep the selected plan valid
  // (defaults to the popular plan) and clear it for Custom / Other.
  useEffect(() => {
    const current = getValues('service');
    const cat = getCategory(current);
    if (!cat) {
      if (getValues('plan')) setValue('plan', '');
      return;
    }
    if (!getPlan(current, getValues('plan'))) setValue('plan', popularPlan(cat).id);
  }, [service]); // eslint-disable-line react-hooks/exhaustive-deps

  const quote = estimate(
    plan,
    Object.fromEntries(addonIds.map((id) => [id, addonQty[id] ?? 1])),
  );

  const messageLength = watch('message')?.length ?? 0;
  const { minLength, maxLength } = fields.message;
  const required = (label) => interpolate(msg.required, { field: label });

  const onSubmit = async (data) => {
    setStatus('idle');
    try {
      await sendContactMessage({
        ...data,
        phone: normalisePhone(data.phone),
        service: data.service || null,
        serviceName: serviceName(data.service) || null,
        plan: plan?.id ?? null,
        planName: plan?.name ?? null,
        planPrice: plan?.price ?? null,
        addons: quote.items.map(({ id, name, qty, unitPrice, total }) => ({ id, name, qty, unitPrice, total })),
        estimatedTotal: plan ? quote.total : null,
      });
      setStatus('success');
      reset();
      setAddonQty({});
    } catch {
      setStatus('error');
    }
  };

  // Accessible error wiring for a field.
  const a11y = (name) => ({
    id: name,
    'aria-invalid': errors[name] ? 'true' : 'false',
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <Card padding="none" className="relative overflow-hidden p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-48 w-72 rounded-full bg-accent/[0.05] blur-3xl dark:bg-accent/10"
      />
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <SuccessState success={form.success} onReset={() => setStatus('idle')} />
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="relative space-y-6"
            aria-labelledby="contact-form-title"
          >
            <div>
              <h3 id="contact-form-title" className="font-heading text-xl font-semibold tracking-tight">
                {form.title}
              </h3>
              <p className="mt-1 text-sm text-fg-secondary">{form.subtitle}</p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="name" label={fields.name.label} error={errors.name?.message}>
                <Input
                  {...a11y('name')}
                  autoComplete="name"
                  placeholder={fields.name.placeholder}
                  {...register('name', {
                    required: required(fields.name.label),
                    validate: (v) => v.trim().length > 0 || required(fields.name.label),
                  })}
                />
              </Field>
              <Field id="email" label={fields.email.label} error={errors.email?.message}>
                <Input
                  {...a11y('email')}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder={fields.email.placeholder}
                  {...register('email', {
                    required: required(fields.email.label),
                    pattern: { value: EMAIL_PATTERN, message: msg.email },
                  })}
                />
              </Field>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="phone" label={fields.phone.label} error={errors.phone?.message}>
                <div className="relative">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 flex items-center border-r border-border pl-3.5 pr-3 text-[15px] text-fg-muted"
                  >
                    {fields.phone.prefix}
                  </span>
                  <Input
                    {...a11y('phone')}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    placeholder={fields.phone.placeholder}
                    className="pl-[4.25rem]"
                    {...register('phone', {
                      required: required(fields.phone.label),
                      validate: (v) => PHONE_DIGITS.test(v.replace(/[\s()-]/g, '')) || msg.phone,
                    })}
                  />
                </div>
              </Field>
              <Field id="company" label={fields.company.label} optionalLabel={form.optional}>
                <Input
                  id="company"
                  autoComplete="organization"
                  placeholder={fields.company.placeholder}
                  {...register('company')}
                />
              </Field>
            </div>

            <InterestChips
              field={fields.interest}
              register={register}
              error={errors.interest?.message}
              errorText={msg.interest}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                id="service"
                label={fields.service.label}
                optionalLabel={form.optional}
                className={category ? '' : 'sm:col-span-2'}
              >
                <Select
                  id="service"
                  placeholder={fields.service.placeholder}
                  options={serviceOptions.map((s) => ({ value: s.id, label: s.name }))}
                  {...register('service')}
                />
              </Field>
              {category && (
                <Field id="plan" label={fields.plan.label}>
                  <Select
                    id="plan"
                    placeholder={fields.plan.placeholder}
                    options={category.plans.map((p) => ({ value: p.id, label: `${p.name} – ${formatPlanPrice(p)}` }))}
                    {...register('plan')}
                  />
                </Field>
              )}
            </div>

            <AddonChips field={fields.addons} register={register} plan={plan} qty={addonQty} />

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="timeline" label={fields.timeline.label} error={errors.timeline?.message}>
                <Select
                  {...a11y('timeline')}
                  placeholder={fields.timeline.placeholder}
                  options={fields.timeline.options}
                  {...register('timeline', { required: msg.select })}
                />
              </Field>
              {/* With a plan chosen, the estimate replaces the budget question. */}
              {!plan && (
                <Field id="budget" label={fields.budget.label} optionalLabel={form.optional}>
                  <Select
                    id="budget"
                    placeholder={fields.budget.placeholder}
                    options={fields.budget.options}
                    {...register('budget')}
                  />
                </Field>
              )}
            </div>

            <AnimatePresence initial={false}>
              {plan && <PlanSummary summary={summary} category={category} plan={plan} quote={quote} />}
            </AnimatePresence>

            <Field
              id="message"
              label={fields.message.label}
              error={errors.message?.message}
              hint={
                <span
                  id="message-counter"
                  aria-live="polite"
                  className={cn(
                    'font-mono text-xs tabular-nums',
                    messageLength > maxLength
                      ? 'text-danger'
                      : messageLength > maxLength * 0.9
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-fg-muted',
                  )}
                >
                  {interpolate(form.counter, { count: messageLength, max: maxLength })}
                </span>
              }
            >
              <Textarea
                id="message"
                aria-invalid={errors.message ? 'true' : 'false'}
                aria-describedby={[errors.message && 'message-error', 'message-counter'].filter(Boolean).join(' ')}
                rows={6}
                placeholder={fields.message.placeholder}
                {...register('message', {
                  required: required(fields.message.label),
                  minLength: { value: minLength, message: interpolate(msg.minLength, { min: minLength }) },
                  maxLength: { value: maxLength, message: interpolate(msg.maxLength, { max: maxLength }) },
                })}
              />
            </Field>

            {status === 'error' && (
              <p role="alert" className="rounded-btn border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger">
                {form.failure}
              </p>
            )}

            <div className="flex flex-col-reverse gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-fg-muted">{form.privacy}</p>
              <Button
                type="submit"
                size="lg"
                loading={isSubmitting}
                rightIcon={isSubmitting ? undefined : 'send'}
                className="w-full sm:w-auto"
              >
                {isSubmitting ? form.sending : form.submit}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export default function Contact() {
  const { contact, sections, personal, availability, ui } = portfolio;
  const [toast, setToast] = useState(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const onCopy = async (text) => {
    const ok = await copyText(text);
    clearTimeout(timer.current);
    setToast({ message: ok ? ui.toast.copied : ui.toast.copyFailed, tone: ok ? 'success' : 'error' });
    timer.current = setTimeout(() => setToast(null), 2000);
  };

  return (
    <section id="contact" className="section relative">
      <Container>
        <SectionHeading {...sections.contact} />

        <div className="grid items-start gap-10 lg:grid-cols-[5fr_7fr] lg:gap-12">
          {/* Left */}
          <Reveal staggerChildren={0.07} className="min-w-0 space-y-6">
            <Reveal.Item as="ul" className="space-y-3">
              {contact.cards.map((card) => (
                <InfoCard key={card.id} card={card} copyLabel={contact.copyLabel} onCopy={onCopy} />
              ))}
            </Reveal.Item>

            <Reveal.Item className="flex items-center justify-between gap-4 rounded-card border border-border bg-bg-surface px-4 py-3">
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-fg-muted">
                {contact.socialTitle}
              </span>
              <SocialLinks links={personal.socials} />
            </Reveal.Item>

            <Reveal.Item>
              <AvailabilityCard availability={availability} card={contact.availabilityCard} />
            </Reveal.Item>
          </Reveal>

          {/* Right */}
          <Reveal delay={0.1} className="min-w-0">
            <ContactForm form={contact.form} />
          </Reveal>
        </div>
      </Container>

      <Toast message={toast?.message} tone={toast?.tone} />
    </section>
  );
}

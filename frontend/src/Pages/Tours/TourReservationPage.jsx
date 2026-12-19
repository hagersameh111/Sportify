import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CircleCheck } from "lucide-react";
import TourShell from "./TourShell";
import TourHero from "./components/tours/TourHero";
import { TextField, SelectField, TextArea, Choice } from "./components/tours/FormBits";
import { getTour, countries, money } from "../../data/tours";
import { tourBookings } from "../../lib/tourBookings";

const initial = { firstName: "", middleName: "", lastName: "", email: "", phone: "", country: "", city: "", nights: "", companion: "", room: "", services: [], notes: "", agree: false };
const services = ["Airport Transfer", "Travel / Marathon Insurance", "Extra Nights"];

function validate(f) {
  const e = {};
  if (!f.firstName.trim()) e.firstName = "Enter your first name.";
  if (!f.lastName.trim()) e.lastName = "Enter your last name.";
  if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (f.phone.replace(/\D/g, "").length < 7) e.phone = "Enter a valid phone number.";
  if (!f.country) e.country = "Select your country.";
  if (!f.city.trim()) e.city = "Enter your city.";
  if (!f.nights) e.nights = "Select the number of nights.";
  if (!f.companion) e.companion = "Tell us if you're travelling with a companion.";
  if (!f.room) e.room = "Choose a room type.";
  if (!f.agree) e.agree = "Please accept the terms to continue.";
  return e;
}

export default function TourReservationPage() {
  const { slug } = useParams();
  const t = getTour(slug);
  const [f, setF] = useState(initial);
  const [errors, setErrors] = useState({});
  const [tried, setTried] = useState(false);
  const [done, setDone] = useState(null);

  if (!t) return (
    <TourShell>
      <div className="mx-auto max-w-xl px-6 py-24 text-center">
        <h1 className="text-2xl font-black uppercase italic">Tour not found</h1>
        <Link to="/tours" className="mt-6 inline-block rounded-control bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-fg">Browse all tours</Link>
      </div>
    </TourShell>
  );

  const set = (k) => (e) => update({ [k]: e.target.value });
  const update = (patch) => {
    const next = { ...f, ...patch };
    setF(next);
    if (tried) setErrors(validate(next));
  };
  const submit = (ev) => {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e); setTried(true);
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus?.();
      return;
    }
    setDone(tourBookings.save({ tour: { slug: t.slug, title: t.title, dates: t.dates, price: money(t) }, ...f, nights: Number(f.nights), companion: f.companion === "Yes" }));
  };
  const n = Object.keys(errors).length;

  return (
    <TourShell>
      <TourHero tour={t} backTo={`/tours/${t.slug}`} />
      <div className="mx-auto max-w-6xl px-6 py-10">
        {done ? (
          <div role="status" className="mx-auto max-w-xl rounded-card bg-surface p-10 text-center shadow-sm">
            <CircleCheck size={44} className="mx-auto text-success" aria-hidden />
            <h2 className="mt-4 text-2xl font-black uppercase italic">Booking request received</h2>
            <p className="mt-2 text-sm text-muted">Thanks {f.firstName}! Our team will review availability for <b>{t.title}</b> and email you at <b>{f.email}</b> with the final price and payment link.</p>
            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-tertiary">Reference {done.ref}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/tours" className="rounded-control bg-primary px-6 py-3 text-xs font-bold uppercase tracking-widest text-primary-fg">Browse more tours</Link>
              <Link to={`/tours/${t.slug}`} className="rounded-control border border-line px-6 py-3 text-xs font-bold uppercase tracking-widest">Back to tour</Link>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-7">
            <div>
              <h2 className="text-2xl font-semibold">Fill the form</h2>
              <p className="text-sm">Marathon Name : <b className="text-primary">{t.title}</b></p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              <TextField id="firstName" label="First Name" required placeholder="Enter Your First Name" value={f.firstName} onChange={set("firstName")} error={errors.firstName} autoComplete="given-name" />
              <TextField label="Middle Name" placeholder="Enter Your Middle Name" value={f.middleName} onChange={set("middleName")} autoComplete="additional-name" />
              <TextField id="lastName" label="Last Name" required placeholder="Enter Your Last Name" value={f.lastName} onChange={set("lastName")} error={errors.lastName} autoComplete="family-name" />
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <TextField id="email" type="email" label="Email" required placeholder="Email Address" value={f.email} onChange={set("email")} error={errors.email} autoComplete="email" />
              <TextField id="phone" type="tel" label="Phone" required placeholder="(000) 000-0000" value={f.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" />
              <SelectField id="country" label="Country of Residence" required placeholder="Select Country" options={countries} value={f.country} onChange={set("country")} error={errors.country} />
              <TextField id="city" label="City" required placeholder="City" value={f.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
            </div>

            <Choice type="radio" name="nights" legend="Number of Nights" required options={[String(t.nights)]} value={f.nights} onChange={(v) => update({ nights: v })} error={errors.nights} />
            <Choice type="radio" name="companion" legend="Are you travelling with a companion" required options={["Yes", "No"]} value={f.companion} onChange={(v) => update({ companion: v })} error={errors.companion} />
            <Choice type="radio" name="room" legend="Room Type" required options={["Single", "Double"]} value={f.room} onChange={(v) => update({ room: v })} error={errors.room} />
            <Choice type="checkbox" name="services" legend="Select Services" options={services} value={f.services} onChange={(v) => update({ services: v })} />

            <div>
              <label htmlFor="notes" className="mb-1.5 block text-sm">Special Requests / Notes</label>
              <TextArea id="notes" value={f.notes} onChange={set("notes")} />
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium">
                <input id="agree" type="checkbox" checked={f.agree} onChange={(e) => update({ agree: e.target.checked })} className="h-4 w-4 accent-primary" />
                <span>I have read and agree to the <Link to="/terms" className="text-tertiary">Terms and Conditions</Link> and <Link to="/privacy" className="text-tertiary">Privacy Policy</Link></span>
              </label>
              {errors.agree && <p role="alert" className="mt-1 text-xs text-danger">{errors.agree}</p>}
            </div>

            <div>
              <button className="rounded-control bg-primary px-6 py-3 text-sm font-bold uppercase tracking-wide text-primary-fg hover:opacity-90">Book now</button>
              {tried && n > 0 && <span role="alert" className="ml-4 text-sm font-semibold text-danger">Please fix {n} {n > 1 ? "fields" : "field"} above.</span>}
              <p className="mt-4 text-sm text-ink/80">This form is a booking request only.<br />Our team will review availability and contact you with final price and payment link.</p>
            </div>
          </form>
        )}
      </div>
    </TourShell>
  );
}

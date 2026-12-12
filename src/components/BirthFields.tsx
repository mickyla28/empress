import PlaceSearch from "@/components/PlaceSearch";

// The birth-detail fields shared by the guest form and the saved-profile form.
export default function BirthFields() {
  return (
    <>
      <label className="full">
        <span>Full birth name <span className="opt">(recommended)</span></span>
        <input name="full_name" maxLength={200} placeholder="As written on the birth certificate" />
        <span className="hint">Needed for name numbers (Expression, Soul Urge, Personality). Skip it if you'd rather not.</span>
      </label>
      <label>
        Birth date
        <input name="birth_date" type="date" required />
      </label>
      <label>
        <span>Birth time <span className="opt">(recommended)</span></span>
        <input name="birth_time" type="time" />
        <span className="hint">Without it there's no Rising sign or houses, and the Moon sign may be uncertain.</span>
      </label>
      <label className="full">
        Birthplace
        <PlaceSearch />
      </label>
    </>
  );
}

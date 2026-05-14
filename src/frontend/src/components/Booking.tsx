import Toast from "@/components/Toast";
import { useState } from "react";

export default function Booking() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `✨ NEW SALON BOOKING ✨\n\nCustomer Name: ${name}\nPhone Number: ${phone}\nBooking Date: ${date}\n\nNAAZ HAIR PROFESSIONAL SALOON`;
    const url = `https://wa.me/919831989948?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setShowToast(true);
    setName("");
    setPhone("");
    setDate("");
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <section
      id="booking"
      className="py-20 px-6 md:px-[8%]"
      style={{ background: "#eee5d8" }}
      data-ocid="booking.section"
    >
      <h2
        className="text-center text-3xl md:text-5xl font-bold mb-12"
        style={{
          color: "#1b4332",
          textShadow:
            "0 1px 0 rgba(27,67,50,0.9), 0 2px 0 rgba(27,67,50,0.7), 0 3px 0 rgba(27,67,50,0.5), 0 4px 8px rgba(27,67,50,0.3), 0 8px 20px rgba(27,67,50,0.18)",
        }}
      >
        Book Your Appointment
      </h2>

      <div
        className="max-w-xl mx-auto rounded-3xl p-8 md:p-12 booking-3d-card"
        style={{
          background: "#1b4332",
          color: "white",
          position: "relative",
        }}
        data-ocid="booking.form_card"
      >
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-5"
          data-ocid="booking.form"
        >
          <div>
            <label
              htmlFor="booking-name"
              className="block text-sm font-medium mb-1.5 opacity-80"
            >
              Your Name
            </label>
            <input
              id="booking-name"
              type="text"
              placeholder="Enter Your Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl text-[#1b4332] font-medium outline-none focus:ring-2 ring-[#d8c3a5]"
              style={{ background: "#f5eadc" }}
              data-ocid="booking.name_input"
            />
          </div>
          <div>
            <label
              htmlFor="booking-phone"
              className="block text-sm font-medium mb-1.5 opacity-80"
            >
              Phone Number
            </label>
            <input
              id="booking-phone"
              type="tel"
              placeholder="Enter Phone Number"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl text-[#1b4332] font-medium outline-none focus:ring-2 ring-[#d8c3a5]"
              style={{ background: "#f5eadc" }}
              data-ocid="booking.phone_input"
            />
          </div>
          <div>
            <label
              htmlFor="booking-date"
              className="block text-sm font-medium mb-1.5 opacity-80"
            >
              Appointment Date
            </label>
            <input
              id="booking-date"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-4 py-3.5 rounded-xl text-[#1b4332] font-medium outline-none focus:ring-2 ring-[#d8c3a5]"
              style={{ background: "#f5eadc" }}
              data-ocid="booking.date_input"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-xl font-bold text-lg transition-smooth hover:scale-[1.02] hover:brightness-110"
            style={{ background: "#d8c3a5", color: "#1b4332" }}
            data-ocid="booking.submit_button"
          >
            Book Seat Now
          </button>
        </form>

        <div
          className="mt-6 rounded-xl px-5 py-4 text-center font-semibold text-sm"
          style={{ background: "#d8c3a5", color: "#1b4332" }}
          data-ocid="booking.notice"
        >
          ⚠ STRICT NOTICE: When customer books appointment, Salon Owner WhatsApp
          Will Be Notified Automatically.
        </div>
      </div>

      {showToast && (
        <Toast
          message="Booking sent successfully to Salon WhatsApp! ✅"
          onClose={() => setShowToast(false)}
        />
      )}
    </section>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { bookingSchema, type BookingFormValues } from "@/lib/schemas";
import { services } from "@/lib/content";

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
  });

  const onSubmit = async (data: BookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    void data;
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-card bg-card p-12 text-center shadow-soft">
        <CheckCircle2 size={48} className="text-success" />
        <h3 className="mt-4 font-heading text-2xl text-text">Request Received</h3>
        <p className="mt-2 max-w-sm text-text-secondary">
          Thank you. A patient coordinator will reach out within one business
          day to confirm your appointment.
        </p>
        <Button className="mt-6" onClick={() => setSubmitted(false)}>
          Book Another
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input label="Full Name" {...register("name")} error={errors.name?.message} />
      <Input
        label="Email Address"
        type="email"
        {...register("email")}
        error={errors.email?.message}
      />
      <Input label="Phone Number" type="tel" {...register("phone")} error={errors.phone?.message} />

      <div className="relative">
        <label htmlFor="treatment" className="mb-1.5 block text-sm text-text-secondary">
          Treatment
        </label>
        <select
          id="treatment"
          {...register("treatment")}
          className="h-[60px] w-full rounded-input border border-border bg-card px-5 text-base text-text outline-none focus:border-gold"
          defaultValue=""
        >
          <option value="" disabled>
            Select a treatment
          </option>
          {services.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
        {errors.treatment && (
          <p role="alert" className="mt-1.5 text-sm text-danger">
            {errors.treatment.message}
          </p>
        )}
      </div>

      <Input
        label="Preferred Date"
        type="date"
        {...register("preferredDate")}
        error={errors.preferredDate?.message}
      />
      <Textarea label="Message (optional)" {...register("message")} />

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending..." : "Request Consultation"}
      </Button>
    </form>
  );
}

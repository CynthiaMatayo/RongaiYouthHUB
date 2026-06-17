"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { WARD_SUBLOCATIONS, type Ward, type YouthRegistrationInput } from "@/types";
import { CheckCircle, AlertCircle, Phone, User, Calendar, MapPin } from "lucide-react";

// Phone validation regex: starts with 07, 01, or 254 (followed by 8 or 9 digits)
const phoneRegex = /^(07\d{8}|01\d{8}|2547\d{8}|2541\d{8}|\+2547\d{8}|\+2541\d{8})$/;

const registrationSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  ward: z.enum(["Menengai West", "Visoi", "Mosop", "Solai", "Rongai"], {
    message: "Please select a valid Ward",
  }),
  sublocation: z.string().min(1, "Please select a sublocation"),
  phoneNumber: z.string().refine((val) => phoneRegex.test(val.replace(/\s+/g, "")), {
    message: "Invalid format. Expects M-Pesa format (e.g. 0712345678, 0112345678 or +254712345678)",
  }),
  age: z.number({ message: "Age must be a number" })
    .min(15, "Minimum youth age is 15 years")
    .max(35, "Maximum youth age is 35 years"),
});

export function YouthRegistrationForm() {
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [successData, setSuccessData] = React.useState<YouthRegistrationInput | null>(null);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<YouthRegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      name: "",
      ward: undefined,
      sublocation: "",
      phoneNumber: "",
      age: undefined,
    },
  });

  const selectedWard = watch("ward");

  // Reset sublocation if the ward changes
  React.useEffect(() => {
    setValue("sublocation", "");
  }, [selectedWard, setValue]);

  const sublocationOptions = React.useMemo(() => {
    if (!selectedWard || !WARD_SUBLOCATIONS[selectedWard]) return [];
    return WARD_SUBLOCATIONS[selectedWard].map((sub) => ({
      value: sub,
      label: sub,
    }));
  }, [selectedWard]);

  const wardOptions = Object.keys(WARD_SUBLOCATIONS).map((w) => ({
    value: w,
    label: w,
  }));

  const onSubmit = async (data: YouthRegistrationInput) => {
    setIsSubmitting(true);
    setErrorMsg(null);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // Save data locally or state
      setSuccessData(data);
      reset();
    } catch (err) {
      setErrorMsg("Something went wrong during registration. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successData) {
    return (
      <Card className="max-w-md mx-auto overflow-hidden border-emerald-500/30 dark:border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/5 backdrop-blur-xl animate-scaleUp">
        <CardContent className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
          </div>
          <CardTitle className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            Registration Successful!
          </CardTitle>
          <CardDescription className="text-base text-zinc-650 dark:text-zinc-350 mb-6">
            Thank you, <span className="font-semibold text-emerald-600 dark:text-emerald-400">{successData.name}</span>. You have successfully registered with the Rongai Youth Hub.
          </CardDescription>

          <div className="w-full bg-white/60 dark:bg-zinc-900/50 rounded-xl p-5 border border-zinc-100 dark:border-zinc-800 text-left space-y-3 mb-6">
            <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
              <User className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Name: {successData.name}</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
              <Calendar className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Age: {successData.age} years</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
              <MapPin className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Location: {successData.sublocation}, {successData.ward} Ward</span>
            </div>
            <div className="flex items-center gap-3 text-zinc-600 dark:text-zinc-400">
              <Phone className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium">Phone: {successData.phoneNumber}</span>
            </div>
          </div>

          <Button onClick={() => setSuccessData(null)} variant="primary" className="w-full">
            Register Another Account
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="max-w-lg mx-auto border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/70 backdrop-blur-xl hover:shadow-xl">
      <CardHeader className="p-6 sm:p-8">
        <CardTitle className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Youth Member Registration
        </CardTitle>
        <CardDescription className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Join the Rongai Youth Hub platform to access exclusive jobs, scholarships, tenders, training, and showcase your talent.
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 pt-0">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-450 flex items-center gap-3 text-sm">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <Input
            label="Full Name"
            placeholder="Enter your official name"
            error={errors.name?.message}
            {...register("name")}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Ward"
              placeholder="Select Ward"
              options={wardOptions}
              error={errors.ward?.message}
              {...register("ward")}
            />

            <Select
              label="Sublocation"
              placeholder={selectedWard ? "Select Sublocation" : "Select Ward First"}
              options={sublocationOptions}
              disabled={!selectedWard}
              error={errors.sublocation?.message}
              {...register("sublocation")}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="M-Pesa Phone Number"
              placeholder="e.g. 0712345678 or 254..."
              error={errors.phoneNumber?.message}
              {...register("phoneNumber")}
            />

            <Input
              label="Age (15-35)"
              type="number"
              placeholder="Enter your age"
              error={errors.age?.message}
              {...register("age", { valueAsNumber: true })}
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-6 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-semibold"
          >
            {isSubmitting ? "Submitting Registration..." : "Register Now"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

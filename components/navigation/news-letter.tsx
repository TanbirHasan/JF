"use client";

import { z } from "zod";
import { Form } from "@/components/ui/form";
import FormInput from "@/components/ui/form/form-input";
import useZodForm from "@/hooks/use-zod-form";
import { Button } from "@/components/ui/button";

const schema = z.object({
  email: z
    .string()
    .email("Please enter a valid email")
    .optional()
    .or(z.literal("")),
});

type NewsletterProps = z.infer<typeof schema>;

export default function Newsletter() {
  const form = useZodForm({
    mode: "onChange",
    zodSchema: schema,
  });

  const handleSubmit = (data: NewsletterProps) => {
    console.log("Newsletter subscription:", data);
  };

  return (
    <div className="w-full max-w-lg">
      <p className="text-sm text-[#2B1908] mb-4">
        Inscrivez-vous à notre newsletter pour rester informé des
        fonctionnalités et des mises à jour.
      </p>

      <Form formMethods={form} onSubmit={handleSubmit}>
        <div className="flex w-full overflow-hidden rounded-lg bg-[#F5F5F5]">
          {/* Input (70%) */}
          <div className="w-[75%] flex items-center">
            <FormInput
              name="email"
              type="email"
              placeholder="Enter your email"
              className="w-full h-10 bg-transparent px-6 text-sm text-gray-700 placeholder:text-gray-500 border-none focus:outline-none focus:ring-0"
            />
          </div>

          {/* Button (30%) */}
          <Button
            type="submit"
            className="w-[35%] h-12 bg-[#FF7F32] hover:bg-[#FF6B00] text-white text-sm font-medium rounded-none rounded-r-lg transition-colors duration-200 flex items-center justify-center"
          >
            Subscribe
          </Button>
        </div>
      </Form>

      <p className="text-xs text-gray-600 mt-3">
        By subscribing you agree to our Privacy Policy and consent to receive
        updates from our company.
      </p>
    </div>
  );
}

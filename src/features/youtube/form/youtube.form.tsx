"use client";

import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import type { FieldErrors, Resolver } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import { zodResolver } from "@hookform/resolvers/zod";
import { Each } from "@/components/general/each";
import { schema } from "./schema";

type FormValues = {
  username: string;
  email: string;
  channel: string;
  social: {
    twitter: string;
    facebook: string;
  };
  phoneNumbers: string[];
  phNumbers: {
    number: string;
  }[];
  age: number;
  dob: Date;
};

let renderCount = 0;

const YoutubeForm = () => {
  const form = useForm<FormValues>({
    defaultValues: {
      username: "Batman",
      email: "batman@example.com",
      channel: "Codevolution",
      social: {
        twitter: "Codevolution",
        facebook: "Codevolution",
      },
      phoneNumbers: ["", ""],
      phNumbers: [{ number: "" }],
      age: 0,
      dob: new Date(),
    },
    resolver: zodResolver(schema) as unknown as Resolver<FormValues>,
    mode: "onBlur",
    reValidateMode: "onBlur",
    criteriaMode: "all",
    shouldFocusError: true,
    shouldUnregister: false,
  });

  const {
    control,
    formState,
    getValues,
    handleSubmit,
    register,
    setValue,
    watch,
    reset,
    trigger,
  } = form;

  const {
    errors,
    touchedFields,
    dirtyFields,
    isDirty,
    isValid,
    isSubmitting,
    isSubmitted,
    isSubmitSuccessful,
    submitCount,
  } = formState;

  const { fields, append, remove } = useFieldArray({
    name: "phNumbers",
    control,
  });

  const onSubmit = (data: FormValues) => {
    console.info("Form submitted:", data);
  };

  const onError = (errors: FieldErrors<FormValues>) => {
    console.error("Form errors:", errors);
  };

  const handleAddPhoneNumber = () => {
    append({ number: "" });
  };

  const handleSetValue = () => {
    setValue("username", "Superman", {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
    setValue("email", "superman@example.com", {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  useEffect(() => {
    const subscription = watch((value) => {
      console.info("Form values changed:", value);
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  const disabled = !isDirty || !isValid || isSubmitting;

  renderCount++;
  return (
    <div className="w-full max-w-md p-4">
      <h1 className="text-2xl font-bold">Youtube Form</h1>

      <p className="mb-4">Render Count: {renderCount / 2}</p>

      <form
        onSubmit={handleSubmit(onSubmit, onError)}
        noValidate
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            {...register("username", {
              required: {
                value: true,
                message: "Username is required",
              },
              minLength: { value: 3, message: "Min length is 3" },
              maxLength: { value: 15, message: "Max length is 15" },
            })}
            className={`border p-2 ${
              errors.username ? "border-red-500" : "border-gray-300"
            }`}
          />
          <p>{errors.username?.message}</p>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: {
                value: true,
                message: "Email is required",
              },
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address",
              },
              validate: {
                notAdmin: (fieldValue) =>
                  fieldValue !== "admin@example.com" || "Email is not allowed",
                notBlacklisted: (fieldValue) =>
                  !fieldValue.endsWith("baddomain.com") ||
                  "This domain is not supported",
                emailAvailable: async (fieldValue) => {
                  await new Promise((resolve) => setTimeout(resolve, 1000));
                  return (
                    fieldValue !== "taken@example.com" ||
                    "Email is not available"
                  );
                },
              },
            })}
            className={`border p-2 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          <p>{errors.email?.message}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            {...register("age", {
              valueAsNumber: true,
              required: {
                value: true,
                message: "Age is required",
              },
              min: { value: 1, message: "Min age is 1" },
              max: { value: 120, message: "Max age is 120" },
            })}
            className={`border p-2 ${
              errors.age ? "border-red-500" : "border-gray-300"
            }`}
          />
          <p>{errors.age?.message}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="dob">Date of Birth:</label>
          <input
            type="date"
            id="dob"
            {...register("dob", {
              required: {
                value: true,
                message: "Date of Birth is required",
              },
              valueAsDate: true,
            })}
            className={`border p-2 ${
              errors.dob ? "border-red-500" : "border-gray-300"
            }`}
          />
          <p>{errors.dob?.message}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="channel">Channel:</label>
          <input
            type="text"
            id="channel"
            {...register("channel", {
              required: {
                value: true,
                message: "Channel is required",
              },
              minLength: { value: 3, message: "Min length is 3" },
              maxLength: { value: 15, message: "Max length is 15" },
              validate: (value) =>
                value.toLowerCase() !== "admin" || "Nice try!",
            })}
            className={`border p-2 ${
              errors.channel ? "border-red-500" : "border-gray-300"
            }`}
          />
          <p>{errors.channel?.message}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="twitter">Twitter:</label>
          <input
            type="text"
            id="twitter"
            {...register("social.twitter", {
              disabled: watch("channel") === "",
              required: "Twitter is required",
            })}
            className={`border p-2 border-gray-300`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="facebook">Facebook:</label>
          <input
            type="text"
            id="facebook"
            {...register("social.facebook")}
            className={`border p-2 border-gray-300`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="primary-phone">Primary Phone:</label>
          <input
            type="text"
            id="primary-phone"
            {...register("phoneNumbers.0")}
            className={`border p-2 border-gray-300`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="secondary-phone">Secondary Phone:</label>
          <input
            type="text"
            id="secondary-phone"
            {...register("phoneNumbers.1")}
            className={`border p-2 border-gray-300`}
          />
        </div>

        <div>
          <label htmlFor="phNumbers" className="flex justify-between">
            List of Phone Numbers
            <button
              type="button"
              onClick={handleAddPhoneNumber}
              className="text-blue-500 hover:underline"
            >
              Add Phone Number
            </button>
          </label>

          <div>
            <Each
              of={fields}
              render={(item, index) => (
                <li key={item.id} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    {...register(`phNumbers.${index}.number` as const, {
                      required: "Phone number is required",
                    })}
                    className="border p-2 border-gray-300 flex-1"
                  />
                  {index > 0 && (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </li>
              )}
            />
          </div>
        </div>

        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={handleSetValue}
            className="w-1/2 rounded-2xl bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
          >
            Set Field
          </button>

          <button
            type="button"
            onClick={() => trigger()}
            className="w-1/2 rounded-2xl bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
          >
            Validate
          </button>

          <button
            type="button"
            onClick={() => reset()}
            className="w-1/2 rounded-2xl bg-red-500 px-4 py-2 text-white hover:bg-gray-600"
          >
            Reset
          </button>

          <button
            type="submit"
            disabled={disabled}
            className={`w-1/2 rounded-2xl px-4 py-2  ${
              disabled
                ? "bg-neutral-800 text-neutral-700 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 text-neutral-100"
            }`}
          >
            Submit
          </button>
        </div>
      </form>

      <DevTool control={form.control} />
    </div>
  );
};

export default YoutubeForm;

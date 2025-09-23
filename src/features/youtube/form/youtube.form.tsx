"use client";

import { DevTool } from "@hookform/devtools";
import { useForm } from "react-hook-form";

type FormValues = {
  username: string;
  email: string;
  channel: string;
};

let renderCount = 0;

const YoutubeForm = () => {
  const form = useForm<FormValues>();
  const { register, control, handleSubmit } = form;

  const onSubmit = (data: FormValues) => {
    console.info("Form submitted:", data);
  };

  renderCount++;
  return (
    <div>
      <h1 className="text-2xl font-bold">Youtube Form</h1>
      <p className="mb-4">Render Count: {renderCount / 2}</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="flex flex-col gap-4"
      >
        <div className="flex flex-row gap-2">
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
          />
        </div>
        <div className="flex flex-row gap-2">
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
            })}
          />
        </div>
        <div className="flex flex-row gap-2">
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
          />
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="w-1/2 rounded-2xl bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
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

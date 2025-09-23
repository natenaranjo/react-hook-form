"use client";

import { Button, Stack, TextField } from "@mui/material";
import { useForm } from "react-hook-form";
import type { FieldErrors } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

type FormValues = {
  email: string;
  password: string;
};

const MUILoginForm = () => {
  const form = useForm<FormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const { control, handleSubmit, formState, register } = form;
  const { errors } = formState;

  const onSubmit = (data: FormValues) => {
    console.log(data);
  };

  const onError = (errors: FieldErrors) => {
    console.log(errors);
  };

  return (
    <>
      <h1>Login</h1>
      <form noValidate onSubmit={handleSubmit(onSubmit, onError)}>
        <Stack spacing={2} width={400}>
          <TextField
            label="Email"
            type="email"
            variant="outlined"
            required
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address",
              },
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />

          <TextField
            label="Password"
            type="password"
            variant="outlined"
            required
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />

          <Button variant="contained" color="primary" type="submit">
            Login
          </Button>
        </Stack>
      </form>

      <DevTool control={control} />
    </>
  );
};

export default MUILoginForm;

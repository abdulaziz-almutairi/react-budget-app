import { Button, Grid, TextField } from "@mui/material";
import { Box } from "@mui/system";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import {
  DatePicker,
  DateValidationError,
  PickerChangeHandlerContext,
} from "@mui/x-date-pickers";
import { ChangeEvent, FormEvent } from "react";

type Input = {
  name: string;
  id: string;
  label: string;
};

type ExpenseFormProps = {
  handleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSubmit: (e: FormEvent) => void;
  handleChangeDate: (value: any) => void;
  inputs: Input[];
};

export function ExpenseForm({
  handleSubmit,
  handleChange,
  handleChangeDate,
  inputs,
}: ExpenseFormProps) {
  return (
    <div className="form-style">
      <form onSubmit={handleSubmit}>
        <div>
          <Grid container spacing={2}>
            {inputs.map((input) => {
              return (
                <Grid item xs={8} md={4}>
                  <TextField
                    id={input.id}
                    name={input.name}
                    label={input.label}
                    onChange={handleChange}
                    variant="filled"
                  />
                </Grid>
              );
            })}

            <Grid item xs={5}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  name="date"
                  onChange={handleChangeDate}
                  label="Date"
                />
              </LocalizationProvider>
            </Grid>
            <Grid item xs={4} md={3} marginTop={3}>
              <Button variant="contained" type="submit">
                Add Expense
              </Button>
            </Grid>
          </Grid>
          <Box
            component="form"
            sx={{
              "& > :not(style)": { m: 1, width: "25ch" },
            }}
            noValidate
            autoComplete="off"></Box>
        </div>
      </form>
    </div>
  );
}

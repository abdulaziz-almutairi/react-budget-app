import { Button, Grid, TextField } from "@mui/material";
import { ChangeEvent, FormEvent } from "react";

type TransferWrapperProps = {
  setTransferAmount: (key: number) => void;
  handleSubmit: (key: FormEvent) => void;
  transferAmount: number;
};

export function TransferWrapper({
  setTransferAmount,
  handleSubmit,
  transferAmount,
}: TransferWrapperProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { valueAsNumber } = e.target;
    setTransferAmount(valueAsNumber);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <Grid container>
          <Grid item xs={12} marginBottom={2}>
            <TextField
              id="transfer"
              name="transfer"
              label="Transfer"
              variant="filled"
              onChange={handleChange}
              value={transferAmount}
              type="number"
            />
          </Grid>
          <Grid item xs={12} marginBottom={2}>
            <Button type="submit" variant="contained">
              Transfer
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
}

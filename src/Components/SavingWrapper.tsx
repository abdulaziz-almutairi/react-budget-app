import {
  Box,
  Button,
  CircularProgress,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { ChangeEvent } from "react";

type SavingWrapperProps = {
  setSavingTarget: (key: number) => void;
  currentSaving: number;
  savingTarget: number;
  progress: number;
};

export function SavingWrapper({
  setSavingTarget,
  currentSaving,
  savingTarget,
  progress,
}: SavingWrapperProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { valueAsNumber } = e.target;
    setSavingTarget(valueAsNumber);
  };

  return (
    <div>
      <form>
        <Grid container>
          <Grid item xs={12} marginBottom={2}>
            <TextField
              id="saving"
              name="saving"
              label="Set Target"
              variant="filled"
              onChange={handleChange}
              type="number"
            />
          </Grid>
          <Grid item xs={12} marginBottom={2}>
            <Button type="reset" variant="contained">
              Reset
            </Button>
          </Grid>
          <Grid item xs={12} marginBottom={2}>
            <Typography>Current saving : {currentSaving}</Typography>
          </Grid>
          <Grid item xs={12} marginBottom={2}>
            <Typography>Target : {savingTarget}</Typography>
          </Grid>
          <Grid item xs={12} marginBottom={2}>
            <Box sx={{ position: "relative", display: "inline-flex" }}>
              <CircularProgress variant="determinate" value={progress} />
              <Box
                sx={{
                  top: 0,
                  left: 0,
                  bottom: 0,
                  right: 0,
                  position: "absolute",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}>
                <Typography
                  variant="caption"
                  component="div"
                  color="text.secondary">{`${Math.round(
                  progress
                )}%`}</Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </form>
    </div>
  );
}

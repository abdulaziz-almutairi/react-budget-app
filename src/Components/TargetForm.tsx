import React, { useState } from "react";
import { IncomeWrapper } from "./IncomeWrapper";
import { Form } from "./Form";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import styled from "@emotion/styled";

type target = {
  source: string;
};

export function Target() {
  const [targets, setTarget] = useState<target[]>([]);
  const [source, setSource] = useState("");
  const handleTargetSource = (e) => {
    let value = e.target.value;
    setSource(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newTarget = {
      source: source,
    };
    setTarget([...targets, newTarget]);
  };

  return (
    <div className="form-style">
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="target">
            <p>Set target : </p>
          </label>
          <input id="target" type="number" onChange={handleTargetSource} />
        </div>
        <button className="btn" type="submit">
          Reset
        </button>
        <p id="Saving">Current saving: </p>
        <p>Target: {source}</p>
        <p>Progress: 0% </p> <progress value="0" max="100"></progress>
      </form>
    </div>
  );
}

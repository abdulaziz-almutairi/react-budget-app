import { Income, IncomeWrapper } from "./IncomeWrapper";
import { Expense, ExpenseWrapper } from "./ExpenseWrapper";
import { Button } from "@mui/material";

type ListItemProps = {
  items: Expense[] | Income[];
  handleDelete: (key: number) => void;
};

export function ListItems({ items, handleDelete }: ListItemProps) {
  return (
    <ul>
      {items.map((item) => {
        return (
          <li key={item.id}>
            <p>{item.source}</p>
            <p>{item.amount}</p>
            <p>{item.date}</p>
            <Button
              color="error"
              variant="contained"
              onClick={() => handleDelete(item.id)}>
              Delete
            </Button>
          </li>
        );
      })}
    </ul>
  );
}

import React, { useState } from "react";
import './ExpenseForm.css'

const initialValue = {
  enteredAmount: "",
  enteredDate: "",
  enteredTitle: "",
};

const ExpenseForm = (props) => {
  const [enteredInput, setEnteredInput] = useState(initialValue);

  const titleChangeHandler = (event) => {
    setEnteredInput((prevState) => ({
      ...prevState,
      enteredTitle: event.target.value,
    }));
  };

  const amountChangeHandler = (event) => {
    setEnteredInput((prevState) => ({
      ...prevState,
      enteredAmount: event.target.value,
    }));
  };

  const dateChangeHandler = (event) => {
    setEnteredInput((prevState) => ({
      ...prevState,
      enteredDate: event.target.value,
    }));
  };

  const formSubmitHandler = (event) => {
    event.preventDefault();
    const expenseData = {
      title: enteredInput.enteredTitle,
      price: enteredInput.enteredAmount,
      date: enteredInput.enteredDate,
    };
    props.onSaveExpense(expenseData)
    console.log("exp", expenseData);

    setEnteredInput(initialValue); 
 
  // Clear form
  };


    return <form onSubmit={formSubmitHandler}>
        <div className="new-expense__controls">
        <div className="new-expense__control">
        <label>Title</label>
        <input type="text" value={enteredInput.enteredTitle} onChange={titleChangeHandler}/>
  </div>

        <div className="new-expense__control">
        <label>Amount</label>
        <input type="number" value={enteredInput.enteredAmount} onChange={amountChangeHandler}/>
  </div>

      <div className="new-expense__control">
        <label>Date</label>
        <input type="date" value={enteredInput.enteredDate}  onChange={dateChangeHandler}/>
  </div>
</div>
<div className="new-expense__actions">
    <button type="submit" >AddExpense</button>
</div>
    </form>

}

export default ExpenseForm
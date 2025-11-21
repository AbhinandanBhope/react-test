import React from "react";
import ExpenseForm from "./ExpenseForm";
import './NewExpense.css'
 const NewExpense = (props) =>{
   const saveExpenseHandeler =(enteredData)=>{
    
      const expenseData = {...enteredData,id:Math.random().toString()}
  console.log("eneter",expenseData)
   props.onAddExpense(expenseData);
   }
    return <div className="new-expense">
        <ExpenseForm onSaveExpense={saveExpenseHandeler}/>
    </div>
 }

 export default NewExpense
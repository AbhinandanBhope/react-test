import './ExpenseItem.css';

import ExpenseDate from './ExpenseDate';
import Card from './Card';
import { useState } from 'react';
import ExpenseFilter from './ExpenseFilter';
function ExpenseItem(props) {
    //let title = props.title

   const [title,setTitle]=useState(props.title );
    
  function buttonClickHandler(event) {
    console.log("button  clicked event ")
  //  title='new title'
    setTitle("new")
    
  }
    //let expenseDate =props.date; 
let expenseDate= new Date(props.date);
    let expenseTitle = props.title
    let expenseAmount = props.price;
    console.log("amount222",expenseAmount)
  

    return (
    
        <Card props>
         
        <h2>{title}</h2>
     <ExpenseDate date={expenseDate}></ExpenseDate>
      <div>
        <h1 className="expense-title">{expenseTitle}</h1>
      </div>
      <h1 className="expense-amount">{expenseAmount}</h1>
      
      </Card>
    
  );

    
}
export default ExpenseItem;
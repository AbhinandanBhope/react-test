
import "./App.css";
import Navbar from "./component/Navbar";
import TextForm from "./component/TextForm";
import { Todos } from "./component/Todos";
import { Footer } from "./component/Footer";
import { useState } from "react";
import ExpenseItem from "./component/ExpenseItem";
import NewExpense from "./component/newExpense/NewExpemse";
import ExpenseFilter from "./component/ExpenseFilter";
import ExpenseListing from "./component/ExpenseListing";
import ExpenseChart from "./component/ExpensesChart";


function App(props) {
  const [users, setUsers] = useState([
    { id: 1, title: "INSURANCE", date: new Date(2025, 8, 15), price: "10" },
    { id: 2, title: "BOOK", date: new Date(2025, 7, 15), price: "20" }
  ]);

const [filteredYear ,setFilterYear] = useState('2025')

    const addExpenseHandler = (expense) => {
    const newExpense = {
      ...expense,
      date: new Date(expense.date),  
    };
    console.log("expCalled",expense)

    setUsers((prevExpenses) => {
      return [newExpense, ...prevExpenses];
    });
  };
  const changeFilterHandeler =(filteredYear)=>{
    console.log("selcted",filteredYear)
    setFilterYear(filteredYear)

  }
const filteredExpenses = users.filter(exp => {
  console.log(exp,"exp",Number(filteredYear))
  exp.date = new Date(exp.date); 
  return exp.date.getFullYear() === Number(filteredYear);
});

  return(<div>
   <NewExpense onAddExpense={addExpenseHandler} ></NewExpense>
   <ExpenseChart filteredExpenses={filteredExpenses }></ExpenseChart>
    <ExpenseFilter selected={filteredYear}  onChangeFilter={changeFilterHandeler} ></ExpenseFilter>
    <ExpenseListing filteredExpenses={filteredExpenses }></ExpenseListing>
    
  </div> )
}

export default App;
/*
{filteredExpenses.length===0?<center><p>No Found</p></center>:
   filteredExpenses.map(exp => (
  <ExpenseItem
    key={exp.id}
    title={exp.title}
    price={exp.price}
    date={exp.date}
  />
))} */
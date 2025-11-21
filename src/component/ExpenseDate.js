import './ExpenseDate.css'
function ExpenseDate(props) {
    let expenseDate =props.date;
    console.log(expenseDate,"expense date")
    return(
         <div className="expense-date">
    <div>Date {expenseDate.getFullYear()}</div>
         <div>Day {expenseDate.getMonth()}</div>
        </div>
    )
    
}

export default ExpenseDate;
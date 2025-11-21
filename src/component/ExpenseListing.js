import './ExpenseDate.css'
import ExpenseItem from './ExpenseItem';
function ExpenseListing(props) {
    let filteredExpenses =props.filteredExpenses;
    console.log(filteredExpenses,"expense date")
    return(
         <div >
             {filteredExpenses.length===0?<center><p>No Found</p></center>:
   filteredExpenses.map(exp => 
     <ExpenseItem
    key={exp.id}
    title={exp.title}
    price={exp.price}
    date={exp.date}
  />
  )}
        </div>
    )
    
}

export default ExpenseListing;
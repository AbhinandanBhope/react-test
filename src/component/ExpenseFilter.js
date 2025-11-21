import React from "react";
import'./ExpenseFilter.css'
const ExpenseFilter = (props) => {
    const dropDownChangeHandeler = (event) =>{
        props.onChangeFilter(event.target.value)

    }
  return (
    <div className="filter-container">
      <div className="filter-control">
        <label >select year</label>
        <select value={props.selected} onChange={dropDownChangeHandeler}className="filter-select">
          <option value="2025">2025</option>
          <option value="2026">2026</option>
          <option value="2027">2027</option>
        </select>
      </div>
    </div>
  );
};
export default ExpenseFilter;

import React from "react";

function IncomeExpense() {
  return (
    <div className="inc-exp-container">
      <div>
        <h4>Income</h4>
        <p id="money-plus" className="money plus">$10</p>
      </div>
      <div>
        <h4>Expense</h4>
        <p id="money-minus" className="money minus" >$10</p>
      </div>
    </div>
  );
}

export default IncomeExpense;

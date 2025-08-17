export default (state, action) => {
       switch (action.type) {      
            case 'DELETE_ITEM' : 
                  return {
                        ...state,
                        transactions: state.transactions.filter(transaction => transaction.id !== action.payload)
                  }
            default:
                  return state;
      }
}
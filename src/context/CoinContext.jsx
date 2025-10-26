import {createContext,useState,useEffect} from "react";

export const CoinContext=createContext();

const CoinContextProvider=({children})=>{
    const [allCoin,setAllCoin]=useState([]);
        const [currency,setCurrency]=useState({
            name:"usd",
            symbol: "$"
        })

    

const fetchAllCoin=async ()=>{
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&ids=bitcoin&names=Bitcoin&symbols=btc&category=layer-1&price_change_percentage=1h`;
const options = {
  method: 'GET',
  headers: {'x-cg-demo-api-key': 'CG-DtQ6yfS2G3mjuwDiz14xxFv1'},
  body: undefined
};

try {
  const response = await fetch(url, options);
  const data = await response.json();
  setAllCoin(data);
} catch (error) {
  console.error(error);
}
}


  useEffect(()=>{
    fetchAllCoin();
  },[currency])

    const contextValue={
        allCoin,currency,setCurrency

    }

    return(
        <CoinContext.Provider value={contextValue}>
            {children}
        </CoinContext.Provider>
    )

}
export default CoinContextProvider;
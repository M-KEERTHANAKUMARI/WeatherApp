import React,{useState} from "react";
import getWeatherByDate from "react";
 function WeatherByDate() {

    const [date, setDate] = useState("");
const [data, setData] = useState([]);
    const fetchData=async()=>{
        const res=await getWeatherByDate(date);
        setData(res.data);
    }
  return (
    <div>
        <h2>Weather By Date</h2>
      <input type="date" onChange={(e) => setDate(e.target.value)} />
      <button onClick={fetchData}>Search</button>
      
    </div>
  )
}
export default WeatherByDate;
